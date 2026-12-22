import { getPublicMenu, getStoreSettings } from "@/application/get-menu";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Providers } from "@/components/layout/providers";
import type { Catalog } from "@/domain/order";
import { CartDrawer } from "@/features/checkout/cart-drawer";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menu, settings] = await Promise.all([getPublicMenu(), getStoreSettings()]);
  const catalog: Catalog = Object.fromEntries(
    menu.products.flatMap((p) => p.variants.map((v) => [v.id, { name: p.name, variantLabel: v.label, unitPrice: v.price }])),
  );

  return (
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
      <Footer settings={settings} />
      <CartDrawer settings={settings} catalog={catalog} />
    </Providers>
  );
}
