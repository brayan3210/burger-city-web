-- Fase 2 · Carta editable, ajustes del local y administradores.
-- Se ejecuta una sola vez en Supabase → SQL Editor.

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  icon text not null,
  sort_order int not null default 0,
  is_visible boolean not null default true
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  slug text unique not null,
  name text not null,
  description text not null default '',
  image_path text,
  badges text[] not null default '{}',
  is_featured boolean not null default false,
  is_available boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);
create index products_category_idx on public.products (category_id, sort_order);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  label text not null,
  price int not null check (price >= 0),
  sort_order int not null default 0
);
create index product_variants_product_idx on public.product_variants (product_id, sort_order);

create table public.settings (
  id int primary key default 1 check (id = 1),
  whatsapp text not null,
  address text not null,
  hours jsonb not null,
  payment_methods text[] not null,
  delivery_note text not null,
  is_open boolean not null default true,
  hero_image_path text
);

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- ── Seguridad por filas ────────────────────────────────────────────
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.settings enable row level security;
alter table public.admins enable row level security;

-- Cada usuario solo puede ver su propia fila: así se comprueba si es administrador.
create policy "ver mi fila" on public.admins for select to authenticated using (user_id = (select auth.uid()));

create policy "lectura publica" on public.categories for select to anon, authenticated using (true);
create policy "lectura publica" on public.products for select to anon, authenticated using (true);
create policy "lectura publica" on public.product_variants for select to anon, authenticated using (true);
create policy "lectura publica" on public.settings for select to anon, authenticated using (true);

create policy "escriben los admins" on public.categories for all to authenticated
  using ((select auth.uid()) in (select user_id from public.admins))
  with check ((select auth.uid()) in (select user_id from public.admins));
create policy "escriben los admins" on public.products for all to authenticated
  using ((select auth.uid()) in (select user_id from public.admins))
  with check ((select auth.uid()) in (select user_id from public.admins));
create policy "escriben los admins" on public.product_variants for all to authenticated
  using ((select auth.uid()) in (select user_id from public.admins))
  with check ((select auth.uid()) in (select user_id from public.admins));
create policy "escriben los admins" on public.settings for all to authenticated
  using ((select auth.uid()) in (select user_id from public.admins))
  with check ((select auth.uid()) in (select user_id from public.admins));

-- Permisos explícitos: no se depende de los que Supabase asigne por defecto.
revoke all on public.categories, public.products, public.product_variants, public.settings, public.admins from anon, authenticated;
grant select on public.categories, public.products, public.product_variants, public.settings to anon, authenticated;
grant insert, update, delete on public.categories, public.products, public.product_variants, public.settings to authenticated;
grant select on public.admins to authenticated;
grant all on public.categories, public.products, public.product_variants, public.settings, public.admins to service_role;

-- ── Operaciones atómicas (security invoker: respetan las políticas de arriba) ──

-- Crea o edita un producto junto con sus presentaciones. O se guarda todo, o nada.
create function public.save_product(p jsonb) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  pid uuid := (p ->> 'id')::uuid;
begin
  if jsonb_array_length(p -> 'variants') = 0 then
    raise exception 'El producto necesita al menos una presentación';
  end if;

  if pid is null then
    insert into public.products (category_id, slug, name, description, image_path, badges, is_featured, is_available, sort_order)
    values (
      (p ->> 'category_id')::uuid, p ->> 'slug', p ->> 'name', p ->> 'description', p ->> 'image_path',
      array(select jsonb_array_elements_text(p -> 'badges')),
      (p ->> 'is_featured')::boolean, (p ->> 'is_available')::boolean,
      (select coalesce(max(sort_order), -1) + 1 from public.products)
    )
    returning id into pid;
  else
    update public.products set
      category_id = (p ->> 'category_id')::uuid,
      name = p ->> 'name',
      description = p ->> 'description',
      image_path = p ->> 'image_path',
      badges = array(select jsonb_array_elements_text(p -> 'badges')),
      is_featured = (p ->> 'is_featured')::boolean,
      is_available = (p ->> 'is_available')::boolean,
      updated_at = now()
    where id = pid;
    if not found then
      raise exception 'Producto no encontrado o sin permiso';
    end if;
  end if;

  delete from public.product_variants v
  where v.product_id = pid
    and v.id not in (select (e ->> 'id')::uuid from jsonb_array_elements(p -> 'variants') e where e ->> 'id' is not null);

  update public.product_variants v
  set label = e.value ->> 'label', price = (e.value ->> 'price')::int, sort_order = e.ordinality::int - 1
  from jsonb_array_elements(p -> 'variants') with ordinality e
  where v.product_id = pid and v.id = (e.value ->> 'id')::uuid;

  insert into public.product_variants (product_id, label, price, sort_order)
  select pid, e.value ->> 'label', (e.value ->> 'price')::int, e.ordinality::int - 1
  from jsonb_array_elements(p -> 'variants') with ordinality e
  where e.value ->> 'id' is null;

  return pid;
end $$;

-- Reordenan solo los elementos recibidos, repartiéndose las posiciones que ya ocupaban.
create function public.reorder_products(ids uuid[]) returns void
language sql security invoker set search_path = '' as $$
  with slots as (
    select sort_order, row_number() over (order by sort_order, id) as n from public.products where id = any (ids)
  )
  update public.products p set sort_order = s.sort_order
  from unnest(ids) with ordinality as o (id, n) join slots s on s.n = o.n
  where p.id = o.id;
$$;

create function public.reorder_categories(ids uuid[]) returns void
language sql security invoker set search_path = '' as $$
  update public.categories c set sort_order = o.n::int
  from unnest(ids) with ordinality as o (id, n) where c.id = o.id;
$$;

revoke execute on function public.save_product(jsonb), public.reorder_products(uuid[]), public.reorder_categories(uuid[]) from public, anon;
grant execute on function public.save_product(jsonb), public.reorder_products(uuid[]), public.reorder_categories(uuid[]) to authenticated, service_role;

-- ── Fotos ──────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 5242880, array['image/webp', 'image/png', 'image/jpeg']);

-- El bucket es público para ver las fotos por URL; listar, subir y borrar es solo de los admins.
create policy "fotos: solo admins" on storage.objects for all to authenticated
  using (bucket_id = 'products' and (select auth.uid()) in (select user_id from public.admins))
  with check (bucket_id = 'products' and (select auth.uid()) in (select user_id from public.admins));
