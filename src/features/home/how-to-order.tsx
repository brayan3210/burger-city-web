"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Drip } from "@/components/ui/drip";
import { inView, stagger, staggerItem } from "@/lib/motion";
import { SectionHeading } from "./section-heading";

const stepsFor = (acceptsPickup: boolean) => [
  { title: "Arma tu pedido", text: "Elige tus productos, la presentación (sencilla, con papa o con papa y gaseosa) y deja notas para la cocina." },
  acceptsPickup
    ? { title: "Domicilio o recoger", text: "Escribe tu dirección o comparte tu ubicación con un toque. Si prefieres, recógelo en el local." }
    : { title: "Dinos dónde", text: "Escribe tu dirección y barrio, o comparte tu ubicación con un toque." },
  { title: "Envía por WhatsApp", text: "Tu pedido llega escrito y ordenado a nuestro WhatsApp. Te confirmamos y empezamos a prepararlo." },
];

export function HowToOrder({ acceptsPickup }: { acceptsPickup: boolean }) {
  return (
    <section id="como-pedir" aria-labelledby="how-title" className="relative scroll-mt-16 bg-ketchup-deep pb-24 pt-44 text-white">
      <div aria-hidden className="absolute inset-x-0 top-0 h-6 bg-mustard" />
      <Drip className="top-6! text-mustard" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading id="how-title" title="Tu antojo en 3 pasos" center />
        <motion.ol {...inView} variants={stagger} className="grid gap-8 md:grid-cols-3 md:gap-5">
          {stepsFor(acceptsPickup).map((s, i) => (
            <motion.li key={s.title} variants={staggerItem} className="relative rounded-3xl border-2 border-dashed border-white/50 bg-white/10 p-6 pt-9">
              <span aria-hidden className="absolute -top-6 left-6 grid h-12 w-12 place-items-center rounded-full bg-mustard font-display text-xl text-ink">
                {i + 1}
              </span>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </motion.li>
          ))}
        </motion.ol>
        <div className="mt-12 text-center">
          <Link href="/menu" className="inline-flex min-h-14 items-center rounded-full bg-mustard px-10 text-lg font-extrabold text-ink transition-transform hover:-translate-y-0.5">
            Empezar mi pedido
          </Link>
        </div>
      </div>
    </section>
  );
}
