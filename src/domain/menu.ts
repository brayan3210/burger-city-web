/** Entidades del dominio del menú. Sin dependencias de React, Next ni Supabase. */

export type CategoryIcon =
  | "burger"
  | "hotdog"
  | "wings"
  | "patacon"
  | "corn"
  | "grill"
  | "fries"
  | "starter"
  | "juice"
  | "drink"
  | "combo";

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** Texto corto opcional bajo el título (p. ej. "Premium", "Clásicas"). */
  tagline?: string;
  icon: CategoryIcon;
  order: number;
}

export interface Variant {
  id: string;
  label: string;
  /** Precio en pesos colombianos, entero. */
  price: number;
}

export type ProductBadge = "picante" | "favorito" | "nuevo";

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  variants: Variant[];
  image?: string;
  badges?: ProductBadge[];
  featured?: boolean;
  available: boolean;
  order: number;
}

export interface Menu {
  categories: Category[];
  products: Product[];
}

export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));
