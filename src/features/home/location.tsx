import { Clock, MapPin, Navigation } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { mapsEmbedUrl, mapsUrl } from "@/config/site";
import { formatPhone, type StoreSettings } from "@/domain/settings";
import { SectionHeading } from "./section-heading";

const button = "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-lg font-bold transition-colors duration-200";

export function Location({ settings }: { settings: StoreSettings }) {
  return (
    <section id="ubicacion" aria-labelledby="loc-title" className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-10 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHeading id="loc-title" title="Visítanos en" script="Girardot" />
        <ul className="space-y-4 text-lg">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-ketchup" aria-hidden /> {settings.address}
          </li>
          {settings.hours.map((h) => (
            <li key={h.days} className="flex items-start gap-3">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-ketchup" aria-hidden /> <span className="text-balance">{h.days}, {h.time}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={mapsUrl(settings.address)} target="_blank" rel="noopener noreferrer" className={`${button} bg-mustard text-ink hover:brightness-105`}>
            <Navigation className="h-5 w-5" aria-hidden /> Cómo llegar
          </a>
          <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${button} border-2 border-sand hover:border-cocoa`}>
            <WhatsAppIcon className="h-5 w-5 text-leaf" /> {formatPhone(settings.whatsapp)}
          </a>
        </div>
      </div>
      <iframe
        src={mapsEmbedUrl(settings.address)}
        title={`Mapa: ${settings.address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[4/3] w-full rounded-3xl border-4 border-mustard bg-white"
      />
    </section>
  );
}
