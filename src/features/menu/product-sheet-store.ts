"use client";

import { create } from "zustand";
import type { Product } from "@/domain/menu";

interface SheetState {
  product: Product | null;
  show: (p: Product) => void;
  hide: () => void;
}

export const useProductSheet = create<SheetState>((set) => ({
  product: null,
  show: (product) => set({ product }),
  hide: () => set({ product: null }),
}));
