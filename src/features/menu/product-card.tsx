"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Flame, Plus, Star } from "lucide-react";
import { minPrice, type Category, type Product } from "@/domain/menu";
import { formatCOP } from "@/domain/money";
import { CategoryIcon } from "@/components/ui/category-icon";
import { useProductSheet } from "./product-sheet-store";

export function ProductCard({ product, category, index = 0 }: { product: Product; category?: Category; index?: number }) {
  const show = useProductSheet((s) => s.show);
  const hasOptions = product.variants.length > 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => show(product)}
        className="flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-char text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_50px_-20px_rgba(233,185,73,0.45)]"
        aria-label={`${product.name}, desde ${formatCOP(minPrice(product))}. Ver opciones`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-coal">
          {product.image ? (
            <Image
              src={product.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3"
            />
          ) : (
            <div className="wood grid h-full place-items-center">
              <div className="grid h-24 w-24 place-items-center rounded-full border border-gold/30 bg-ink/60 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <CategoryIcon icon={category?.icon ?? "burger"} className="h-11 w-11 text-gold" />
              </div>
            </div>
          )}
          <div className="absolute left-3 top-3 flex gap-1.5">
            {product.badges?.includes("picante") && (
              <span className="flex items-center gap-1 rounded-full bg-ketchup px-2.5 py-1 text-xs font-bold text-white">
                <Flame className="h-3.5 w-3.5" aria-hidden /> Picante
              </span>
            )}
            {product.badges?.includes("favorito") && (
              <span className="flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink">
                <Star className="h-3.5 w-3.5" aria-hidden /> Favorito
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-5">
          {category?.tagline && <span className="font-script text-lg leading-none text-ketchup">{category.tagline}</span>}
          <h3 className="font-display text-xl uppercase leading-tight text-cream">{product.name}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-smoke">{product.description}</p>
          <div className="mt-auto flex items-end justify-between pt-3">
            <div>
              {hasOptions && <span className="block text-xs uppercase tracking-wider text-smoke">Desde</span>}
              <span className="font-display text-2xl text-gold">{formatCOP(minPrice(product))}</span>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-ketchup text-white transition-all duration-300 group-hover:rotate-90 group-hover:bg-gold group-hover:text-ink">
              <Plus className="h-5 w-5" aria-hidden />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
