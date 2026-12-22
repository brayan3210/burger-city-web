import type { Metadata, Viewport } from "next";
import "@fontsource/alfa-slab-one/400.css";
import "@fontsource/kaushan-script/400.css";
import "@fontsource-variable/karla";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Providers } from "@/components/layout/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/features/checkout/cart-drawer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${siteConfig.name} ${siteConfig.city} · Hamburguesas a domicilio`,
    template: `%s · ${siteConfig.name} ${siteConfig.city}`,
  },
  description: siteConfig.description,
  icons: { icon: "/brand/logo.png" },
  openGraph: {
    title: `${siteConfig.name} ${siteConfig.city}`,
    description: siteConfig.description,
    images: ["/brand/logo.png"],
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
          >
            Saltar al contenido
          </a>
          <Navbar />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
