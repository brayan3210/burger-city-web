/**
 * Configuración del negocio. Es el único lugar donde viven datos de contacto.
 * En la fase 2 estos valores pasan a la tabla `settings` de Supabase y se editan desde /admin.
 */
export const siteConfig = {
  name: "Burger City",
  city: "Girardot",
  tagline: "Hamburguesas artesanales cargadas de sabor",
  description:
    "Burger City Girardot: hamburguesas, hot dogs, alitas, patacones y salchipapas. Pide a domicilio por WhatsApp en minutos.",
  /** Número del local en formato internacional, solo dígitos (wa.me lo exige así). */
  whatsapp: "573143886602",
  whatsappDisplay: "314 388 6602",
  address: "Carrera 10 #24 Esquina, Girardot",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Burger+City+Carrera+10+%2324+Girardot",
  // TODO(confirmar con el local): horario real y medios de pago aceptados.
  hours: [{ days: "Lunes a domingo", time: "12:00 m. – 10:00 p. m." }],
  paymentMethods: ["Efectivo", "Nequi", "Daviplata", "Transferencia"] as const,
  deliveryNote: "El valor del domicilio se confirma por WhatsApp según tu barrio.",
  /** Texto corto que va en el mensaje de WhatsApp. */
  deliveryMessageNote: "por confirmar según el barrio",
  social: {
    facebook: "https://www.facebook.com/BurgerCityColombia/",
  },
} as const;

export type PaymentMethod = (typeof siteConfig.paymentMethods)[number];
