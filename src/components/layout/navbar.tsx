"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { ShoppingBag } from "lucide-react";
import clsx from "clsx";
import { useCart } from "@/features/cart/cart-store";
import { itemCount, subtotal } from "@/domain/order";
import { formatCOP } from "@/domain/money";

const links = [
  { href: "/#favoritos", label: "Favoritos" },
  { href: "/menu", label: "Menú" },
  { href: "/#como-pedir", label: "Cómo pedir" },
  { href: "/#ubicacion", label: "Ubicación" },
];

const noop = () => () => {};
/** true solo en el cliente: evita desajustes de hidratación con el carrito guardado en localStorage. */
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

export function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const bump = useCart((s) => s.bump);
  const open = useCart((s) => s.open);
  const count = hydrated ? itemCount(lines) : 0;
  const total = hydrated ? subtotal(lines) : 0;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          solid ? "border-b border-line/70 bg-ink/85 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6" aria-label="Principal">
          <Link href="/" className="flex items-center gap-2" aria-label="Burger City, inicio">
            <Image src="/brand/logo.png" alt="" width={52} height={52} className="h-11 w-11 sm:h-13 sm:w-13" priority />
            <span className="hidden font-script text-2xl text-gold sm:inline">Girardot</span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group relative text-sm font-semibold uppercase tracking-widest text-cream/85 transition-colors hover:text-gold">
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <motion.button
            key={bump}
            type="button"
            onClick={open}
            animate={bump ? { scale: [1, 1.18, 0.94, 1] } : undefined}
            transition={{ duration: 0.45 }}
            className="relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-ketchup px-4 py-2 font-bold text-white shadow-lg shadow-ketchup/30 transition-colors hover:bg-ketchup-deep"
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
                  className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1 text-xs font-extrabold text-ink"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      {/* Barra inferior en móvil cuando hay productos: el CTA siempre a mano. */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-3 bottom-3 z-40 md:hidden"
          >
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
