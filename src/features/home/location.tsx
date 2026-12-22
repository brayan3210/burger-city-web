"use client";

import { motion } from "motion/react";
import { Clock, MapPin, Navigation } from "lucide-react";
import { mapsUrl } from "@/config/site";
import { formatPhone, type StoreSettings } from "@/domain/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function Location({ settings }: { settings: StoreSettings }) {
  return (
    <section id="ubicacion" aria-labelledby="loc-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-28 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-ketchup-deep via-ketchup to-[#ff5a3c] p-8 sm:p-14"
      >
        <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10" />
        <div aria-hidden className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-gold/30 blur-2xl" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className="font-script text-3xl text-gold-soft">Visítanos o pide</p>
            <h2 id="loc-title" className="font-display text-4xl uppercase leading-none text-white sm:text-5xl">
              Estamos en Girardot
            </h2>
            <ul className="mt-6 space-y-3 text-lg text-white/90">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden /> {settings.address}
              </li>
              {settings.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0" aria-hidden /> {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 font-bold text-white transition-transform hover:-translate-y-0.5">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> {formatPhone(settings.whatsapp)}
            </a>
            <a href={mapsUrl(settings.address)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-7 font-bold text-ink transition-transform hover:-translate-y-0.5">
              <Navigation className="h-5 w-5" aria-hidden /> Cómo llegar
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
