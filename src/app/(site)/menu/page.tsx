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
    <div className="pb-24 pt-24 sm:pt-28">
      <header className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <p className="font-script text-3xl text-gold">Nuestra carta</p>
        <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl">
          Arma tu <span className="text-ketchup">pedido</span>
        </h1>
        <p className="mt-4 max-w-xl text-smoke">
          Elige, personaliza y envía. Te llega a WhatsApp con todo escrito. {settings.deliveryNote}
        </p>
      </header>
      <MenuView menu={menu} />
    </div>
  );
}
