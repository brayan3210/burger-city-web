import type { Menu, Product } from "@/domain/menu";
import { getMenuRepository } from "@/infrastructure/menu/menu-repository";

/** Caso de uso: menú público ordenado y solo con productos disponibles. */
export async function getPublicMenu(): Promise<Menu> {
  const menu = await getMenuRepository().getMenu();
  const products = menu.products.filter((p) => p.available).sort((a, b) => a.order - b.order);
  const used = new Set(products.map((p) => p.categoryId));
  const categories = menu.categories.filter((c) => used.has(c.id)).sort((a, b) => a.order - b.order);
  return { categories, products };
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  const { products } = await getPublicMenu();
  return products.filter((p) => p.featured).slice(0, limit);
}
