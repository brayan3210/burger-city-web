"use client";

import { useId, useState } from "react";
import { Plus, X } from "lucide-react";
import clsx from "clsx";
import type { AdminProduct } from "@/domain/admin";
import type { ProductBadge } from "@/domain/menu";
import { formatCOP } from "@/domain/money";
import { deleteProductAction, saveProductAction } from "./actions";
import { ImageField } from "./image-field";
import { DeleteButton, ErrorText, Field, iconButton, inputClass, PrimaryButton, Sheet, Switch } from "./ui";
import { useSave } from "./use-save";

const badges: { id: ProductBadge; label: string }[] = [
  { id: "favorito", label: "Favorito" },
  { id: "picante", label: "Picante" },
  { id: "nuevo", label: "Nuevo" },
];

interface DraftVariant {
  key: string;
  id?: string;
  label: string;
  price: number | null;
}

const newVariant = (label = ""): DraftVariant => ({ key: Math.random().toString(36), label, price: null });

export function ProductEditor({ product, categories, onClose }: { product: AdminProduct | null; categories: { id: string; label: string }[]; onClose: () => void }) {
  const id = useId();
  const { pending, error, save } = useSave();
  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    categoryId: product?.categoryId ?? "",
    imagePath: product?.imagePath ?? null,
    badges: product?.badges ?? [],
    featured: product?.featured ?? false,
    available: product?.available ?? true,
  });
  const [variants, setVariants] = useState<DraftVariant[]>(() => product?.variants.map((v) => ({ ...v, key: v.id })) ?? [newVariant("Porción")]);

  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const setVariant = (key: string, patch: Partial<DraftVariant>) => setVariants((vs) => vs.map((v) => (v.key === key ? { ...v, ...patch } : v)));

  const submit = () =>
    save(() => saveProductAction({ id: product?.id, ...form, variants: variants.map(({ id, label, price }) => ({ id, label, price })) }), onClose);

  return (
    <Sheet
      title={product ? "Editar producto" : "Nuevo producto"}
      onClose={onClose}
      footer={
        <>
          <ErrorText>{error}</ErrorText>
          <div className="flex gap-3">
            {product && <DeleteButton pending={pending} onDelete={() => save(() => deleteProductAction(product.id), onClose)} />}
            <PrimaryButton pending={pending} onClick={submit} className="flex-1">
              Guardar
            </PrimaryButton>
          </div>
        </>
      }
    >
      <ImageField label="Foto" url={form.imagePath ? product?.image : undefined} onChange={(imagePath) => set({ imagePath })} />
      <Field label="Nombre" value={form.name} maxLength={80} onChange={(e) => set({ name: e.target.value })} />
      <div>
        <label htmlFor={`${id}-d`} className="mb-1.5 block text-sm font-semibold">
          Descripción
        </label>
        <textarea id={`${id}-d`} rows={3} maxLength={400} value={form.description} onChange={(e) => set({ description: e.target.value })} className={clsx(inputClass, "h-auto resize-none py-3")} />
      </div>
      <div>
        <label htmlFor={`${id}-c`} className="mb-1.5 block text-sm font-semibold">
          Categoría
        </label>
        <select id={`${id}-c`} value={form.categoryId} onChange={(e) => set({ categoryId: e.target.value })} className={inputClass}>
          <option value="" disabled>
            Elige una
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Presentaciones y precios</legend>
        <ul className="space-y-2">
          {variants.map((v, i) => (
            <li key={v.key} className="flex items-center gap-2">
              <input aria-label={`Presentación ${i + 1}`} placeholder="Sencilla, x5, Vaso…" maxLength={40} value={v.label} onChange={(e) => setVariant(v.key, { label: e.target.value })} className={inputClass} />
              <input
                aria-label={`Precio de la presentación ${i + 1}`}
                inputMode="numeric"
                placeholder="$ 0"
                value={v.price === null ? "" : formatCOP(v.price)}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 7);
                  setVariant(v.key, { price: digits ? Number(digits) : null });
                }}
                className={clsx(inputClass, "max-w-32 text-right tabular-nums")}
              />
              <button type="button" disabled={variants.length === 1} onClick={() => setVariants((vs) => vs.filter((x) => x.key !== v.key))} aria-label={`Quitar presentación ${i + 1}`} className={iconButton}>
                <X className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setVariants((vs) => [...vs, newVariant()])} className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-gold">
          <Plus className="h-4 w-4" aria-hidden /> Agregar presentación
        </button>
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Etiquetas</legend>
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => {
            const on = form.badges.includes(b.id);
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={on}
                onClick={() => set({ badges: on ? form.badges.filter((x) => x !== b.id) : [...form.badges, b.id] })}
                className={clsx("min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold", on ? "border-gold bg-gold/10 text-gold" : "border-line text-cream/80")}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <Switch checked={form.featured} onChange={(featured) => set({ featured })} label="Mostrar en «Los que más piden»" />
        <Switch checked={form.available} onChange={(available) => set({ available })} label="Disponible hoy" />
      </div>
    </Sheet>
  );
}
