"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import clsx from "clsx";
import { easeOut } from "@/lib/motion";

interface Props {
  id: string;
  title: string;
  /** Última palabra del título, en letra manuscrita. */
  script?: string;
  center?: boolean;
  children?: ReactNode;
}

export function SectionHeading({ id, title, script, center, children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: easeOut }}
      className={clsx("mb-10 max-w-2xl", center && "mx-auto text-center")}
    >
      <h2 id={id} className="text-balance font-display text-4xl leading-[1.1] sm:text-5xl">
        {title} {script && <span className="font-script text-[1.15em] text-ketchup">{script}</span>}
      </h2>
      {children && <p className="mt-3 text-lg leading-relaxed opacity-85">{children}</p>}
    </motion.div>
  );
}
