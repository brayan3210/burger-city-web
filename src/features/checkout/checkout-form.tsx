"use client";

import { useState, type FormEvent } from "react";
import { LocateFixed, Loader2, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { buildOrderMessage, buildWhatsAppUrl, generateOrderCode, subtotal, type CartLine } from "@/domain/order";
import { formatCOP } from "@/domain/money";
import type { StoreSettings } from "@/domain/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

interface FormState {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  reference: string;
  method: string;
  cashAmount: string;
  comments: string;
  locationUrl: string;
}

const STORAGE_KEY = "burgercity-customer-v1";
const empty: FormState = {
  name: "",
  phone: "",
  address: "",
  neighborhood: "",
  reference: "",
  method: "",
  cashAmount: "",
  comments: "",
  locationUrl: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState, total: number): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Escribe tu nombre.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Escribe un celular de 10 dígitos.";
  if (f.address.trim().length < 5) e.address = "Escribe la dirección completa.";
  if (f.neighborhood.trim().length < 2) e.neighborhood = "¿En qué barrio?";
  if (f.method === "Efectivo" && f.cashAmount) {
    const cash = Number(f.cashAmount.replace(/\D/g, ""));
    if (cash < total) e.cashAmount = `Debe ser igual o mayor a ${formatCOP(total)}.`;
  }
  return e;
}

export function CheckoutForm({ lines, settings, onSent }: { lines: CartLine[]; settings: StoreSettings; onSent: () => void }) {
  // Recuerda los datos de entrega en este dispositivo para el próximo pedido.
  const [form, setForm] = useState<FormState>(() => {
    const methods = settings.paymentMethods;
    const initial = { ...empty, method: methods[0] };
    try {
      const saved: Partial<FormState> = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
      // El medio de pago guardado puede haber dejado de aceptarse.
      const method = saved.method && methods.includes(saved.method) ? saved.method : initial.method;
      return { ...initial, ...saved, method, comments: "", cashAmount: "", locationUrl: "" };
    } catch {
      return initial;
    }
  });
  const [errors, setErrors] = useState<Errors>({});
  const [locating, setLocating] = useState(false);
  const total = subtotal(lines);

  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const locate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setForm((f) => ({ ...f, locationUrl: `https://maps.google.com/?q=${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}` }));
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form, total);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const message = buildOrderMessage(
      {
        code: generateOrderCode(),
        createdAt: new Date(),
        lines,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          neighborhood: form.neighborhood.trim(),
          reference: form.reference.trim() || undefined,
          locationUrl: form.locationUrl || undefined,
        },
        payment: {
          method: form.method,
          cashAmount: form.method === "Efectivo" && form.cashAmount ? Number(form.cashAmount.replace(/\D/g, "")) : undefined,
        },
        comments: form.comments.trim() || undefined,
      },
      siteConfig.deliveryMessageNote,
    );
    try {
      const { name, phone, address, neighborhood, reference, method } = form;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, phone, address, neighborhood, reference, method }));
    } catch {}
    window.open(buildWhatsAppUrl(settings.whatsapp, message), "_blank", "noopener,noreferrer");
    onSent();
  };

  const field = (k: keyof FormState, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold text-cream">
        {label} {optional && <span className="font-normal text-smoke">(opcional)</span>}
      </label>
      <input
        id={`f-${k}`}
        value={form[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        className={clsx(
          "h-12 w-full rounded-xl border bg-ink px-4 text-cream placeholder:text-smoke/60 focus:outline-none",
          errors[k] ? "border-ketchup" : "border-line focus:border-gold",
        )}
        {...props}
      />
      {errors[k] && (
        <p id={`e-${k}`} className="mt-1 text-sm text-ketchup">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {field("name", "Nombre", { autoComplete: "name", placeholder: "¿A nombre de quién?" })}
      {field("phone", "Celular", { autoComplete: "tel", inputMode: "tel", placeholder: "300 000 0000" })}
      {field("address", "Dirección", { autoComplete: "street-address", placeholder: "Calle 20 #10-15, casa 3" })}
      {field("neighborhood", "Barrio", { placeholder: "Ej.: Centro, Granada, Kennedy" })}
      {field("reference", "Punto de referencia", { placeholder: "Portón negro, frente al parque" }, true)}

      <button
        type="button"
        onClick={locate}
        className={clsx(
          "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-sm font-semibold transition-colors",
          form.locationUrl ? "border-[#25D366] text-[#25D366]" : "border-line text-smoke hover:border-gold hover:text-gold",
        )}
      >
        {locating ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : form.locationUrl ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <LocateFixed className="h-4 w-4" aria-hidden />}
        {form.locationUrl ? "Ubicación agregada al pedido" : "Compartir mi ubicación (más rápido)"}
      </button>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-cream">Método de pago</legend>
        <div className="grid grid-cols-2 gap-2">
          {settings.paymentMethods.map((m) => (
            <label key={m} className={clsx("flex min-h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-colors", form.method === m ? "border-gold bg-gold/10 text-gold" : "border-line text-cream/80 hover:border-smoke")}>
              <input type="radio" name="method" value={m} checked={form.method === m} onChange={set("method")} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      {form.method === "Efectivo" && field("cashAmount", "¿Con cuánto pagas?", { inputMode: "numeric", placeholder: "Ej.: 50000" }, true)}

      <div>
        <label htmlFor="f-comments" className="mb-1.5 block text-sm font-semibold text-cream">
          Comentarios <span className="font-normal text-smoke">(opcional)</span>
        </label>
        <textarea id="f-comments" rows={2} value={form.comments} onChange={set("comments")} className="w-full resize-none rounded-xl border border-line bg-ink px-4 py-3 text-cream focus:border-gold focus:outline-none" />
      </div>

      <button type="submit" className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 text-lg font-extrabold text-ink shadow-lg shadow-[#25D366]/25 transition-transform hover:-translate-y-0.5">
        <WhatsAppIcon className="h-6 w-6" /> Enviar pedido · {formatCOP(total)}
      </button>
      <p className="text-center text-xs text-smoke">{settings.deliveryNote}</p>
    </form>
  );
}
