import type { Category, CategoryIcon, Product, ProductBadge } from "@/domain/menu";
import type { OpeningHours, StoreSettings } from "@/domain/settings";
import { imageUrl } from "./env";

/** Filas de Postgres (ver supabase/migrations) y su traducción a entidades del dominio. */
export interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  icon: string;
  sort_order: number;
  is_visible: boolean;
}

export interface VariantRow {
  id: string;
  label: string;
  price: number;
  sort_order: number;
}

export interface ProductRow {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  description: string;
  image_path: string | null;
  badges: string[];
  is_featured: boolean;
  is_available: boolean;
  sort_order: number;
  product_variants: VariantRow[];
}

export interface SettingsRow {
  whatsapp: string;
  address: string;
  hours: OpeningHours[];
  payment_methods: string[];
  delivery_note: string;
  accepts_pickup: boolean;
  pickup_note: string;
  nequi_number: string | null;
  nequi_name: string | null;
  is_open: boolean;
  hero_image_path: string | null;
}

export const PRODUCT_COLUMNS =
  "id, category_id, slug, name, description, image_path, badges, is_featured, is_available, sort_order, product_variants (id, label, price, sort_order)";
export const CATEGORY_COLUMNS = "id, slug, name, tagline, icon, sort_order, is_visible";
export const SETTINGS_COLUMNS = "whatsapp, address, hours, payment_methods, delivery_note, accepts_pickup, pickup_note, nequi_number, nequi_name, is_open, hero_image_path";

export const toCategory = (r: CategoryRow): Category => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  tagline: r.tagline ?? undefined,
  icon: r.icon as CategoryIcon,
  order: r.sort_order,
});

export const toProduct = (r: ProductRow): Product => ({
  id: r.id,
  categoryId: r.category_id,
  name: r.name,
  description: r.description,
  variants: [...r.product_variants]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(({ id, label, price }) => ({ id, label, price })),
  image: imageUrl(r.image_path),
  badges: r.badges as ProductBadge[],
  featured: r.is_featured,
  available: r.is_available,
  order: r.sort_order,
});

export const toSettings = (r: SettingsRow): StoreSettings => ({
  whatsapp: r.whatsapp,
  address: r.address,
  hours: r.hours,
  paymentMethods: r.payment_methods,
  deliveryNote: r.delivery_note,
  acceptsPickup: r.accepts_pickup,
  pickupNote: r.pickup_note,
  nequi: r.nequi_number ? { number: r.nequi_number, name: r.nequi_name ?? undefined } : undefined,
  isOpen: r.is_open,
  heroImage: imageUrl(r.hero_image_path),
});
