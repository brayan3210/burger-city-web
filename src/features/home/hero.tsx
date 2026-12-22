"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Beef, Bike, Package } from "lucide-react";
import { easeOut, heroIn } from "@/lib/motion";

const cravings = ["una burger", "un patacón", "unas alitas", "una salchipapa", "un perro"];
const badges = [
  { icon: Beef, label: "Carne artesanal" },
  { icon: Bike, label: "Domicilios" },
  { icon: Package, label: "Combos para compartir" },
];
const enter = (delay: number) => ({ variants: heroIn, custom: delay, initial: "hidden", animate: "show" }) as const;

export function Hero({ image = "/brand/hero.webp" }: { image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[calc(100svh-7rem)] items-end overflow-hidden rounded-b-[2rem] bg-ink text-white sm:min-h-[min(86svh,50rem)] sm:rounded-b-[2.5rem]">
      <motion.div style={{ y: photoY }} className="absolute inset-0 -z-20 max-sm:bottom-[52%]">
        <Image src={image} alt="" fill priority sizes="100vw" className="slow-zoom object-cover object-[88%_100%] sm:object-center" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-50% via-ink/20 to-transparent sm:from-0% sm:from-ink/85 sm:via-ink/15" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink/80 via-ink/30 to-transparent sm:block" />

      <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-64 sm:px-6 sm:pb-24 sm:pt-24">
        <motion.h1 {...enter(0.5)}>
          <span className="block font-script text-[clamp(3.4rem,10vw,8rem)] leading-[0.95] text-mustard">Bienvenidos</span>
          <span className="block font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-tight">a Burger City</span>
        </motion.h1>
        <motion.p {...enter(0.65)} className="mt-3 font-display text-xl sm:text-3xl">
          Hoy se antoja <Craving />
        </motion.p>
        <motion.p {...enter(0.8)} className="mt-3 max-w-md text-lg leading-relaxed">
          Hamburguesas artesanales, perros, alitas y patacones en Girardot. Arma tu pedido aquí y envíalo por WhatsApp.
        </motion.p>
        <motion.div {...enter(0.95)} className="mt-7 flex flex-wrap gap-3">
          <Link href="/menu" className="btn-shine inline-flex min-h-14 items-center rounded-full bg-mustard px-8 text-lg font-extrabold text-ink">
            Pide a domicilio
          </Link>
          <Link href="/#favoritos" className="inline-flex min-h-14 items-center rounded-full border-2 border-white/80 bg-ink/30 px-7 text-lg font-bold transition-colors hover:bg-white hover:text-ink">
            Ver favoritos
          </Link>
        </motion.div>
        <motion.ul {...enter(1.1)} className="mt-7 hidden flex-wrap gap-2 sm:flex">
          {badges.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 rounded-full border border-white/30 bg-ink/50 px-4 py-2 font-semibold">
              <Icon className="h-4 w-4 text-mustard" aria-hidden /> {label}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/** Palabra que va cambiando. Con «reducir movimiento» se queda en la primera. */
function Craving() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setI((n) => (n + 1) % cravings.length), 2400);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <span className="inline-grid align-bottom">
      <AnimatePresence initial={false}>
        <motion.span
          key={cravings[i]}
          initial={{ y: "60%", opacity: 0, rotateX: -70 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: "-60%", opacity: 0, rotateX: 70 }}
          transition={{ duration: 0.4, ease: easeOut }}
          className="col-start-1 row-start-1 whitespace-nowrap text-mustard underline decoration-ketchup decoration-4 underline-offset-8"
        >
          {cravings[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
