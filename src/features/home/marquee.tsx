"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const words = ["Burgers premium", "Hot dogs", "Alitas BBQ", "Patacones", "Salchipapas", "Combos", "Carnes a la plancha", "Maicitos"];

/** Cinta dorada infinita con las categorías, inclinada como las bandas de la carta. */
export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative z-10 -my-6 -rotate-2 overflow-hidden py-2" aria-hidden>
      <div className="gold-band flex border-y-4 border-ink py-3">
        <motion.div className="flex shrink-0 items-center gap-8 pr-8" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl uppercase sm:text-2xl">
              {w} <Star className="h-5 w-5 fill-ketchup text-ketchup" />
            </span>
          ))}
          {row.map((w, i) => (
            <span key={`b${i}`} className="flex items-center gap-8 whitespace-nowrap font-display text-xl uppercase sm:text-2xl">
              {w} <Star className="h-5 w-5 fill-ketchup text-ketchup" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
