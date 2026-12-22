import { formatCOP } from "./money";

export interface CartLine {
  /** productId:variantId:nota — dos líneas iguales con distinta nota se guardan aparte. */
  key: string;
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  qty: number;
  note?: string;
}

/** Precios vigentes por presentación, para poner al día un carrito guardado. */
export type Catalog = Record<string, Pick<CartLine, "name" | "variantLabel" | "unitPrice">>;

/** Quita lo que ya no se vende y actualiza nombres y precios. */
export const refreshLines = (lines: CartLine[], catalog: Catalog): CartLine[] =>
  lines.flatMap((l) => (catalog[l.variantId] ? [{ ...l, ...catalog[l.variantId] }] : []));

export interface Customer {
  name: string;
  phone: string;
}

/** Cómo recibe el cliente su pedido. */
export type Fulfillment =
  | {
      type: "delivery";
      address: string;
      neighborhood: string;
      reference?: string;
      /** Enlace de Google Maps si el cliente compartió su ubicación. */
      locationUrl?: string;
    }
  | { type: "pickup" };

/** Al recoger, el cliente puede dejar el medio de pago para ese momento. */
export const DECIDE_AT_PICKUP = "Lo decido al recoger";

export interface Payment {
  method: string;
  /** Solo para efectivo: con cuánto paga el cliente. */
  cashAmount?: number;
}

export interface OrderDraft {
  code: string;
  createdAt: Date;
  lines: CartLine[];
  customer: Customer;
  fulfillment: Fulfillment;
  payment: Payment;
  comments?: string;
}

export const lineKey = (productId: string, variantId: string, note = "") =>
  `${productId}:${variantId}:${note.trim().toLowerCase()}`;

export const lineTotal = (l: CartLine) => l.unitPrice * l.qty;
export const subtotal = (lines: CartLine[]) => lines.reduce((acc, l) => acc + lineTotal(l), 0);
export const itemCount = (lines: CartLine[]) => lines.reduce((acc, l) => acc + l.qty, 0);

/** Código corto legible para que el local identifique el pedido: BC-4F7K2 */
export const generateOrderCode = (random: () => number = Math.random) => {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) code += alphabet[Math.floor(random() * alphabet.length)];
  return `BC-${code}`;
};

const dateFmt = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

/**
 * Construye el texto que se envía al WhatsApp del local.
 * Usa el formato de WhatsApp (*negrita*, _cursiva_) para que el pedido se lea de un vistazo.
 */
export function buildOrderMessage(order: OrderDraft, deliveryNote: string): string {
  const { customer, fulfillment, payment } = order;
  const isDelivery = fulfillment.type === "delivery";
  const total = subtotal(order.lines);
  const out: string[] = [];

  out.push(`*NUEVO PEDIDO ${isDelivery ? "A DOMICILIO" : "PARA RECOGER"}* 🍔`);
  out.push(`Pedido *${order.code}* · ${dateFmt.format(order.createdAt)}`);
  out.push("");
  out.push("*PRODUCTOS*");
  order.lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.qty} x *${l.name}* (${l.variantLabel}) — ${formatCOP(lineTotal(l))}`);
    if (l.note) out.push(`   _Nota: ${l.note}_`);
  });
  out.push("");
  out.push(`Subtotal: *${formatCOP(total)}*`);
  if (isDelivery) out.push(`Domicilio: _${deliveryNote}_`);
  out.push("");
  out.push(isDelivery ? "*DATOS DE ENTREGA*" : "*RECOGE EN EL LOCAL*");
  out.push(`Nombre: ${customer.name}`);
  out.push(`Teléfono: ${customer.phone}`);
  if (fulfillment.type === "delivery") {
    out.push(`Dirección: ${fulfillment.address}`);
    out.push(`Barrio: ${fulfillment.neighborhood}`);
    if (fulfillment.reference) out.push(`Referencia: ${fulfillment.reference}`);
    if (fulfillment.locationUrl) out.push(`Ubicación: ${fulfillment.locationUrl}`);
  }
  out.push("");
  out.push("*PAGO*");
  out.push(`Método: ${payment.method}`);
  if (payment.cashAmount) {
    out.push(`Paga con: ${formatCOP(payment.cashAmount)}`);
    const change = payment.cashAmount - total;
    if (change > 0) out.push(`Cambio aprox.: ${formatCOP(change)}${isDelivery ? " (sin domicilio)" : ""}`);
  }
  if (order.comments) {
    out.push("");
    out.push(`*Comentarios:* ${order.comments}`);
  }
  return out.join("\n");
}

/** Enlace wa.me que abre el chat del local con el mensaje ya escrito. */
export const buildWhatsAppUrl = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
