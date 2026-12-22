import type { Menu } from "@/domain/menu";
import { seedMenu } from "./seed";

/**
 * Puerto de acceso al menú. La UI y los casos de uso dependen solo de esta interfaz,
 * así el origen de datos se cambia sin tocar componentes:
 *  - Fase 1: SeedMenuRepository (carta en código).
 *  - Fase 2: SupabaseMenuRepository (Postgres + Storage, editable desde /admin).
 */
export interface MenuRepository {
  getMenu(): Promise<Menu>;
}

export class SeedMenuRepository implements MenuRepository {
  async getMenu(): Promise<Menu> {
    return seedMenu;
  }
}

export const getMenuRepository = (): MenuRepository => {
  // Fase 2: if (process.env.NEXT_PUBLIC_SUPABASE_URL) return new SupabaseMenuRepository(...)
  return new SeedMenuRepository();
};
