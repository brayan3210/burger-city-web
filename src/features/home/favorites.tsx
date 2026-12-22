"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categoryArt } from "@/config/category-art";
import type { Category, Product } from "@/domain/menu";
import { ProductCard } from "@/features/menu/product-card";
import { SectionHeading } from "./section-heading";

const arrow = "grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-ink text-mustard transition-transform duration-200 hover:scale-105 active:scale-95";

/** Carrusel con ajuste al deslizar: dedo en móvil, flechas o teclado en escritorio. */
export function Favorites({ products, categories }: { products: Product[]; categories: Category[] }) {
  const track = useRef<HTMLUListElement>(null);
  const photoOf = (p: Product) => {
    const icon = categories.find((c) => c.id === p.categoryId)?.icon;
    return icon && categoryArt[icon].image;
  };
  const slide = (direction: 1 | -1) => {
    const card = track.current?.firstElementChild?.clientWidth ?? 320;
    track.current?.scrollBy({ left: direction * (card + 20), behavior: "smooth" });
  };

  return (
    <section id="favoritos" aria-labelledby="fav-title" className="relative scroll-mt-16 bg-white pb-24 pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading id="fav-title" title="Favoritos de la" script="casa" />
          <div className="mb-10 hidden gap-2 sm:flex">
            <button type="button" onClick={() => slide(-1)} aria-label="Ver favoritos anteriores" className={arrow}>
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label="Ver más favoritos" className={arrow}>
              <ArrowRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
        <ul ref={track} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-10 pt-2 sm:-mx-6 sm:scroll-px-6 sm:px-6">
          {products.map((p, i) => (
            <li key={p.id} className="w-[78vw] max-w-80 shrink-0 snap-start">
              <ProductCard product={p} fallbackImage={photoOf(p)} index={i} />
            </li>
          ))}
        </ul>
        <div className="text-center">
          <Link href="/menu" className="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-ink px-8 text-lg font-extrabold transition-colors hover:bg-ink hover:text-mustard">
            Ver toda la carta
          </Link>
        </div>
      </div>
    </section>
  );
}
