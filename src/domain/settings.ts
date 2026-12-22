/** Datos del local que se editan desde el panel. Sin dependencias de React, Next ni Supabase. */
export interface OpeningHours {
  days: string;
  time: string;
}

/** Cuenta donde el cliente paga por Nequi. */
export interface NequiAccount {
  /** Celular de 10 dígitos. */
  number: string;
  name?: string;
}

export interface StoreSettings {
  /** Formato internacional, solo dígitos (wa.me lo exige así). */
  whatsapp: string;
  address: string;
  hours: OpeningHours[];
  paymentMethods: string[];
  deliveryNote: string;
  /** Si es false, solo hay domicilios. */
  acceptsPickup: boolean;
  pickupNote: string;
  nequi?: NequiAccount;
  /** false = «cerrado ahora»: se ve la carta, pero no se pueden enviar pedidos. */
  isOpen: boolean;
  heroImage?: string;
}

/** El nombre del medio de pago lo escribe el local en el panel: «Nequi», «NEQUI»… */
export const isNequi = (method: string) => method.trim().toLowerCase().includes("nequi");

/** "573143886602" → "314 388 6602" */
export const formatPhone = (whatsapp: string) =>
  whatsapp.replace(/^57(?=\d{10}$)/, "").replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
