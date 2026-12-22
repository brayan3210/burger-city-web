"use client";

import { Plus } from "lucide-react";
import { ProductPhoto } from "@/components/ui/product-photo";
import { minPrice, type Product } from "@/domain/menu";
import { formatCOP } from "@/domain/money";
import { ProductBadges } from "./product-badges";
import { ProductPrice } from "./product-price";
import { useProductSheet } from "./product-sheet-store";

/** Plato en la carta: texto a la izquierda y foto a la derecha. Sin foto se ve igual de completo. */
export function ProductRow({ product }: { product: Product }) {
  const show = useProductSheet((s) => s.show);
  return (
    <button
      type="button"
      onClick={() => show(product)}
      aria-label={`${product.name}, desde ${formatCOP(minPrice(product))}. Ver opciones`}
      className="group flex h-full w-full cursor-pointer overflow-hidden rounded-3xl bg-white text-left shadow-md shadow-cocoa/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-cocoa/20"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1.5 p-5">
        <ProductBadges badges={product.badges} />
        <span className="font-display text-xl leading-tight">{product.name}</span>
        <span className="line-clamp-3 leading-relaxed text-bark">{product.description}</span>
        <span className="mt-auto flex items-center justify-between gap-2 pt-3">
          <ProductPrice product={product} />
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mustard text-ink transition-transform duration-300 group-hover:rotate-90">
            <Plus className="h-5 w-5" aria-hidden />
          </span>
        </span>
      </span>
      {product.image && (
        <span className="relative w-32 shrink-0 overflow-hidden bg-mustard sm:w-44">
          <ProductPhoto src={product.image} sizes="176px" className="transition-transform duration-500 ease-out-expo group-hover:scale-105" />
        </span>
      )}
    </button>
  );
}
