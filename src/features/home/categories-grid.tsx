"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/domain/menu";
import { CategoryIcon } from "@/components/ui/category-icon";
import { formatCOP } from "@/domain/money";
import { SectionHeading } from "./section-heading";

export interface CategoryTile {
  category: Category;
  count: number;
  from: number;
}

export function CategoriesGrid({ tiles }: { tiles: CategoryTile[] }) {
  return (
    <section id="categorias" aria-labelledby="cat-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-28 sm:px-6">
      <SectionHeading id="cat-title" kicker="Nuestro menú" title={<>¿Qué se te <span className="text-ketchup">antoja</span>?</>}>
        Elige una categoría y arma tu pedido en segundos.
      </SectionHeading>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {tiles.map(({ category: c, count, from }, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.05, duration: 0.5 }}>
            <Link
              href={`/menu#${c.slug}`}
              className="group relative flex h-full min-h-36 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-char p-5 transition-colors hover:border-gold"
            >
              <span aria-hidden className="gold-band absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <div className="relative flex items-start justify-between">
                <CategoryIcon icon={c.icon} className="h-9 w-9 text-gold transition-colors group-hover:text-ink" />
                <ArrowUpRight className="h-5 w-5 text-smoke transition-all group-hover:rotate-45 group-hover:text-ink" aria-hidden />
              </div>
              <div className="relative">
                <p className="font-display text-lg uppercase leading-tight transition-colors group-hover:text-ink">
                  {c.name} {c.tagline && <span className="font-script normal-case text-ketchup">{c.tagline}</span>}
                </p>
                <p className="text-sm text-smoke transition-colors group-hover:text-ink/75">
                  {count} {count === 1 ? "opción" : "opciones"} · desde {formatCOP(from)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
