"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { lineKey, refreshLines, type CartLine, type Catalog } from "@/domain/order";
import type { Product, Variant } from "@/domain/menu";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  /** Se incrementa en cada "agregar" para disparar la animación del botón del carrito. */
  bump: number;
  add: (product: Product, variant: Variant, qty: number, note?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** Pone el carrito guardado al día con la carta actual. */
  refresh: (catalog: Catalog) => void;
  open: () => void;
  close: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      bump: 0,
      add: (product, variant, qty, note) =>
        set((s) => {
          const cleanNote = note?.trim() || undefined;
          const key = lineKey(product.id, variant.id, cleanNote);
          const existing = s.lines.find((l) => l.key === key);
          const lines = existing
            ? s.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
            : [
                ...s.lines,
                {
                  key,
                  productId: product.id,
                  variantId: variant.id,
                  name: product.name,
                  variantLabel: variant.label,
                  unitPrice: variant.price,
                  qty,
                  note: cleanNote,
                },
              ];
          return { lines, bump: s.bump + 1 };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty } : l)),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
      refresh: (catalog) => set((s) => ({ lines: refreshLines(s.lines, catalog) })),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "burgercity-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);
