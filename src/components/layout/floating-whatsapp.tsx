"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useCart } from "@/features/cart/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { springSoft } from "@/lib/motion";

export function FloatingWhatsApp({ phone }: { phone: string }) {
  const hasOrder = useCart((s) => s.lines.length > 0);
  const raised = useHydrated() && hasOrder;
  return (
    <motion.a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileTap={{ scale: 0.92 }}
      transition={{ ...springSoft, delay: 1.4 }}
      // En móvil sube para no tapar la barra «Ver pedido».
      className={clsx(
        "fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-ink shadow-xl shadow-black/40 transition-[bottom,filter] duration-300 hover:brightness-110 md:bottom-6 md:right-6",
        raised ? "bottom-20" : "bottom-4",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
