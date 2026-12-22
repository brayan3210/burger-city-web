"use client";

import { useId } from "react";
import clsx from "clsx";
import { motion } from "motion/react";
import { easeOut } from "@/lib/motion";

const TILE =
  "M0 0H360V22C350 22 346 26 344 34V40a10 10 0 0 1-20 0V34C322 24 312 22 300 22C286 22 282 28 280 40V66a13 13 0 0 1-26 0V40C252 28 244 22 230 22C216 22 212 26 210 34V38a9 9 0 0 1-18 0V34C190 26 184 22 170 22C154 22 148 28 146 42V54a12 12 0 0 1-24 0V42C120 28 112 22 98 22C84 22 80 26 78 34V74a11 11 0 0 1-22 0V34C54 26 46 22 34 22H0Z";

/** Queso fundido que escurre desde la sección de arriba. El color se da con una clase `text-*`. */
export function Drip({ className }: { className?: string }) {
  const id = useId();
  return (
    <motion.svg
      aria-hidden
      initial={{ scaleY: 0.25 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: easeOut }}
      className={clsx("pointer-events-none absolute inset-x-0 top-full z-10 -mt-px h-[90px] w-full origin-top", className)}
    >
      <defs>
        <pattern id={id} width="360" height="90" patternUnits="userSpaceOnUse">
          <path d={TILE} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="90" fill={`url(#${id})`} />
    </motion.svg>
  );
}
