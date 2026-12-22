/** Datos del local que se editan desde el panel. Sin dependencias de React, Next ni Supabase. */
export interface OpeningHours {
  days: string;
  time: string;
}

export interface StoreSettings {
  /** Formato internacional, solo dígitos (wa.me lo exige así). */
  whatsapp: string;
  address: string;
  hours: OpeningHours[];
  paymentMethods: string[];
  deliveryNote: string;
  /** false = «cerrado ahora»: se ve la carta, pero no se pueden enviar pedidos. */
  isOpen: boolean;
  heroImage?: string;
}

/** "573143886602" → "314 388 6602" */
export const formatPhone = (whatsapp: string) =>
  whatsapp.replace(/^57(?=\d{10}$)/, "").replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
