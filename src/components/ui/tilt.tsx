"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const MAX_DEG = 7;
const spring = { stiffness: 260, damping: 22 };

/** Inclina su contenido hacia el cursor. Con el dedo o con «reducir movimiento» no hace nada. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, spring);
  const rotateY = useSpring(y, spring);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((0.5 - (e.clientY - box.top) / box.height) * MAX_DEG);
    y.set(((e.clientX - box.left) / box.width - 0.5) * MAX_DEG);
  };
  const rest = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div onPointerMove={follow} onPointerLeave={rest} style={{ rotateX, rotateY, transformPerspective: 900 }} className={className}>
      {children}
    </motion.div>
  );
}
