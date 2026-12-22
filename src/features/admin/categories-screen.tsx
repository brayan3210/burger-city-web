"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import clsx from "clsx";
import { CategoryIcon } from "@/components/ui/category-icon";
import { categoryIcons } from "@/application/admin-schemas";
import type { AdminCategory } from "@/domain/admin";
import type { CategoryIcon as IconKey } from "@/domain/menu";
import { deleteCategoryAction, reorderAction, saveCategoryAction } from "./actions";
import { Sortable } from "./sortable";
import { DeleteButton, ErrorText, Field, iconButton, PrimaryButton, Sheet, Switch } from "./ui";
import { useSave } from "./use-save";

const iconNames: Record<IconKey, string> = {
  burger: "Hamburguesa",
  hotdog: "Perro",
  wings: "Alitas",
  patacon: "Patacón",
  corn: "Maíz",
  grill: "Plancha",
  fries: "Papas",
  starter: "Entrada",
  juice: "Jugo",
  drink: "Bebida",
  combo: "Combo",
};

export function CategoriesScreen({ categories }: { categories: AdminCategory[] }) {
  const [editing, setEditing] = useState<AdminCategory | "new" | null>(null);
  const { error, save } = useSave();
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="font-display text-3xl uppercase">Categorías</h1>
        <PrimaryButton onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" aria-hidden /> Nueva
        </PrimaryButton>
      </div>
      <ErrorText>{error}</ErrorText>
      <Sortable
        items={categories}
        onSort={(ids) => save(() => reorderAction("categories", ids))}
        render={(c) => (
          <div className={clsx("flex h-full items-center gap-4 p-3", !c.visible && "opacity-60")}>
            <CategoryIcon icon={c.icon} className="h-7 w-7 shrink-0 text-gold" />
            <div className="min-w-0 flex-1">
              <p className="font-bold">
                {c.name} {c.tagline?.toLowerCase()}
              </p>
              <p className="text-sm text-smoke">
                {c.productCount} {c.productCount === 1 ? "producto" : "productos"}
                {!c.visible && " · Oculta en la web"}
              </p>
            </div>
            <button type="button" onClick={() => setEditing(c)} aria-label={`Editar ${c.name} ${c.tagline ?? ""}`} className={iconButton}>
              <Pencil className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      />
      {editing && <CategoryEditor category={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </>
  );
}

function CategoryEditor({ category, onClose }: { category: AdminCategory | null; onClose: () => void }) {
  const { pending, error, save } = useSave();
  const [form, setForm] = useState({
    name: category?.name ?? "",
    tagline: category?.tagline ?? "",
    icon: category?.icon ?? ("burger" as IconKey),
    visible: category?.visible ?? true,
  });
  return (
    <Sheet
      title={category ? "Editar categoría" : "Nueva categoría"}
      onClose={onClose}
      footer={
        <>
          <ErrorText>{error}</ErrorText>
          <div className="flex gap-3">
            {category && <DeleteButton pending={pending} onDelete={() => save(() => deleteCategoryAction(category.id), onClose)} />}
            <PrimaryButton pending={pending} onClick={() => save(() => saveCategoryAction({ id: category?.id, ...form }), onClose)} className="flex-1">
              Guardar
            </PrimaryButton>
          </div>
        </>
      }
    >
      <Field label="Nombre" value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Field label="Apellido (opcional)" hint="Va en letra cursiva: «Burgers Premium»." value={form.tagline} maxLength={30} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Ícono</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {categoryIcons.map((k) => (
            <label key={k} className={clsx("flex cursor-pointer flex-col items-center gap-1 rounded-xl border py-3 text-sm has-focus-visible:outline-2 has-focus-visible:outline-gold", form.icon === k ? "border-gold bg-gold/10 text-gold" : "border-line text-cream/80")}>
              <input type="radio" name="icon" checked={form.icon === k} onChange={() => setForm({ ...form, icon: k })} className="sr-only" />
              <CategoryIcon icon={k} className="h-6 w-6" />
              {iconNames[k]}
            </label>
          ))}
        </div>
      </fieldset>
      <Switch checked={form.visible} onChange={(visible) => setForm({ ...form, visible })} label="Visible en la web" />
    </Sheet>
  );
}
