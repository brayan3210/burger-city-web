"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, X } from "lucide-react";
import clsx from "clsx";
import { formatCOP } from "@/domain/money";
import { useCart } from "@/features/cart/cart-store";
import type { Product } from "@/domain/menu";
import { useProductSheet } from "./product-sheet-store";

/** Hoja (móvil) / modal (escritorio) para elegir presentación, cantidad y nota. */
export function ProductSheet() {
  const product = useProductSheet((s) => s.product);
  const hide = useProductSheet((s) => s.hide);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [product, hide]);

  return (
    <AnimatePresence>
      {product && <SheetContent key={product.id} product={product} onClose={hide} />}
    </AnimatePresence>
  );
}

/** Se monta de nuevo por cada producto (key), así el estado arranca limpio sin efectos. */
function SheetContent({ product, onClose: hide }: { product: Product; onClose: () => void }) {
  const add = useCart((s) => s.add);
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  const confirm = () => {
    add(product, variant, qty, note);
    hide();
  };

  return (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Cerrar" onClick={hide} className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            data-lenis-prevent
            className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-line bg-char sm:max-w-lg sm:rounded-3xl"
          >
            <div className={clsx("wood relative overflow-hidden", product.image ? "h-48" : "h-16")}>
              {product.image && <Image src={product.image} alt="" fill sizes="512px" className="object-contain p-4" />}
              <button
                type="button"
                onClick={hide}
                aria-label="Cerrar"
                className="absolute right-3 top-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-ink/80 text-cream hover:text-gold"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div>
                <h2 id="sheet-title" className="font-display text-2xl uppercase text-cream">
                  {product.name}
                </h2>
                <p className="mt-2 leading-relaxed text-smoke">{product.description}</p>
              </div>

              {product.variants.length > 1 && (
                <fieldset>
                  <legend className="mb-3 text-sm font-bold uppercase tracking-widest text-gold">Elige tu opción</legend>
                  <div className="grid gap-2">
                    {product.variants.map((v) => (
                      <label
                        key={v.id}
                        className={clsx(
                          "flex min-h-12 cursor-pointer items-center justify-between rounded-2xl border px-4 transition-colors",
                          v.id === variant.id ? "border-gold bg-gold/10" : "border-line hover:border-smoke",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <input type="radio" name="variant" value={v.id} checked={v.id === variant.id} onChange={() => setVariantId(v.id)} className="h-4 w-4 accent-[#e9b949]" />
                          <span className="font-semibold">{v.label}</span>
                        </span>
                        <span className="font-bold text-gold">{formatCOP(v.price)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div>
                <label htmlFor="note" className="mb-2 block text-sm font-bold uppercase tracking-widest text-gold">
                  Nota para la cocina <span className="font-normal normal-case tracking-normal text-smoke">(opcional)</span>
                </label>
                <textarea
                  id="note"
                  rows={2}
                  maxLength={140}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ej.: sin cebolla, salsas aparte"
                  className="w-full resize-none rounded-2xl border border-line bg-ink px-4 py-3 text-cream placeholder:text-smoke/60 focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-line" role="group" aria-label="Cantidad">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Quitar uno" className="grid h-12 w-12 cursor-pointer place-items-center hover:text-gold">
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <span className="w-8 text-center text-lg font-bold" aria-live="polite">
                    {qty}
                  </span>
                  <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Agregar uno" className="grid h-12 w-12 cursor-pointer place-items-center hover:text-gold">
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={confirm}
                  className="flex min-h-12 flex-1 cursor-pointer items-center justify-between rounded-full bg-ketchup px-6 font-bold text-white transition-colors hover:bg-ketchup-deep"
                >
                  <span>Agregar</span>
                  <span>{formatCOP(variant.price * qty)}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
  );
}
