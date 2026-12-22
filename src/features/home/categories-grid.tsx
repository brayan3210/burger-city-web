"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import clsx from "clsx";
import { Tilt } from "@/components/ui/tilt";
import { formatCOP } from "@/domain/money";
import { inView, stagger, staggerItem } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

export interface CategoryTile {
  slug: string;
  name: string;
  image: string;
  count: number;
  from: number;
}

/** Mosaico con fotos: la primera familia va en grande y el último recuadro invita a pedir. */
export function CategoriesGrid({ tiles }: { tiles: CategoryTile[] }) {
  return (
    <section id="categorias" aria-labelledby="cat-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading id="cat-title" title="Nuestra" script="carta" center>
        Escoge tu antojo. Cada categoría te lleva directo a sus platos.
      </SectionHeading>
      <motion.ul {...inView} variants={stagger} className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-5 md:grid-cols-4">
        {tiles.map((tile, i) => (
          <motion.li key={tile.slug} variants={staggerItem} className={clsx(i === 0 && "col-span-2 row-span-2")}>
            <Tile {...tile} large={i === 0} />
          </motion.li>
        ))}
        <motion.li variants={staggerItem} className="col-span-2">
          <Link href="/menu" className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl bg-ketchup-deep p-5 text-center text-white">
            <span className="text-balance font-display text-2xl leading-tight sm:text-4xl">¿Ya sabes qué quieres?</span>
            <span className="inline-flex min-h-12 items-center rounded-full bg-mustard px-7 font-extrabold text-ink">Ver toda la carta</span>
          </Link>
        </motion.li>
      </motion.ul>
    </section>
  );
}

function Tile({ slug, name, image, count, from, large }: CategoryTile & { large: boolean }) {
  return (
    <Tilt className="h-full">
      <Link href={`/menu#${slug}`} className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-mustard p-4 text-white shadow-lg shadow-cocoa/15 sm:p-5">
        <Image
          src={image}
          alt=""
          fill
          sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
        />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent" />
        <span className={clsx("relative font-display leading-tight", large ? "text-3xl sm:text-5xl" : "text-lg sm:text-2xl")}>{name}</span>
        <span className="relative mt-1 text-sm font-semibold sm:text-base">
          <span className={clsx(!large && "max-sm:hidden")}>
            {count} {count === 1 ? "opción" : "opciones"},{" "}
          </span>
          desde <span className="whitespace-nowrap">{formatCOP(from)}</span>
        </span>
      </Link>
    </Tilt>
  );
}
