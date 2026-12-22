"use client";

import Image from "next/image";
import { useOptimistic, useState } from "react";
import { Pencil, Plus, Search } from "lucide-react";
import clsx from "clsx";
import { CategoryIcon } from "@/components/ui/category-icon";
import type { AdminCatalog, AdminCategory, AdminProduct } from "@/domain/admin";
import type { Variant } from "@/domain/menu";
import { formatCOP } from "@/domain/money";
import { slugify } from "@/domain/slug";
import { reorderAction, setAvailabilityAction, setPriceAction } from "./actions";
import { ProductEditor } from "./product-editor";
import { Sortable } from "./sortable";
import { ErrorText, iconButton, inputClass, PrimaryButton, Switch } from "./ui";
import { useSave } from "./use-save";

const title = (c: AdminCategory) => [c.name, c.tagline?.toLowerCase()].filter(Boolean).join(" ");

export function ProductsScreen({ catalog }: { catalog: AdminCatalog }) {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminProduct | "new" | null>(null);
  const { error, save } = useSave();
  const q = slugify(query);

  const row = (p: AdminProduct) => (
    <ProductRow product={p} icon={catalog.categories.find((c) => c.id === p.categoryId)?.icon ?? "burger"} onEdit={() => setEditing(p)} />
  );

  const sections = catalog.categories
    .map((c) => ({
      category: c,
      products: catalog.products.filter((p) => p.categoryId === c.id && (!q || slugify(`${p.name} ${title(c)}`).includes(q))),
    }))
    .filter((s) => s.products.length > 0);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="w-full font-display text-3xl uppercase sm:w-auto sm:flex-1">Productos</h1>
        <div className="relative min-w-0 flex-1 sm:max-w-72">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-smoke" aria-hidden />
          <input type="search" aria-label="Buscar producto" placeholder="Buscar" value={query} onChange={(e) => setQuery(e.target.value)} className={clsx(inputClass, "pl-11")} />
        </div>
        <PrimaryButton onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" aria-hidden /> Nuevo
        </PrimaryButton>
      </div>
      <ErrorText>{error}</ErrorText>

      {sections.length === 0 && <p className="py-16 text-center text-smoke">{q ? `Ningún producto coincide con «${query}».` : "Aún no hay productos. Crea el primero."}</p>}

      {sections.map(({ category: c, products }) => (
        <section key={c.id} aria-labelledby={`cat-${c.id}`} className="mb-10">
          <h2 id={`cat-${c.id}`} className="mb-3 flex items-baseline gap-3 text-lg font-bold text-gold">
            {title(c)}
            {!c.visible && <span className="text-sm font-semibold text-smoke">Oculta en la web</span>}
          </h2>
          {q ? (
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p.id} className="rounded-2xl border border-line bg-char">
                  {row(p)}
                </li>
              ))}
            </ul>
          ) : (
            <Sortable items={products} onSort={(ids) => save(() => reorderAction("products", ids))} render={row} />
          )}
        </section>
      ))}

      {editing && (
        <ProductEditor
          key={editing === "new" ? "new" : editing.id}
          product={editing === "new" ? null : editing}
          categories={catalog.categories.map((c) => ({ id: c.id, label: title(c) }))}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}

function ProductRow({ product: p, icon, onEdit }: { product: AdminProduct; icon: AdminCategory["icon"]; onEdit: () => void }) {
  const { error, save } = useSave();
  const [available, setAvailable] = useOptimistic(p.available);

  return (
    <div className="p-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className={clsx("relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-ink", !available && "opacity-40")}>
          {p.image ? <Image src={p.image} alt="" fill sizes="56px" className="object-cover" /> : <CategoryIcon icon={icon} className="h-6 w-6 text-gold" />}
        </div>
        <p className={clsx("min-w-0 flex-1 font-bold", !available && "text-smoke")}>{p.name}</p>
        <Switch
          checked={available}
          label={<span className={clsx("w-20 text-left max-sm:sr-only", !available && "text-smoke")}>{available ? "Disponible" : "Agotado"}</span>}
          onChange={(v) =>
            save(() => {
              setAvailable(v);
              return setAvailabilityAction(p.id, v);
            })
          }
        />
        <button type="button" onClick={onEdit} aria-label={`Editar ${p.name}`} className={iconButton}>
          <Pencil className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {p.variants.map((v) => (
          <PriceInput key={`${v.id}-${v.price}`} product={p.name} variant={v} save={save} />
        ))}
      </div>
      {error && (
        <div className="mt-2">
          <ErrorText>{error}</ErrorText>
        </div>
      )}
    </div>
  );
}

/** Precio editable en la fila: se guarda con Enter o al salir del campo. Escape lo deja como estaba. */
function PriceInput({ product, variant, save }: { product: string; variant: Variant; save: ReturnType<typeof useSave>["save"] }) {
  const saved = String(variant.price);
  const [value, setValue] = useState(saved);
  const commit = () => {
    if (value === saved) return;
    if (!value) return setValue(saved);
    save(async () => {
      const res = await setPriceAction(variant.id, Number(value));
      if (!res.ok) setValue(saved);
      return res;
    });
  };
  return (
    <label className={clsx("flex min-h-11 items-center justify-between gap-2 rounded-xl max-sm:w-full border bg-ink pl-3 text-sm focus-within:border-gold", value === saved ? "border-line" : "border-gold")}>
      <span className="text-smoke">{variant.label}</span>
      <input
        inputMode="numeric"
        aria-label={`Precio de ${product}, ${variant.label}`}
        value={value ? formatCOP(Number(value)) : ""}
        onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 7))}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
          if (e.key === "Escape") setValue(saved);
        }}
        className="h-11 w-24 bg-transparent pr-3 text-right font-bold tabular-nums text-cream focus:outline-none"
      />
    </label>
  );
}
