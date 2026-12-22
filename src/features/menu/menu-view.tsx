"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import clsx from "clsx";
import type { Menu } from "@/domain/menu";
import { CategoryIcon } from "@/components/ui/category-icon";
import { ProductCard } from "./product-card";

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
      <div className="sticky top-16 z-30 -mx-4 border-b border-line/60 bg-ink/90 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-6 sm:px-6">
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-smoke" aria-hidden />
          <label htmlFor="menu-search" className="sr-only">
            Buscar en el menú
          </label>
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: tocineta, alitas, patacón…"
            className="h-12 w-full rounded-full border border-line bg-char pl-12 pr-12 text-cream placeholder:text-smoke/70 focus:border-gold focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda" className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-smoke hover:text-gold">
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
                active === c.slug ? "border-gold text-ink" : "border-line text-cream/80 hover:border-smoke",
              )}
            >
              {active === c.slug && (
                <motion.span layoutId="chip-active" className="gold-band absolute inset-0 -z-0 rounded-full" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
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
        <p className="py-24 text-center text-smoke">
          No encontramos «{query}». Prueba con otra palabra o escríbenos por WhatsApp.
        </p>
      )}

      {sections.map(({ category, products }) => (
        <section key={category.id} id={category.slug} aria-labelledby={`h-${category.slug}`} className="scroll-mt-48 pt-14">
          <div className="mb-8 flex items-center gap-4">
            <h2 id={`h-${category.slug}`} className="gold-band inline-flex items-center gap-3 rounded-r-full py-2 pl-4 pr-10 font-display text-2xl uppercase sm:text-3xl" style={{ clipPath: "polygon(0 0, 100% 0, 94% 50%, 100% 100%, 0 100%)" }}>
              {category.name}
            </h2>
            {category.tagline && <span className="font-script text-2xl text-ketchup sm:text-3xl">{category.tagline}</span>}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} category={category} index={i} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
