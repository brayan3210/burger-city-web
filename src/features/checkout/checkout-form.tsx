"use client";

import { useState, type FormEvent } from "react";
import { Bike, CheckCircle2, Loader2, LocateFixed, Store } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { buildOrderMessage, buildWhatsAppUrl, DECIDE_AT_PICKUP, generateOrderCode, subtotal, type CartLine, type Fulfillment } from "@/domain/order";
import { formatCOP } from "@/domain/money";
import { isNequi, type StoreSettings } from "@/domain/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { NequiInfo } from "./nequi-info";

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

type FulfillmentType = Fulfillment["type"];

const fulfillmentOptions = [
  { type: "delivery", label: "A domicilio", icon: Bike },
  { type: "pickup", label: "Recoger en el local", icon: Store },
] as const;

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

function validate(f: FormState, total: number, isDelivery: boolean): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Escribe tu nombre.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Escribe un celular de 10 dígitos.";
  if (isDelivery && f.address.trim().length < 5) e.address = "Escribe la dirección completa.";
  if (isDelivery && f.neighborhood.trim().length < 2) e.neighborhood = "¿En qué barrio?";
  if (f.method === "Efectivo" && f.cashAmount) {
    const cash = Number(f.cashAmount.replace(/\D/g, ""));
    if (cash < total) e.cashAmount = `Debe ser igual o mayor a ${formatCOP(total)}.`;
  }
  return e;
}

const choiceClass = (selected: boolean, layout: string) =>
  clsx(
    "flex cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ketchup",
    layout,
    selected ? "border-ketchup bg-mustard/20 text-ketchup-deep" : "border-sand text-cocoa/80 hover:border-bark",
  );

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
  const [fulfillment, setFulfillment] = useState<FulfillmentType>("delivery");
  const [errors, setErrors] = useState<Errors>({});
  const [locating, setLocating] = useState(false);
  const total = subtotal(lines);
  const isDelivery = fulfillment === "delivery";
  const paymentOptions = isDelivery ? settings.paymentMethods : [DECIDE_AT_PICKUP, ...settings.paymentMethods];

  const chooseFulfillment = (type: FulfillmentType) => {
    setFulfillment(type);
    setErrors({});
    setForm((f) => ({ ...f, method: type === "pickup" ? DECIDE_AT_PICKUP : settings.paymentMethods[0] }));
  };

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
    const errs = validate(form, total, isDelivery);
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
        },
        fulfillment: isDelivery
          ? {
              type: "delivery",
              address: form.address.trim(),
              neighborhood: form.neighborhood.trim(),
              reference: form.reference.trim() || undefined,
              locationUrl: form.locationUrl || undefined,
            }
          : { type: "pickup" },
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
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold text-cocoa">
        {label} {optional && <span className="font-normal text-bark">(opcional)</span>}
      </label>
      <input
        id={`f-${k}`}
        value={form[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        className={clsx(
          "h-12 w-full rounded-xl border bg-white px-4 text-cocoa placeholder:text-bark/80 focus:outline-none",
          errors[k] ? "border-ketchup" : "border-sand focus:border-ketchup",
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
      {settings.acceptsPickup && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-cocoa">¿Cómo quieres recibirlo?</legend>
          <div className="grid grid-cols-2 gap-2">
            {fulfillmentOptions.map(({ type, label, icon: Icon }) => (
              <label key={type} className={choiceClass(fulfillment === type, "min-h-20 flex-col gap-1.5 px-2 text-center")}>
                <input type="radio" name="fulfillment" value={type} checked={fulfillment === type} onChange={() => chooseFulfillment(type)} className="sr-only" />
                <Icon className="h-6 w-6" aria-hidden />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {field("name", "Nombre", { autoComplete: "name", placeholder: "¿A nombre de quién?" })}
      {field("phone", "Celular", { autoComplete: "tel", inputMode: "tel", placeholder: "300 000 0000" })}
      {isDelivery ? (
        <>
          {field("address", "Dirección", { autoComplete: "street-address", placeholder: "Calle 20 #10-15, casa 3" })}
          {field("neighborhood", "Barrio", { placeholder: "Ej.: Centro, Granada, Kennedy" })}
          {field("reference", "Punto de referencia", { placeholder: "Portón negro, frente al parque" }, true)}
          <button
            type="button"
            onClick={locate}
            className={clsx(
              "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-sm font-semibold transition-colors",
              form.locationUrl ? "border-leaf text-leaf" : "border-sand text-bark hover:border-ketchup hover:text-ketchup-deep",
            )}
          >
            {locating ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : form.locationUrl ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <LocateFixed className="h-4 w-4" aria-hidden />}
            {form.locationUrl ? "Ubicación agregada al pedido" : "Compartir mi ubicación (más rápido)"}
          </button>
        </>
      ) : (
        <p className="flex items-start gap-3 rounded-2xl bg-white p-4">
          <Store className="mt-0.5 h-5 w-5 shrink-0 text-ketchup" aria-hidden />
          <span>
            Recoges en <strong>{settings.address}</strong>
          </span>
        </p>
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-cocoa">Método de pago</legend>
        <div className="grid grid-cols-2 gap-2">
          {paymentOptions.map((m) => (
            <label key={m} className={choiceClass(form.method === m, clsx("min-h-11 px-2 text-center", m === DECIDE_AT_PICKUP && "col-span-2"))}>
              <input type="radio" name="method" value={m} checked={form.method === m} onChange={set("method")} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      {settings.nequi && isNequi(form.method) && <NequiInfo account={settings.nequi} />}
      {form.method === "Efectivo" && field("cashAmount", "¿Con cuánto pagas?", { inputMode: "numeric", placeholder: "Ej.: 50000" }, true)}

      <div>
        <label htmlFor="f-comments" className="mb-1.5 block text-sm font-semibold text-cocoa">
          Comentarios <span className="font-normal text-bark">(opcional)</span>
        </label>
        <textarea id="f-comments" rows={2} value={form.comments} onChange={set("comments")} className="w-full resize-none rounded-xl border border-sand bg-white px-4 py-3 text-cocoa focus:border-ketchup focus:outline-none" />
      </div>

      <button type="submit" className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-whatsapp px-6 text-lg font-extrabold text-ink shadow-lg shadow-whatsapp/25 transition-transform hover:-translate-y-0.5">
        <WhatsAppIcon className="h-6 w-6" /> Enviar pedido · {formatCOP(total)}
      </button>
      <p className="text-center text-xs text-bark">{isDelivery ? settings.deliveryNote : settings.pickupNote}</p>
    </form>
  );
}
