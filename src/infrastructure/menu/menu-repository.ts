import { siteConfig } from "@/config/site";
import type { Menu } from "@/domain/menu";
import type { StoreSettings } from "@/domain/settings";
import { supabaseEnv } from "@/infrastructure/supabase/env";
import { seedMenu } from "./seed";
import { SupabaseMenuRepository } from "./supabase-menu-repository";

/**
 * Puerto de acceso a la carta y a los datos del local. La UI y los casos de uso dependen
 * solo de esta interfaz, así el origen de datos se cambia sin tocar componentes.
 */
export interface MenuRepository {
  getMenu(): Promise<Menu>;
  getSettings(): Promise<StoreSettings>;
}

/** Carta en código: se usa cuando no hay Supabase configurado. */
export class SeedMenuRepository implements MenuRepository {
  async getMenu(): Promise<Menu> {
    return seedMenu;
  }

  async getSettings(): Promise<StoreSettings> {
    return seedSettings;
  }
}

export const seedSettings: StoreSettings = {
  whatsapp: siteConfig.whatsapp,
  address: siteConfig.address,
  hours: siteConfig.hours.map((h) => ({ ...h })),
  paymentMethods: [...siteConfig.paymentMethods],
  deliveryNote: siteConfig.deliveryNote,
  acceptsPickup: true,
  pickupNote: siteConfig.pickupNote,
  isOpen: true,
};

export const getMenuRepository = (): MenuRepository => {
  const env = supabaseEnv();
  return env ? new SupabaseMenuRepository(env.url, env.key) : new SeedMenuRepository();
};
