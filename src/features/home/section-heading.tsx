"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function SectionHeading({ kicker, title, children, id }: { kicker: string; title: ReactNode; children?: ReactNode; id: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-12 max-w-2xl"
    >
      <p className="font-script text-3xl text-gold">{kicker}</p>
      <h2 id={id} className="font-display text-4xl uppercase leading-none sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-smoke">{children}</p>}
    </motion.div>
  );
}
