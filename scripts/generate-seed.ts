/**
 * Genera supabase/seed.sql a partir de la carta en código (infrastructure/menu/seed.ts).
 * Uso: npm run seed:generate, y luego pegar el archivo en Supabase → SQL Editor.
 * Solo sirve para una base vacía: si ya hay categorías, no toca nada.
 */
import { writeFileSync } from "node:fs";
import { siteConfig } from "../src/config/site.ts";
import { categories, products } from "../src/infrastructure/menu/seed.ts";

const slugById = new Map(categories.map((c) => [c.id, c.slug]));
const lines = (rows: unknown[]) => "[\n" + rows.map((r) => JSON.stringify(r)).join(",\n") + "\n]";

const cats = categories.map((c) => [c.slug, c.name, c.tagline ?? null, c.icon, c.order]);
const prods = products.map((p) => [
  p.id,
  slugById.get(p.categoryId),
  p.name,
  p.description,
  p.image ?? null,
  p.badges ?? [],
  p.featured ?? false,
  p.order,
  p.variants.map((v) => [v.label, v.price]),
]);
const settings = {
  whatsapp: siteConfig.whatsapp,
  address: siteConfig.address,
  hours: siteConfig.hours,
  payment_methods: siteConfig.paymentMethods,
  delivery_note: siteConfig.deliveryNote,
};

const sql = `-- Generado con «npm run seed:generate». No editar a mano.
do $seed$
begin
if exists (select 1 from public.categories) then
  raise notice 'La base ya tiene carta: no se cambia nada.';
  return;
end if;

insert into public.categories (slug, name, tagline, icon, sort_order)
select e->>0, e->>1, e->>2, e->>3, (e->>4)::int from jsonb_array_elements($j$${lines(cats)}$j$::jsonb) e;

create temp table carta on commit drop as
select e from jsonb_array_elements($j$${lines(prods)}$j$::jsonb) e;

insert into public.products (slug, category_id, name, description, image_path, badges, is_featured, sort_order)
select e->>0, c.id, e->>2, e->>3, e->>4, array(select jsonb_array_elements_text(e->5)), (e->>6)::boolean, (e->>7)::int
from carta join public.categories c on c.slug = e->>1;

insert into public.product_variants (product_id, label, price, sort_order)
select p.id, v.value->>0, (v.value->>1)::int, v.ordinality::int - 1
from carta join public.products p on p.slug = e->>0, jsonb_array_elements(e->8) with ordinality v;

insert into public.settings (whatsapp, address, hours, payment_methods, delivery_note)
select s->>'whatsapp', s->>'address', s->'hours', array(select jsonb_array_elements_text(s->'payment_methods')), s->>'delivery_note'
from (select $j$${JSON.stringify(settings)}$j$::jsonb s) x;
end $seed$;
`;
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);

const variants = products.flatMap((p) => p.variants);
console.log(
  `${categories.length} categorías, ${products.length} productos, ${variants.length} presentaciones, suma ${variants.reduce((n, v) => n + v.price, 0)}`,
);
