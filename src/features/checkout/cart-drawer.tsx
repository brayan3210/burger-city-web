"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Clock, Minus, Plus, ShoppingBag, Trash2, X, PartyPopper } from "lucide-react";
import { useCart } from "@/features/cart/cart-store";
import { ProductSheet } from "@/features/menu/product-sheet";
import { lineTotal, subtotal, type Catalog } from "@/domain/order";
import type { StoreSettings } from "@/domain/settings";
import { formatCOP } from "@/domain/money";
import { CheckoutForm } from "./checkout-form";

type Step = "cart" | "details" | "sent";

export function CartDrawer({ settings, catalog }: { settings: StoreSettings; catalog: Catalog }) {
  const { lines, isOpen, close, setQty, remove, clear, refresh } = useCart();
  const [step, setStep] = useState<Step>("cart");

  useEffect(() => refresh(catalog), [refresh, catalog]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen, close]);

  const handleClose = () => {
    close();
    setTimeout(() => setStep((s) => (s === "sent" ? "cart" : s)), 400);
  };

  const titles: Record<Step, string> = { cart: "Tu pedido", details: "Datos de entrega", sent: "¡Pedido listo!" };

  return (
    <>
      <ProductSheet />
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[55]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" aria-label="Cerrar pedido" onClick={handleClose} className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="absolute right-0 top-0 flex h-dvh w-full max-w-md flex-col border-l border-sand bg-paper"
            >
              <header className="flex items-center gap-3 border-b border-sand px-5 py-4">
                {step === "details" && (
                  <button type="button" onClick={() => setStep("cart")} aria-label="Volver al pedido" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full hover:bg-white">
                    <ArrowLeft className="h-5 w-5" aria-hidden />
                  </button>
                )}
                <h2 id="cart-title" className="flex-1 font-display text-xl text-ketchup-deep">
                  {titles[step]}
                </h2>
                <button type="button" onClick={handleClose} aria-label="Cerrar" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full hover:bg-white">
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto px-5 py-5" data-lenis-prevent>
                <AnimatePresence mode="wait" initial={false}>
                  {step === "cart" && (
                    <motion.div key="cart" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      {lines.length === 0 ? (
                        <div className="grid place-items-center gap-4 py-20 text-center">
                          <ShoppingBag className="h-14 w-14 text-sand" aria-hidden />
                          <p className="text-bark">Tu pedido está vacío.</p>
                          <Link href="/menu" onClick={handleClose} className="rounded-full bg-ketchup px-6 py-3 font-bold text-white">
                            Ver el menú
                          </Link>
                        </div>
                      ) : (
                        <ul className="space-y-3">
                          <AnimatePresence initial={false}>
                            {lines.map((l) => (
                              <motion.li key={l.key} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }} className="rounded-2xl border border-sand bg-white p-4">
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <p className="font-bold">{l.name}</p>
                                    <p className="text-sm text-bark">{l.variantLabel}</p>
                                    {l.note && <p className="mt-1 text-sm italic text-bark">“{l.note}”</p>}
                                  </div>
                                  <button type="button" onClick={() => remove(l.key)} aria-label={`Quitar ${l.name}`} className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-bark hover:text-ketchup">
                                    <Trash2 className="h-4 w-4" aria-hidden />
                                  </button>
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                  <div className="flex items-center rounded-full border border-sand">
                                    <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Quitar uno" className="grid h-10 w-10 cursor-pointer place-items-center hover:text-ketchup-deep">
                                      <Minus className="h-4 w-4" aria-hidden />
                                    </button>
                                    <span className="w-6 text-center font-bold">{l.qty}</span>
                                    <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Agregar uno" className="grid h-10 w-10 cursor-pointer place-items-center hover:text-ketchup-deep">
                                      <Plus className="h-4 w-4" aria-hidden />
                                    </button>
                                  </div>
                                  <span className="font-display text-lg text-ketchup-deep">{formatCOP(lineTotal(l))}</span>
                                </div>
                              </motion.li>
                            ))}
                          </AnimatePresence>
                        </ul>
                      )}
                    </motion.div>
                  )}

                  {step === "details" && settings.isOpen && (
                    <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                      <CheckoutForm lines={lines} settings={settings} onSent={() => setStep("sent")} />
                    </motion.div>
                  )}

                  {step === "sent" && (
                    <motion.div key="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center gap-4 py-16 text-center">
                      <motion.div initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}>
                        <PartyPopper className="h-16 w-16 text-ketchup-deep" aria-hidden />
                      </motion.div>
                      <p className="font-display text-2xl">Ya casi</p>
                      <p className="max-w-xs text-bark">Se abrió WhatsApp con tu pedido escrito. Solo presiona <strong className="text-cocoa">Enviar</strong> y te confirmamos el domicilio.</p>
                      <button
                        type="button"
                        onClick={() => {
                          clear();
                          handleClose();
                        }}
                        className="mt-2 min-h-11 cursor-pointer rounded-full bg-mustard px-6 font-bold text-ink"
                      >
                        Listo, vaciar pedido
                      </button>
                      <button type="button" onClick={() => setStep("details")} className="cursor-pointer text-sm text-bark underline underline-offset-4 hover:text-ketchup-deep">
                        No se abrió WhatsApp, intentar de nuevo
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {step === "cart" && lines.length > 0 && (
                <footer className="border-t border-sand px-5 py-4">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="text-bark">Subtotal</span>
                    <span className="font-display text-2xl text-cocoa">{formatCOP(subtotal(lines))}</span>
                  </div>
                  {settings.isOpen ? (
                    <button type="button" onClick={() => setStep("details")} className="min-h-14 w-full cursor-pointer rounded-2xl bg-ketchup text-lg font-extrabold text-white transition-colors hover:bg-ketchup-deep">
                      Continuar
                    </button>
                  ) : (
                    <div role="status" className="flex gap-3 rounded-2xl border border-mustard bg-mustard/20 p-4">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ketchup-deep" aria-hidden />
                      <div>
                        <p className="font-bold text-ketchup-deep">Ahora estamos cerrados</p>
                        <p className="text-sm text-cocoa/85">Tu pedido queda guardado. Atendemos:</p>
                        {settings.hours.map((h) => (
                          <p key={h.days} className="text-sm text-cocoa/85">
                            {h.days}: {h.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </footer>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
