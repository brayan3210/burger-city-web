import { getPublicMenu, getStoreSettings } from "@/application/get-menu";
import { categoryArt } from "@/config/category-art";
import { minPrice, type CategoryIcon, type Menu } from "@/domain/menu";
import { CategoriesGrid, type CategoryTile } from "@/features/home/categories-grid";
import { Favorites } from "@/features/home/favorites";
import { Hero } from "@/features/home/hero";
import { HowToOrder } from "@/features/home/how-to-order";
import { Location } from "@/features/home/location";
import { Marquee } from "@/features/home/marquee";
import { Stats } from "@/features/home/stats";

export default async function HomePage() {
  const [menu, settings] = await Promise.all([getPublicMenu(), getStoreSettings()]);
  const tiles = toTiles(menu);
  const countOf = (icon: CategoryIcon) => tiles.find((t) => t.icon === icon)?.count ?? 0;

  return (
    <>
      <Hero image={settings.heroImage} />
      <Marquee words={tiles.map((t) => t.name)} />
      <Stats
        stats={[
          { value: menu.products.length, label: "antojos en la carta" },
          { value: countOf("burger"), label: "hamburguesas distintas" },
          { value: countOf("combo"), label: "combos" },
          { value: countOf("fries"), label: "formas de comer papas" },
        ].filter((s) => s.value > 0)}
      />
      <CategoriesGrid tiles={tiles} />
      <Favorites products={menu.products.filter((p) => p.featured)} categories={menu.categories} />
      <HowToOrder acceptsPickup={settings.acceptsPickup} />
      <Location settings={settings} />
    </>
  );
}

/** Une las categorías de la misma familia: las cinco de hamburguesas ocupan un solo recuadro. */
function toTiles({ categories, products }: Menu): (CategoryTile & { icon: CategoryIcon })[] {
  const families = Map.groupBy(categories, (c) => c.icon);
  return [...families].flatMap(([icon, members]) => {
    const items = products.filter((p) => members.some((c) => c.id === p.categoryId));
    if (items.length === 0) return [];
    const { family, image } = categoryArt[icon];
    return [{ icon, slug: members[0].slug, name: members.length > 1 ? family : members[0].name, image, count: items.length, from: Math.min(...items.map(minPrice)) }];
  });
}
