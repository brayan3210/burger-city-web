"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Beef, Bike, ChevronDown, Package } from "lucide-react";

const cravings = ["una burger", "un patacón", "unas alitas", "una salchipapa", "un perro"];
const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ image = "/products/burger-hero.png" }: { image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });
  const burgerY = useTransform(smooth, [0, 1], [0, 220]);
  const burgerRotate = useTransform(smooth, [0, 1], [0, 18]);
  const burgerScale = useTransform(smooth, [0, 1], [1, 0.82]);
  const textY = useTransform(smooth, [0, 1], [0, -80]);
  const fade = useTransform(smooth, [0, 0.8], [1, 0]);

  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % cravings.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="wood grain relative isolate overflow-hidden pt-24 sm:pt-28">
      {/* Resplandor dorado y rayos girando detrás de la hamburguesa */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 -z-10 h-[46rem] w-[46rem] rounded-full bg-gold/10 blur-3xl lg:right-0" />
      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-center gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="font-script text-3xl text-gold sm:text-4xl">
            Bienvenidos a Burger City
          </motion.p>

          <h1 className="mt-2 font-display uppercase leading-[0.95]">
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="block text-5xl sm:text-7xl xl:text-8xl">
                Hoy se
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.42, ease }} className="block text-5xl sm:text-7xl xl:text-8xl">
                antoja
              </motion.span>
            </span>
            <span className="relative mt-1 block h-[1.15em] overflow-hidden text-4xl sm:text-6xl xl:text-7xl" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={cravings[i]}
                  initial={{ y: "100%", opacity: 0, rotateX: -70 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={{ y: "-100%", opacity: 0, rotateX: 70 }}
                  transition={{ duration: 0.55, ease }}
                  className="gold-text absolute left-0 block whitespace-nowrap"
                >
                  {cravings[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-6 max-w-md text-lg leading-relaxed text-smoke">
            Hamburguesas artesanales, perros, alitas y patacones en Girardot. Arma tu pedido aquí y llega a nuestro WhatsApp listo para preparar.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7, ease }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu" className="group relative inline-flex min-h-14 items-center gap-2 overflow-hidden rounded-full bg-ketchup px-8 text-lg font-extrabold text-white shadow-xl shadow-ketchup/30">
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Bike className="h-5 w-5" aria-hidden /> Pide a domicilio
            </Link>
            <Link href="/#favoritos" className="inline-flex min-h-14 items-center rounded-full border border-gold/60 px-8 text-lg font-bold text-gold transition-colors hover:bg-gold hover:text-ink">
              Favoritos de la casa
            </Link>
          </motion.div>

          <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.25 } } }} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold uppercase tracking-wider text-cream/80">
            {[
              { icon: Beef, label: "Carne artesanal" },
              { icon: Bike, label: "Domicilios" },
              { icon: Package, label: "Combos para compartir" },
            ].map(({ icon: Icon, label }) => (
              <motion.li key={label} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold" aria-hidden /> {label}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <motion.div
            aria-hidden
            className="absolute inset-[6%] rounded-full"
            style={{ background: "repeating-conic-gradient(from 0deg, rgba(233,185,73,0.16) 0deg 8deg, transparent 8deg 22deg)" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <div aria-hidden className="absolute inset-[18%] rounded-full bg-ketchup/25 blur-3xl" />
          <motion.div style={{ y: burgerY, rotate: burgerRotate, scale: burgerScale }} className="absolute inset-0">
            <motion.div
              initial={{ scale: 0.4, opacity: 0, rotate: -25, y: -120 }}
              animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.35 }}
              className="h-full w-full"
            >
              <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="relative h-full w-full">
                <Image src={image} alt="Hamburguesa con queso, tomate y lechuga de Burger City" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.65)]" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Sello giratorio */}
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", delay: 1.1, stiffness: 160, damping: 12 }} className="absolute bottom-[8%] left-0 sm:left-[2%]">
            <div className="relative grid h-28 w-28 place-items-center rounded-full bg-ketchup text-center shadow-2xl sm:h-32 sm:w-32">
              <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} aria-hidden>
                <defs>
                  <path id="circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                </defs>
                <text fontSize="7.6" fontWeight="800" letterSpacing="1.1" fill="#fff">
                  <textPath href="#circle">CARGADA DE SABOR • HECHA CON PASIÓN •</textPath>
                </text>
              </motion.svg>
              <span className="font-display text-sm leading-tight text-gold-soft">
                100%
                <br />
                sabor
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a href="#categorias" style={{ opacity: fade }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-smoke md:flex" aria-label="Bajar a las categorías">
        Explora
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown className="h-5 w-5 text-gold" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
