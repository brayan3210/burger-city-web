import { cacheLife, cacheTag } from "next/cache";
import type { Menu } from "@/domain/menu";
import type { StoreSettings } from "@/domain/settings";
import { getMenuRepository } from "@/infrastructure/menu/menu-repository";

/** Etiqueta de caché de todo lo público. El panel la invalida al guardar. */
export const MENU_TAG = "menu";

/** Caso de uso: menú público ordenado y solo con productos disponibles. */
export async function getPublicMenu(): Promise<Menu> {
  "use cache";
  cacheTag(MENU_TAG);
  cacheLife("days");
  const menu = await getMenuRepository().getMenu();
  const products = menu.products.filter((p) => p.available).sort((a, b) => a.order - b.order);
  const used = new Set(products.map((p) => p.categoryId));
  const categories = menu.categories.filter((c) => used.has(c.id)).sort((a, b) => a.order - b.order);
  return { categories, products };
}

export async function getStoreSettings(): Promise<StoreSettings> {
  "use cache";
  cacheTag(MENU_TAG);
  cacheLife("days");
  return getMenuRepository().getSettings();
}
