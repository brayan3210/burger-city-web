import { createClient } from "@supabase/supabase-js";
import type { Menu } from "@/domain/menu";
import type { StoreSettings } from "@/domain/settings";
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
import type { MenuRepository } from "./menu-repository";

/** Lectura pública con la clave anónima y sin cookies, para que el resultado se pueda guardar en caché. */
export class SupabaseMenuRepository implements MenuRepository {
  private readonly db;

  constructor(url: string, key: string) {
    this.db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  }

  async getMenu(): Promise<Menu> {
    const [categories, products] = await Promise.all([
      this.db.from("categories").select(CATEGORY_COLUMNS).eq("is_visible", true).order("sort_order").returns<CategoryRow[]>(),
      this.db.from("products").select(PRODUCT_COLUMNS).order("sort_order").returns<ProductRow[]>(),
    ]);
    if (categories.error) throw new Error(`No se pudieron leer las categorías: ${categories.error.message}`);
    if (products.error) throw new Error(`No se pudieron leer los productos: ${products.error.message}`);
    const visible = new Set(categories.data.map((c) => c.id));
    return {
      categories: categories.data.map(toCategory),
      products: products.data.filter((p) => visible.has(p.category_id) && p.product_variants.length > 0).map(toProduct),
    };
  }

  async getSettings(): Promise<StoreSettings> {
    const { data, error } = await this.db.from("settings").select(SETTINGS_COLUMNS).single<SettingsRow>();
    if (error) throw new Error(`No se pudieron leer los ajustes: ${error.message}`);
    return toSettings(data);
  }
}
