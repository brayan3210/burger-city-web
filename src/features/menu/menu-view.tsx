"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import clsx from "clsx";
import type { Menu } from "@/domain/menu";
import { categoryArt } from "@/config/category-art";
import { CategoryIcon } from "@/components/ui/category-icon";
import { ProductRow } from "./product-row";

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function MenuView({ menu }: { menu: Menu }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(menu.categories[0]?.slug);
  const chipsRef = useRef<HTMLDivElement>(null);

  const sections = useMemo(() => {
    const q = normalize(query.trim());
    return menu.categories
      .map((c) => ({
        category: c,
        products: menu.products.filter(
          (p) => p.categoryId === c.id && (!q || normalize(`${p.name} ${p.description} ${c.name} ${c.tagline ?? ""}`).includes(q)),
        ),
      }))
      .filter((s) => s.products.length > 0);
  }, [menu, query]);

  // Resalta la categoría visible mientras se hace scroll.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.category.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  // Mantiene visible el chip activo en la barra horizontal.
  useEffect(() => {
    const chip = chipsRef.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    chip?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="sticky top-16 z-30 -mx-4 border-b border-sand/60 bg-paper/95 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-6 sm:px-6">
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-bark" aria-hidden />
          <label htmlFor="menu-search" className="sr-only">
            Buscar en el menú
          </label>
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: tocineta, alitas, patacón…"
            className="h-12 w-full rounded-full border border-sand bg-white pl-12 pr-12 text-cocoa placeholder:text-bark/80 focus:border-ketchup focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-bark hover:text-ketchup-deep">
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
        <div ref={chipsRef} className="no-scrollbar flex gap-2 overflow-x-auto" role="navigation" aria-label="Categorías">
          {sections.map(({ category: c }) => (
            <a
              key={c.id}
              href={`#${c.slug}`}
              data-slug={c.slug}
              className={clsx(
                "relative flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                active === c.slug ? "border-ketchup text-ink" : "border-sand text-cocoa/80 hover:border-bark",
              )}
            >
              {active === c.slug && (
                <motion.span layoutId="chip-active" className="absolute inset-0 -z-0 bg-mustard rounded-full" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <CategoryIcon icon={c.icon} className="relative h-4 w-4" />
              <span className="relative whitespace-nowrap">
                {c.name}
                {c.tagline ? ` ${c.tagline.toLowerCase()}` : ""}
              </span>
            </a>
          ))}
        </div>
      </div>

      {sections.length === 0 && (
        <p className="py-24 text-center text-bark">
          No encontramos «{query}». Prueba con otra palabra o escríbenos por WhatsApp.
        </p>
      )}

      {sections.map(({ category, products }) => (
        <section key={category.id} id={category.slug} aria-labelledby={`h-${category.slug}`} className="scroll-mt-48 pt-14">
          <div className="mb-6 flex items-center gap-4">
            <Image src={categoryArt[category.icon].image} alt="" width={80} height={80} className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20" />
            <h2 id={`h-${category.slug}`} className="font-display text-3xl leading-tight sm:text-4xl">
              {category.name} {category.tagline && <span className="font-script text-ketchup">{category.tagline.toLowerCase()}</span>}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {products.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
