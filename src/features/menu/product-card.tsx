"use client";

import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { minPrice, type Product } from "@/domain/menu";
import { formatCOP } from "@/domain/money";
import { easeOut } from "@/lib/motion";
import { ProductPhoto } from "@/components/ui/product-photo";
import { Tilt } from "@/components/ui/tilt";
import { ProductBadges } from "./product-badges";
import { ProductPrice } from "./product-price";
import { useProductSheet } from "./product-sheet-store";

interface Props {
  product: Product;
  /** Foto de referencia si el producto aún no tiene la suya. Sin ninguna, la tarjeta es solo texto. */
  fallbackImage?: string;
  index?: number;
}

export function ProductCard({ product, fallbackImage, index = 0 }: Props) {
  const show = useProductSheet((s) => s.show);
  const image = product.image ?? fallbackImage;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.05, ease: easeOut }}
      className="h-full"
    >
      <Tilt className="h-full">
        <button
          type="button"
          onClick={() => show(product)}
          aria-label={`${product.name}, desde ${formatCOP(minPrice(product))}. Ver opciones`}
          className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-white text-left text-cocoa shadow-lg shadow-cocoa/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-cocoa/20"
        >
          {image && (
            <span className="relative block aspect-[4/3] w-full overflow-hidden bg-mustard">
              <ProductPhoto src={image} sizes="(min-width: 640px) 320px, 80vw" className="transition-transform duration-500 ease-out-expo group-hover:scale-105" />
            </span>
          )}
          <span className="flex flex-1 flex-col gap-2 p-5">
            <ProductBadges badges={product.badges} />
            <h3 className="font-display text-xl leading-tight">{product.name}</h3>
            <span className="line-clamp-3 leading-relaxed text-bark">{product.description}</span>
            <span className="mt-auto flex items-center justify-between pt-3">
              <ProductPrice product={product} />
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mustard text-ink transition-transform duration-300 group-hover:rotate-90">
                <Plus className="h-5 w-5" aria-hidden />
              </span>
            </span>
          </span>
        </button>
      </Tilt>
    </motion.article>
  );
}
