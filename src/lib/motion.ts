import type { Variants } from "motion/react";

/** Ritmo único de la web: todas las animaciones salen de aquí. */
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const springSoft = { type: "spring", stiffness: 300, damping: 32 } as const;
export const springSnappy = { type: "spring", stiffness: 420, damping: 34 } as const;

/** Entrada del hero: sube, crece y se enfoca. Se pasa el retraso con `custom`. */
export const heroIn: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97, filter: "blur(4px)" },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.8, delay, ease: easeOut } }),
};

/** Contenedor + hijos escalonados al entrar en pantalla. */
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 24 } },
};
export const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-60px" } } as const;
