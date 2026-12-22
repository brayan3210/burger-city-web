import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { Drip } from "@/components/ui/drip";
import { siteConfig } from "@/config/site";
import { formatPhone, type StoreSettings } from "@/domain/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function Footer({ settings }: { settings: StoreSettings }) {
  return (
    <footer className="relative bg-ink text-cream pb-28 pt-32 md:pb-12">
      <Drip className="top-0! mt-0! text-paper" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <Image src="/brand/logo.png" alt="Burger City" width={120} height={120} className="h-24 w-24" />
          <p className="mt-4 max-w-xs text-smoke">{siteConfig.tagline}. Domicilios en {siteConfig.city}.</p>
        </div>
        <div className="space-y-3 text-smoke">
          <h2 className="font-display text-xl text-mustard">Visítanos</h2>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
            {settings.address}
          </p>
          {settings.hours.map((h) => (
            <p key={h.days} className="flex items-start gap-2">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
              {h.days}: {h.time}
            </p>
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="font-display text-xl text-mustard">Pide ya</h2>
          <a
            href={`https://wa.me/${settings.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-5 w-5" /> {formatPhone(settings.whatsapp)}
          </a>
          <p>
            <Link href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="text-smoke underline-offset-4 hover:text-gold hover:underline">
              Burger City en Facebook
            </Link>
          </p>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-4 text-xs text-smoke sm:px-6">
        © {siteConfig.name} {siteConfig.city}. Precios en pesos colombianos, sujetos a cambio. Las fotos son de referencia.
      </p>
    </footer>
  );
}
