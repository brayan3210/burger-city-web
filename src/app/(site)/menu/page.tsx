import type { Metadata } from "next";
import { getPublicMenu, getStoreSettings } from "@/application/get-menu";
import { MenuView } from "@/features/menu/menu-view";

export const metadata: Metadata = {
  title: "Menú y domicilios",
  description: "Carta completa de Burger City Girardot: hamburguesas, hot dogs, alitas, patacones, papas, combos y bebidas.",
};

export default async function MenuPage() {
  const [menu, settings] = await Promise.all([getPublicMenu(), getStoreSettings()]);
  return (
    <div className="pb-24 pt-10 sm:pt-14">
      <header className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <h1 className="font-display text-4xl leading-[1.05] sm:text-6xl">Arma tu pedido</h1>
        <p className="mt-4 max-w-xl text-bark">
          Elige, personaliza y envía. Te llega a WhatsApp con todo escrito. {settings.deliveryNote}
        </p>
      </header>
      <MenuView menu={menu} />
    </div>
  );
}
