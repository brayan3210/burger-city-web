import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublicMenu, getStoreSettings } from "@/application/get-menu";
import { minPrice } from "@/domain/menu";
import { Hero } from "@/features/home/hero";
import { Marquee } from "@/features/home/marquee";
import { CategoriesGrid } from "@/features/home/categories-grid";
import { HowToOrder } from "@/features/home/how-to-order";
import { Location } from "@/features/home/location";
import { SectionHeading } from "@/features/home/section-heading";
import { ProductCard } from "@/features/menu/product-card";

export default async function HomePage() {
  const [menu, settings] = await Promise.all([getPublicMenu(), getStoreSettings()]);
  const byId = new Map(menu.categories.map((c) => [c.id, c]));
  const featured = menu.products.filter((p) => p.featured).slice(0, 6);
  const tiles = menu.categories.map((category) => {
    const items = menu.products.filter((p) => p.categoryId === category.id);
    return { category, count: items.length, from: Math.min(...items.map(minPrice)) };
  });

  return (
    <>
      <Hero image={settings.heroImage} />
      <Marquee />
      <CategoriesGrid tiles={tiles} />

      <section id="favoritos" aria-labelledby="fav-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-28 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="fav-title" kicker="Favoritos de la casa" title={<>Los que <span className="text-ketchup">más piden</span></>} />
          <Link href="/menu" className="mb-12 inline-flex items-center gap-2 font-bold text-gold underline-offset-4 hover:underline">
            Ver toda la carta <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} category={byId.get(p.categoryId)} index={i} />
          ))}
        </div>
      </section>

      <HowToOrder />
      <Location settings={settings} />
    </>
  );
}
