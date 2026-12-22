/**
 * Identidad del negocio y valores iniciales de los datos de contacto.
 * Con Supabase, WhatsApp, dirección, horario, medios de pago, domicilio y recogida
 * salen de la tabla `settings` y se editan desde /admin.
 */
export const siteConfig = {
  name: "Burger City",
  city: "Girardot",
  tagline: "Hamburguesas artesanales cargadas de sabor",
  description:
    "Burger City Girardot: hamburguesas, hot dogs, alitas, patacones y salchipapas. Pide a domicilio o recoge en el local, por WhatsApp.",
  /** Número del local en formato internacional, solo dígitos (wa.me lo exige así). */
  whatsapp: "573143886602",
  address: "Carrera 10 #24 Esquina, Girardot",
  // TODO(confirmar con el local): horario real.
  hours: [{ days: "Lunes a domingo", time: "12:00 m. – 10:00 p. m." }],
  paymentMethods: ["Efectivo", "Nequi"] as const,
  deliveryNote: "El valor del domicilio se confirma por WhatsApp según tu barrio.",
  pickupNote: "Te avisamos por WhatsApp cuando esté listo.",
  /** Texto corto que va en el mensaje de WhatsApp. */
  deliveryMessageNote: "por confirmar según el barrio",
  social: {
    facebook: "https://www.facebook.com/BurgerCityColombia/",
  },
} as const;

export const mapsUrl = (address: string) => `https://www.google.com/maps/search/?api=1&query=${mapsQuery(address)}`;

/** Mapa incrustado de Google; no necesita clave. */
export const mapsEmbedUrl = (address: string) => `https://www.google.com/maps?q=${mapsQuery(address)}&z=17&output=embed`;

/** Con el departamento y el país, Maps encuentra el local y no otro municipio. */
function mapsQuery(address: string) {
  return encodeURIComponent(`${siteConfig.name}, ${address}, Cundinamarca, Colombia`);
}
