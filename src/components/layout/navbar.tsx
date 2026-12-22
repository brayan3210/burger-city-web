"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import clsx from "clsx";
import { useCart } from "@/features/cart/cart-store";
import { itemCount, subtotal } from "@/domain/order";
import { formatCOP } from "@/domain/money";
import { easeOut, springSnappy, springSoft } from "@/lib/motion";
import { useHydrated } from "@/lib/use-hydrated";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/#favoritos", label: "Favoritos" },
  { href: "/#como-pedir", label: "Cómo pedir" },
  { href: "/#ubicacion", label: "Ubicación" },
];

export function Navbar() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const open = useCart((s) => s.open);
  const count = hydrated ? itemCount(lines) : 0;
  const total = hydrated ? subtotal(lines) : 0;

  return (
    <>
      <header className="sticky top-0 z-50 bg-mustard text-ink shadow-lg shadow-black/30">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6" aria-label="Principal">
          <Link href="/" className="transition-transform duration-300 hover:-rotate-3 hover:scale-105" aria-label="Burger City, inicio">
            <Image src="/brand/logo.png" alt="" width={72} height={72} className="h-14 w-14 sm:h-18 sm:w-18" priority />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <NavLink {...l} active={path === l.href} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <CartButton count={count} total={total} onClick={open} />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full hover:bg-ink/10 md:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.ul
              id="menu-movil"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: easeOut } }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
              className="absolute inset-x-0 top-full -z-10 border-t border-ink/15 bg-mustard p-3 shadow-xl md:hidden"
            >
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={path === l.href ? "page" : undefined}
                    className={clsx("flex min-h-12 items-center rounded-2xl px-4 text-lg font-bold", path === l.href && "bg-ink text-mustard")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <ScrollProgress />
      </header>

      {/* Barra inferior en móvil cuando hay productos: el CTA siempre a mano. */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={springSoft} className="fixed inset-x-3 bottom-3 z-40 md:hidden">
            <button
              type="button"
              onClick={open}
              className="flex min-h-14 w-full cursor-pointer items-center justify-between rounded-2xl bg-gold px-5 font-bold text-ink shadow-2xl shadow-black/60"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" aria-hidden /> Ver pedido · {count}
              </span>
              <span>{formatCOP(total)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={clsx("relative flex min-h-11 items-center rounded-full px-4 font-bold transition-colors duration-200", active ? "text-mustard" : "hover:bg-ink/10")}
    >
      {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-ink" transition={springSnappy} />}
      <span className="relative">{label}</span>
    </Link>
  );
}

function CartButton({ count, total, onClick }: { count: number; total: number; onClick: () => void }) {
  const bump = useCart((s) => s.bump);
  return (
    <motion.button
      key={bump}
      type="button"
      onClick={onClick}
      animate={bump ? { scale: [1, 1.18, 0.95, 1], rotate: [0, -8, 0, 0] } : undefined}
      transition={{ duration: 0.45 }}
      className="relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-ketchup px-4 py-2 font-bold text-white transition-colors hover:bg-ketchup-deep"
      aria-label={`Abrir pedido, ${count} productos`}
    >
      <ShoppingBag className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">{count > 0 ? formatCOP(total) : "Mi pedido"}</span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1 text-xs font-extrabold text-mustard"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return <motion.div aria-hidden style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-ketchup" />;
}
