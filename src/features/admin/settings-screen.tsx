"use client";

import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import clsx from "clsx";
import type { AdminSettings } from "@/domain/admin";
import { formatPhone } from "@/domain/settings";
import { saveSettingsAction } from "./actions";
import { ImageField } from "./image-field";
import { ErrorText, Field, iconButton, inputClass, PrimaryButton, Switch } from "./ui";
import { useSave } from "./use-save";

const addButton = "mt-1 flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-gold";

export function SettingsScreen({ settings }: { settings: AdminSettings }) {
  const { pending, error, save } = useSave();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    isOpen: settings.isOpen,
    whatsapp: formatPhone(settings.whatsapp),
    address: settings.address,
    deliveryNote: settings.deliveryNote,
    hours: settings.hours,
    paymentMethods: settings.paymentMethods,
    acceptsPickup: settings.acceptsPickup,
    pickupNote: settings.pickupNote,
    nequiNumber: settings.nequi ? formatPhone(settings.nequi.number) : "",
    nequiName: settings.nequi?.name ?? "",
    heroImagePath: settings.heroImagePath,
  });
  const set = (patch: Partial<typeof form>) => {
    setSaved(false);
    setForm((f) => ({ ...f, ...patch }));
  };
  const replace = <T,>(list: T[], i: number, value: T) => list.map((x, n) => (n === i ? value : x));
  const without = <T,>(list: T[], i: number) => list.filter((_, n) => n !== i);
  const submit = () => {
    const { nequiNumber, nequiName, ...rest } = form;
    const hasNequi = nequiNumber.trim() || nequiName.trim();
    save(() => saveSettingsAction({ ...rest, nequi: hasNequi ? { number: nequiNumber, name: nequiName } : undefined }), () => setSaved(true));
  };
  // El interruptor se guarda al instante, con los demás datos como están en la base.
  const toggleOpen = (isOpen: boolean) => {
    const before = form.isOpen;
    set({ isOpen });
    save(async () => {
      const res = await saveSettingsAction({ ...settings, isOpen });
      if (!res.ok) set({ isOpen: before });
      return res;
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <h1 className="font-display text-3xl uppercase">Ajustes</h1>

      <section className={clsx("rounded-2xl border p-5", form.isOpen ? "border-line bg-char" : "border-ketchup bg-ketchup/15")}>
        <Switch checked={form.isOpen} disabled={pending} onChange={toggleOpen} label={<span className="text-lg">{form.isOpen ? "Abierto: recibiendo pedidos" : "Cerrado: no se reciben pedidos"}</span>} />
        <p className="mt-1 text-sm text-smoke">Cuando está cerrado, la gente puede ver la carta y el horario, pero no enviar pedidos.</p>
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="WhatsApp que recibe los pedidos" inputMode="tel" value={form.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} />
        <Field label="Dirección" value={form.address} maxLength={120} onChange={(e) => set({ address: e.target.value })} />
        <Field label="Nota del domicilio" className="sm:col-span-2" value={form.deliveryNote} maxLength={160} onChange={(e) => set({ deliveryNote: e.target.value })} />
      </div>

      <section className="space-y-3">
        <Switch checked={form.acceptsPickup} onChange={(acceptsPickup) => set({ acceptsPickup })} label="Permitir recoger en el local" />
        {form.acceptsPickup && (
          <Field label="Nota para quien recoge" value={form.pickupNote} maxLength={160} onChange={(e) => set({ pickupNote: e.target.value })} />
        )}
      </section>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Horario</legend>
        <ul className="space-y-2">
          {form.hours.map((h, i) => (
            <li key={i} className="flex items-center gap-2">
              <input aria-label={`Días del horario ${i + 1}`} placeholder="Lunes a viernes" value={h.days} maxLength={40} onChange={(e) => set({ hours: replace(form.hours, i, { ...h, days: e.target.value }) })} className={inputClass} />
              <input aria-label={`Horas del horario ${i + 1}`} placeholder="12:00 m. – 10:00 p. m." value={h.time} maxLength={40} onChange={(e) => set({ hours: replace(form.hours, i, { ...h, time: e.target.value }) })} className={inputClass} />
              <button type="button" disabled={form.hours.length === 1} onClick={() => set({ hours: without(form.hours, i) })} aria-label={`Quitar horario ${i + 1}`} className={iconButton}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => set({ hours: [...form.hours, { days: "", time: "" }] })} className={addButton}>
          <Plus className="h-4 w-4" aria-hidden /> Agregar horario
        </button>
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Medios de pago</legend>
        <ul className="grid gap-2 sm:grid-cols-2">
          {form.paymentMethods.map((m, i) => (
            <li key={i} className="flex items-center gap-1">
              <input aria-label={`Medio de pago ${i + 1}`} value={m} maxLength={30} onChange={(e) => set({ paymentMethods: replace(form.paymentMethods, i, e.target.value) })} className={inputClass} />
              <button type="button" disabled={form.paymentMethods.length === 1} onClick={() => set({ paymentMethods: without(form.paymentMethods, i) })} aria-label={`Quitar ${m || "medio de pago"}`} className={iconButton}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => set({ paymentMethods: [...form.paymentMethods, ""] })} className={addButton}>
          <Plus className="h-4 w-4" aria-hidden /> Agregar medio de pago
        </button>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold">Datos de Nequi</legend>
        <p className="mb-3 text-sm text-smoke">El cliente los ve al elegir Nequi. Si los dejas vacíos, no se muestran.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Número de Nequi" inputMode="tel" placeholder="300 000 0000" value={form.nequiNumber} maxLength={20} onChange={(e) => set({ nequiNumber: e.target.value })} />
          <Field label="A nombre de (opcional)" value={form.nequiName} maxLength={60} onChange={(e) => set({ nequiName: e.target.value })} />
        </div>
      </fieldset>

      <ImageField label="Foto principal de la portada" url={form.heroImagePath ? settings.heroImage : undefined} onChange={(heroImagePath) => set({ heroImagePath })} />
      <p className="-mt-5 text-sm text-smoke">Queda mejor una foto horizontal con la comida a la derecha. Si no hay, se usa la de siempre.</p>

      <div className="sticky bottom-0 -mx-4 space-y-3 border-t border-line bg-ink px-4 py-4">
        <ErrorText>{error}</ErrorText>
        <PrimaryButton pending={pending} onClick={submit} className="w-full">
          {saved ? (
            <>
              <Check className="h-4 w-4" aria-hidden /> Guardado
            </>
          ) : (
            "Guardar ajustes"
          )}
        </PrimaryButton>
      </div>
    </div>
  );
}
