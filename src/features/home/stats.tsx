"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { easeOut, inView, stagger, staggerItem } from "@/lib/motion";

export interface Stat {
  value: number;
  label: string;
}

/** Cifras de la carta, contadas en el servidor a partir de los datos reales. */
export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <motion.dl {...inView} variants={stagger} className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-20 sm:gap-5 sm:px-6 sm:pt-24 lg:grid-cols-4">
      {stats.map((s) => (
        <motion.div key={s.label} variants={staggerItem} className="flex flex-col-reverse rounded-3xl bg-white px-4 py-6 text-center shadow-lg shadow-cocoa/10">
          <dt className="font-semibold text-bark">{s.label}</dt>
          <dd className="font-display text-4xl text-ketchup sm:text-5xl">
            <CountUp to={s.value} />
          </dd>
        </motion.div>
      ))}
    </motion.dl>
  );
}

/** El número final viene en el HTML; el conteo es solo un efecto encima. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!seen || reduced) return;
    const run = animate(0, to, {
      duration: 1.2,
      ease: easeOut,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => run.complete();
  }, [seen, reduced, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}
