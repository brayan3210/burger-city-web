import { z } from "zod";

/** Reglas de los formularios del panel. Se validan siempre en el servidor. */
const text = (max: number, message: string) => z.string().trim().min(1, message).max(max, `Máximo ${max} caracteres.`);
const price = z.number("Escribe el precio.").int("El precio va sin decimales.").min(0, "El precio no puede ser negativo.").max(5_000_000, "Revisa el precio: es demasiado alto.");
/** Nombre generado al subir, o un archivo de /public. */
const imagePath = z
  .string()
  .regex(/^([0-9a-f-]{36}\.(webp|jpeg|png)|\/(products|brand)\/[\w.-]+)$/, "Foto no válida.")
  .nullable();

export const idSchema = z.uuid();
export const idsSchema = z.array(idSchema).min(1).max(500);
export const priceSchema = price;

export const productSchema = z.object({
  id: idSchema.optional(),
  categoryId: z.uuid("Elige una categoría."),
  name: text(80, "Escribe el nombre."),
  description: z.string().trim().max(400, "Máximo 400 caracteres."),
  imagePath,
  badges: z.array(z.enum(["picante", "favorito", "nuevo"])),
  featured: z.boolean(),
  available: z.boolean(),
  variants: z
    .array(z.object({ id: idSchema.optional(), label: text(40, "Escribe el nombre de cada presentación."), price }))
    .min(1, "Agrega al menos una presentación.")
    .max(12, "Máximo 12 presentaciones."),
});
export type ProductInput = z.infer<typeof productSchema>;

export const categoryIcons = ["burger", "hotdog", "wings", "patacon", "corn", "grill", "fries", "starter", "juice", "drink", "combo"] as const;

export const categorySchema = z.object({
  id: idSchema.optional(),
  name: text(40, "Escribe el nombre."),
  tagline: z.string().trim().max(30, "Máximo 30 caracteres."),
  icon: z.enum(categoryIcons),
  visible: z.boolean(),
});
export type CategoryInput = z.infer<typeof categorySchema>;

export const settingsSchema = z.object({
  whatsapp: z
    .string()
    .transform((s) => s.replace(/\D/g, ""))
    .transform((s) => (s.length === 10 ? `57${s}` : s))
    .pipe(z.string().regex(/^573\d{9}$/, "Escribe un celular colombiano de 10 dígitos.")),
  address: text(120, "Escribe la dirección."),
  hours: z
    .array(z.object({ days: text(40, "Escribe los días."), time: text(40, "Escribe las horas.") }))
    .min(1, "Agrega al menos un horario.")
    .max(7),
  paymentMethods: z.array(text(30, "Hay un medio de pago vacío.")).min(1, "Agrega al menos un medio de pago.").max(10),
  deliveryNote: text(160, "Escribe la nota del domicilio."),
  acceptsPickup: z.boolean(),
  pickupNote: text(160, "Escribe la nota para quien recoge."),
  nequi: z
    .object({
      number: z
        .string()
        .transform((s) => s.replace(/\D/g, ""))
        .pipe(z.string().regex(/^3\d{9}$/, "El número de Nequi debe ser un celular de 10 dígitos.")),
      name: z.string().trim().max(60, "Máximo 60 caracteres.").optional(),
    })
    .optional(),
  isOpen: z.boolean(),
  heroImagePath: imagePath,
});
export type SettingsInput = z.infer<typeof settingsSchema>;
