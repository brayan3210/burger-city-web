"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { currentAdmin, isAdminConfigured } from "@/application/admin";
import { categorySchema, idSchema, idsSchema, priceSchema, productSchema, settingsSchema } from "@/application/admin-schemas";
import { MENU_TAG } from "@/application/get-menu";
import * as repo from "@/infrastructure/admin/admin-repository";

export type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string };

/** Envuelve cada mutación: comprueba el permiso, valida, guarda y refresca la web pública. */
async function mutate<S extends z.ZodType, T>(schema: S, input: unknown, run: (data: z.output<S>) => Promise<T>, refresh = true): Promise<ActionResult<T>> {
  try {
    if (!(await currentAdmin())) return { ok: false, error: "Tu sesión se cerró. Vuelve a entrar." };
    const parsed = schema.safeParse(input);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Datos no válidos." };
    const data = await run(parsed.data);
    if (refresh) updateTag(MENU_TAG);
    return { ok: true, data };
  } catch (e) {
    console.error("[admin]", e);
    return { ok: false, error: e instanceof Error ? e.message : "No se pudo guardar." };
  }
}

const nothing = async (p: Promise<unknown>) => {
  await p;
  return undefined;
};

export const saveProductAction = async (input: unknown) => mutate(productSchema, input, (d) => nothing(repo.saveProduct(d)));
export const deleteProductAction = async (id: string) => mutate(idSchema, id, (d) => nothing(repo.deleteProduct(d)));
export const setAvailabilityAction = async (id: string, available: boolean) =>
  mutate(z.object({ id: idSchema, available: z.boolean() }), { id, available }, (d) => nothing(repo.setAvailability(d.id, d.available)));
export const setPriceAction = async (id: string, price: number) =>
  mutate(z.object({ id: idSchema, price: priceSchema }), { id, price }, (d) => nothing(repo.setVariantPrice(d.id, d.price)));
export const reorderAction = async (kind: "products" | "categories", ids: string[]) =>
  mutate(z.object({ kind: z.enum(["products", "categories"]), ids: idsSchema }), { kind, ids }, (d) => nothing(repo.reorder(d.kind, d.ids)));
export const saveCategoryAction = async (input: unknown) => mutate(categorySchema, input, (d) => nothing(repo.saveCategory(d)));
export const deleteCategoryAction = async (id: string) => mutate(idSchema, id, (d) => nothing(repo.deleteCategory(d)));
export const saveSettingsAction = async (input: unknown) => mutate(settingsSchema, input, (d) => nothing(repo.saveSettings(d)));

const imageFile = z
  .instanceof(File, { message: "Elige una foto." })
  .refine((f) => ["image/webp", "image/jpeg", "image/png"].includes(f.type), "La foto debe ser WebP, JPG o PNG.")
  .refine((f) => f.size > 0 && f.size <= 3_500_000, "La foto pesa demasiado.");
export const uploadImageAction = async (form: FormData) => mutate(imageFile, form.get("file"), (f) => repo.uploadImage(f), false);

export async function signInAction(_: string | null, form: FormData): Promise<string | null> {
  const parsed = z.object({ email: z.email(), password: z.string().min(1) }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return "Escribe tu correo y tu contraseña.";
  if (!isAdminConfigured()) return "Supabase no está configurado en este servidor.";
  if (!(await repo.signIn(parsed.data.email, parsed.data.password))) return "Correo o contraseña incorrectos.";
  if (!(await repo.getAdminEmail())) {
    await repo.signOut();
    return "Esta cuenta no tiene permiso de administrador.";
  }
  redirect("/admin");
}

export async function signOutAction() {
  await repo.signOut();
  redirect("/admin/login");
}
