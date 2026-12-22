"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, ShoppingBag, Send } from "lucide-react";
import { SectionHeading } from "./section-heading";

const steps = [
  { icon: ShoppingBag, title: "Arma tu pedido", text: "Elige tus productos, la presentación (sencilla, con papa o con papa y gaseosa) y deja notas para la cocina." },
  { icon: MapPin, title: "Dinos dónde", text: "Escribe tu dirección y barrio, o comparte tu ubicación con un toque. Elige cómo vas a pagar." },
  { icon: Send, title: "Envía por WhatsApp", text: "Tu pedido llega escrito y ordenado a nuestro WhatsApp. Te confirmamos el domicilio y salimos." },
];

export function HowToOrder() {
  return (
    <section id="como-pedir" aria-labelledby="how-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-28 sm:px-6">
      <SectionHeading id="how-title" kicker="Domicilios" title={<>Pedir es <span className="text-ketchup">así de fácil</span></>} />
      <ol className="relative grid gap-6 md:grid-cols-3">
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[16%] right-[16%] top-10 hidden h-0.5 origin-left bg-gradient-to-r from-gold via-ketchup to-gold md:block"
        />
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.2 + i * 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center"
          >
            <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-gold bg-ink">
              <s.icon className="h-8 w-8 text-gold" aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-ketchup font-display text-sm text-white">{i + 1}</span>
            </div>
            <h3 className="mt-5 font-display text-xl uppercase">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-smoke">{s.text}</p>
          </motion.li>
        ))}
      </ol>
      <div className="mt-12 text-center">
        <Link href="/menu" className="inline-flex min-h-14 items-center rounded-full bg-ketchup px-10 text-lg font-extrabold text-white shadow-xl shadow-ketchup/30 transition-transform hover:-translate-y-0.5">
          Empezar mi pedido
        </Link>
      </div>
    </section>
  );
}
