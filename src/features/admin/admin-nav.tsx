"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import clsx from "clsx";
import { signOutAction } from "./actions";

const tabs = [
  { href: "/admin", label: "Productos" },
  { href: "/admin/categorias", label: "Categorías" },
  { href: "/admin/ajustes", label: "Ajustes" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-coal">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 sm:px-6">
        <Image src="/brand/logo.png" alt="Burger City" width={44} height={44} className="my-2 h-11 w-11" />
        <nav aria-label="Panel" className="order-last flex w-full sm:order-none sm:w-auto sm:flex-1">
          {tabs.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              aria-current={path === t.href ? "page" : undefined}
              className={clsx(
                "flex min-h-12 flex-1 items-center justify-center border-b-2 px-4 font-semibold transition-colors sm:min-h-15 sm:flex-none",
                path === t.href ? "border-gold text-gold" : "border-transparent text-cream/80 hover:text-cream",
              )}
            >
              {t.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center">
          <Link href="/" target="_blank" className="flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-smoke hover:text-gold">
            <ExternalLink className="h-4 w-4" aria-hidden /> Ver la web
          </Link>
          <form action={signOutAction}>
            <button type="submit" className="flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm font-semibold text-smoke hover:text-gold">
              <LogOut className="h-4 w-4" aria-hidden /> Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
