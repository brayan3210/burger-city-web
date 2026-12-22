import type { Metadata, Viewport } from "next";
import "@fontsource/alfa-slab-one/400.css";
import "@fontsource/kaushan-script/400.css";
import "@fontsource-variable/karla";
import "./globals.css";
import { siteConfig } from "@/config/site";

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
  themeColor: "#f7b500",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
