import "server-only";
import type { AdminCatalog, AdminSettings } from "@/domain/admin";
import type { CategoryInput, ProductInput, SettingsInput } from "@/application/admin-schemas";
import { slugify } from "@/domain/slug";
import {
  CATEGORY_COLUMNS,
  PRODUCT_COLUMNS,
  SETTINGS_COLUMNS,
  toCategory,
  toProduct,
  toSettings,
  type CategoryRow,
  type ProductRow,
  type SettingsRow,
} from "@/infrastructure/supabase/rows";
import { createSessionClient } from "@/infrastructure/supabase/server";

type DbError = { message: string; code?: string } | null;

const check = (error: DbError) => {
  if (!error) return;
  if (error.code === "23503") throw new Error("Todavía hay productos en esa categoría. Muévelos o bórralos primero.");
  throw new Error(error.message);
};

/** Con RLS, una escritura sin permiso no da error: simplemente no toca filas. Aquí se detecta. */
const checkRow = ({ data, error }: { data: unknown[] | null; error: DbError }) => {
  check(error);
  if (!data?.length) throw new Error("No se encontró el registro o no tienes permiso.");
};

// ── Sesión ─────────────────────────────────────────────────────────
export async function getAdminEmail(): Promise<string | null> {
  const db = await createSessionClient();
  const { data } = await db.auth.getUser();
  if (!data.user) return null;
  const { data: row, error } = await db.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  check(error);
  return row ? (data.user.email ?? "administrador") : null;
}

export async function signIn(email: string, password: string): Promise<boolean> {
  const db = await createSessionClient();
  const { error } = await db.auth.signInWithPassword({ email, password });
  return !error;
}

export async function signOut() {
  const db = await createSessionClient();
  await db.auth.signOut({ scope: "local" });
}

// ── Lectura ────────────────────────────────────────────────────────
export async function fetchCatalog(): Promise<AdminCatalog> {
  const db = await createSessionClient();
  const [c, p] = await Promise.all([
    db.from("categories").select(CATEGORY_COLUMNS).order("sort_order").returns<CategoryRow[]>(),
    db.from("products").select(PRODUCT_COLUMNS).order("sort_order").returns<ProductRow[]>(),
  ]);
  check(c.error);
  check(p.error);
  const products = p.data ?? [];
  return {
    categories: (c.data ?? []).map((r) => ({
      ...toCategory(r),
      visible: r.is_visible,
      productCount: products.filter((x) => x.category_id === r.id).length,
    })),
    products: products.map((r) => ({ ...toProduct(r), imagePath: r.image_path })),
  };
}

export async function fetchSettings(): Promise<AdminSettings> {
  const db = await createSessionClient();
  const { data, error } = await db.from("settings").select(SETTINGS_COLUMNS).single<SettingsRow>();
  if (error) throw new Error(error.message);
  return { ...toSettings(data), heroImagePath: data.hero_image_path };
}

// ── Fotos ──────────────────────────────────────────────────────────
export async function uploadImage(file: File): Promise<string> {
  const db = await createSessionClient();
  const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  // Cada foto tiene nombre único, así que se puede guardar en caché un año.
  const { error } = await db.storage.from("products").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  check(error);
  return path;
}

/** Borra la foto anterior. Las rutas "/..." son archivos del proyecto y no se tocan. */
async function removeOldImage(before: string | null | undefined, after: string | null) {
  if (!before || before === after || before.startsWith("/")) return;
  const db = await createSessionClient();
  await db.storage.from("products").remove([before]);
}

// ── Productos ──────────────────────────────────────────────────────
const freeSlug = async (table: "products" | "categories", name: string) => {
  const db = await createSessionClient();
  const base = slugify(name) || "item";
  const { data, error } = await db.from(table).select("slug").like("slug", `${base}%`);
  check(error);
  const used = new Set((data ?? []).map((r) => r.slug));
  let slug = base;
  for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
  return slug;
};

export async function saveProduct(input: ProductInput) {
  const db = await createSessionClient();
  const before = input.id ? await db.from("products").select("image_path").eq("id", input.id).maybeSingle() : null;
  const { error } = await db.rpc("save_product", {
    p: {
      id: input.id ?? null,
      slug: input.id ? null : await freeSlug("products", input.name),
      category_id: input.categoryId,
      name: input.name,
      description: input.description,
      image_path: input.imagePath,
      badges: input.badges,
      is_featured: input.featured,
      is_available: input.available,
      variants: input.variants.map((v) => ({ id: v.id ?? null, label: v.label, price: v.price })),
    },
  });
  check(error);
  await removeOldImage(before?.data?.image_path, input.imagePath);
}

export async function setAvailability(id: string, available: boolean) {
  const db = await createSessionClient();
  checkRow(await db.from("products").update({ is_available: available, updated_at: new Date().toISOString() }).eq("id", id).select("id"));
}

export async function setVariantPrice(id: string, price: number) {
  const db = await createSessionClient();
  checkRow(await db.from("product_variants").update({ price }).eq("id", id).select("id"));
}

export async function deleteProduct(id: string) {
  const db = await createSessionClient();
  const res = await db.from("products").delete().eq("id", id).select("image_path");
  checkRow(res);
  await removeOldImage(res.data?.[0]?.image_path, null);
}

export async function reorder(kind: "products" | "categories", ids: string[]) {
  const db = await createSessionClient();
  check((await db.rpc(kind === "products" ? "reorder_products" : "reorder_categories", { ids })).error);
}

// ── Categorías ─────────────────────────────────────────────────────
export async function saveCategory(input: CategoryInput) {
  const db = await createSessionClient();
  const row = { name: input.name, tagline: input.tagline || null, icon: input.icon, is_visible: input.visible };
  if (input.id) {
    checkRow(await db.from("categories").update(row).eq("id", input.id).select("id"));
    return;
  }
  const last = await db.from("categories").select("sort_order").order("sort_order", { ascending: false }).limit(1).maybeSingle();
  check(last.error);
  const slug = await freeSlug("categories", `${input.name} ${input.tagline}`);
  checkRow(await db.from("categories").insert({ ...row, slug, sort_order: (last.data?.sort_order ?? 0) + 1 }).select("id"));
}

export async function deleteCategory(id: string) {
  const db = await createSessionClient();
  checkRow(await db.from("categories").delete().eq("id", id).select("id"));
}

// ── Ajustes ────────────────────────────────────────────────────────
export async function saveSettings(input: SettingsInput) {
  const db = await createSessionClient();
  const before = await db.from("settings").select("hero_image_path").eq("id", 1).maybeSingle();
  checkRow(
    await db
      .from("settings")
      .update({
        whatsapp: input.whatsapp,
        address: input.address,
        hours: input.hours,
        payment_methods: input.paymentMethods,
        delivery_note: input.deliveryNote,
        accepts_pickup: input.acceptsPickup,
        pickup_note: input.pickupNote,
        nequi_number: input.nequi?.number ?? null,
        nequi_name: input.nequi?.name || null,
        is_open: input.isOpen,
        hero_image_path: input.heroImagePath,
      })
      .eq("id", 1)
      .select("id"),
  );
  await removeOldImage(before.data?.hero_image_path, input.heroImagePath);
}
