import type { Category, Product } from "./menu";
import type { StoreSettings } from "./settings";

/** Lo que el panel necesita además de lo público. */
export interface AdminCategory extends Category {
  visible: boolean;
  productCount: number;
}

export interface AdminProduct extends Product {
  /** Ruta guardada (bucket o /public), distinta de `image`, que es la URL ya resuelta. */
  imagePath: string | null;
}

export interface AdminCatalog {
  categories: AdminCategory[];
  products: AdminProduct[];
}

export interface AdminSettings extends StoreSettings {
  heroImagePath: string | null;
}
