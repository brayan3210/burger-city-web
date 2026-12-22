# Burger City Girardot · Web de pedidos — Plan maestro para Claude Code

> Lee este archivo completo antes de tocar código. También lee `AGENTS.md`: este proyecto usa **Next.js 16**, que trae cambios frente a versiones anteriores. Revisa `node_modules/next/dist/docs/` antes de usar una API que no conozcas.

## 1. Qué es

Es la web pública de **Burger City Girardot** (Carrera 10 #24 Esquina, WhatsApp +57 314 388 6602). Toma como referencia el flujo de dulcesenderogirardot.com: un hero con CTA, el menú por categorías, los favoritos de la casa, los pasos para pedir y la ubicación. Los clientes arman el pedido y lo **envían por WhatsApp al local con todo ya escrito**. Hay **domicilios** y **recoger en el local** (se activa o desactiva en Ajustes). El sitio no procesa pagos en línea.

Además hay un **panel administrativo** (fase 2) para cambiar precios, productos, fotos, categorías, disponibilidad y los datos del local.

## 2. Decisiones de arquitectura

| Tema | Decisión | Por qué |
|---|---|---|
| Framework | **Next.js 16 (App Router) + TypeScript + React 19** | Una sola base de código para la web pública (SSG/ISR, SEO) y el admin (rutas protegidas + Server Actions). Laravel no corre de forma nativa en Vercel y necesitaría hosting PHP pagado. Un React SPA solo no tiene SEO ni backend. |
| Estilos | **Tailwind CSS v4** con tokens de marca en `globals.css` (`@theme`) | Web pública clara (`paper`, `cocoa`, `bark`, `sand`) con mostaza y rojo kétchup. El panel conserva el tema oscuro (`ink`, `char`, `gold`). |
| Animación | **motion** (Framer Motion) + **Lenis** (scroll suave) | Entradas al hacer scroll, parallax del hero, hojas con spring y layoutId en los chips. Se respeta `prefers-reduced-motion` (MotionConfig + CSS). |
| Estado del carrito | **Zustand** con `persist` en localStorage | El carrito sobrevive a recargas y no necesita servidor. |
| Pedido | **Enlace `wa.me` con el texto codificado** | Es gratis, no pide aprobación de Meta y abre el WhatsApp del cliente con el mensaje listo para el número del local. La WhatsApp Cloud API **no sirve aquí**: envía desde el número del negocio hacia el cliente, exige verificar el negocio y cobra por conversación. |
| Datos (fase 2) | **Supabase** (Postgres + Auth + Storage) | Plan gratis con 500 MB de base de datos y 1 GB de archivos, suficiente para la carta y sus fotos. |
| Fuentes | `@fontsource` (Alfa Slab One, Kaushan Script, Karla) | Se sirven desde el propio dominio, sin depender de Google Fonts al compilar. |
| Íconos | `lucide-react` + SVG propio de WhatsApp | Nada de emojis como íconos en la UI. Los emojis solo van dentro del mensaje de WhatsApp. |

### Capas (clean architecture ligera, por features)

```
src/
  config/site.ts               ← datos del negocio (teléfono, dirección, horario, medios de pago)
  domain/                      ← entidades y reglas puras, sin React ni Next
    menu.ts                    ← Category, Product, Variant, Menu
    order.ts                   ← CartLine, totales, buildOrderMessage(), buildWhatsAppUrl()
    money.ts                   ← formatCOP()
  application/                 ← casos de uso (getPublicMenu, getFeaturedProducts)
  infrastructure/menu/         ← adaptadores de datos
    menu-repository.ts         ← puerto MenuRepository + SeedMenuRepository
    seed.ts                    ← carta completa transcrita (fuente de la fase 1 y seed de la fase 2)
  features/
    home/                      ← hero, marquee, cifras, categorías, favoritos, cómo pedir, ubicación
    menu/                      ← MenuView (buscador + chips sticky), ProductRow, ProductCard, ProductSheet
    cart/                      ← store de Zustand
    checkout/                  ← CartDrawer (3 pasos) + CheckoutForm
  components/layout|ui/        ← navbar, footer, providers, íconos
    admin/                     ← pantallas y Server Actions del panel
  proxy.ts                     ← renueva la sesión y protege /admin (primera barrera)
  app/(site)/                  ← rutas públicas: /  y  /menu
  app/admin/                   ← /admin/login y (panel): productos, categorías, ajustes
```

Reglas:
- Los componentes **nunca** importan Supabase directamente. Siempre pasan por `application/` → `MenuRepository`.
- `domain/` no importa nada de fuera de `domain/`.
- Los precios son **enteros en COP**. Se formatean solo con `formatCOP`.
- Los valores de marca se usan como clases de Tailwind (`bg-gold`, `text-ketchup`…). No se escriben colores hex en los componentes.

## 3. Estado actual (fase 1 lista)

- [x] Home (v0.3.0, sobre la estructura de dulcesenderogirardot.com): telón de entrada, portada a sangre con foto y palabra rotativa, cinta roja, cifras reales de la carta, mosaico de categorías con fotos (une las de la misma familia), carrusel de favoritos, tres pasos con borde de queso fundido y ubicación con mapa.
- [x] /menu: buscador sin tildes, chips sticky con scroll-spy y platos en filas (`ProductRow`) que se ven completos con o sin foto.
- [x] Ritmo de animación único en `src/lib/motion.ts`.
- [ ] **Las fotos son de referencia, generadas con IA.** Hay que cambiarlas por las reales antes de publicar: productos desde el panel, categorías en `src/config/category-art.ts` y portada en Ajustes.
- [x] Hoja de producto: presentación (Sencilla / Con papa / Papa y gaseosa), cantidad y nota para la cocina.
- [x] Carrito lateral: editar, quitar y ver subtotal. Barra flotante en móvil.
- [x] Checkout: nombre, celular, dirección, barrio, referencia, **compartir ubicación (GPS → enlace de Maps)**, método de pago, «¿con cuánto pagas?» con cálculo de cambio y comentarios. Valida en línea y guarda los datos del cliente en el dispositivo.
- [x] Recoger en el local: no pide dirección y el cliente puede elegir «Lo decido al recoger» como pago. Si elige Nequi, ve el número del local (Ajustes) con botón para copiar.
- [x] Mensaje de WhatsApp con código de pedido `BC-XXXXX`, fecha en hora de Bogotá, productos con notas, subtotal, datos de entrega y pago.
- [x] Carta completa cargada (59 productos, 16 categorías) desde las dos caras del menú impreso.

Mensaje de ejemplo que recibe el local:
```
*NUEVO PEDIDO A DOMICILIO* 🍔
Pedido *BC-CZ4VB* · 21/12/2026, 12:29 p. m.

*PRODUCTOS*
1. 1 x *Mega Burger* (Con papa) — $ 28.900

Subtotal: *$ 28.900*
Domicilio: _por confirmar según el barrio_

*DATOS DE ENTREGA*
Nombre: Laura Gómez
Teléfono: 3001234567
Dirección: Calle 20 #10-15
Barrio: Centro

*PAGO*
Método: Efectivo
Paga con: $ 50.000
Cambio aprox.: $ 21.100 (sin domicilio)
```

## 4. Fase 2 — Panel administrativo (lista)

> Hecha el 22/12/2026. Proyecto de Supabase `burger-city-girardot` (us-east-1). El SQL definitivo está en `supabase/migrations/`; lo de abajo es el diseño original.
>
> Cambios frente al plan:
> - Las lecturas públicas usan `"use cache"` con la etiqueta `menu`, y las acciones llaman a `updateTag` en vez de `revalidatePath` (el proyecto usa `cacheComponents`).
> - No se usa la clave `service_role`: la carga inicial es `supabase/seed.sql`, generado con `npm run seed:generate`.
> - Crear y editar productos, y ordenar, son funciones de Postgres (`save_product`, `reorder_*`) para que cada cambio sea atómico.
> - `/api/keepalive` + `vercel.json` evitan que Supabase Free pause la base.

### Modelo de datos (Supabase / Postgres)

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  icon text not null,            -- valores de CategoryIcon
  sort_order int not null default 0,
  is_visible boolean not null default true
);

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete restrict,
  slug text unique not null,
  name text not null,
  description text not null default '',
  image_path text,               -- ruta en el bucket 'products'
  badges text[] not null default '{}',
  is_featured boolean not null default false,
  is_available boolean not null default true,  -- «agotado hoy»
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  label text not null,           -- Sencilla / Con papa / Papa y gaseosa / x5…
  price int not null check (price >= 0),
  sort_order int not null default 0
);

create table settings (            -- una sola fila
  id int primary key default 1 check (id = 1),
  whatsapp text not null, address text not null, hours jsonb not null,
  payment_methods text[] not null, delivery_note text not null,
  is_open boolean not null default true,   -- interruptor «cerrado ahora»
  hero_image_path text
);

create table admins (user_id uuid primary key references auth.users(id));
```

**RLS:** lectura pública (`select`) en categories, products, product_variants y settings. Escritura solo si `auth.uid() in (select user_id from admins)`. El bucket `products` de Storage es público para leer y solo los admins pueden escribir en él.

### Implementación

1. `infrastructure/supabase/` con `server.ts` y `browser.ts` (`@supabase/ssr`) y `SupabaseMenuRepository` (mapea filas → `Menu`). `getMenuRepository()` lo usa cuando existe `NEXT_PUBLIC_SUPABASE_URL`. Si no existe, sigue usando el seed.
2. Script `scripts/seed-supabase.ts` que sube `infrastructure/menu/seed.ts` a la base de datos.
3. Rutas `/admin/login` (Supabase Auth con correo + contraseña o enlace mágico) y `/admin/**` protegidas en el layout del servidor. `proxy.ts`/middleware solo como primera barrera, sin confiar únicamente en él.
4. Pantallas del admin (mismo estilo oscuro y dorado, tabla y edición en hoja lateral):
   - **Productos:** lista por categoría con búsqueda, edición rápida de precios por fila, «agotado» con un toque, arrastrar para ordenar, crear y editar con subida de foto (comprimir a WebP en el cliente, máx. 1600 px) y variantes dinámicas.
   - **Categorías:** crear, ordenar y ocultar.
   - **Ajustes:** WhatsApp, dirección, horario, medios de pago, nota del domicilio, interruptor «cerrado ahora» (si está cerrado, la web deja ver el menú pero bloquea el envío y muestra el horario) e imagen del hero.
5. Las mutaciones son **Server Actions** validadas con **zod**. Después de guardar, `revalidatePath('/')` y `revalidatePath('/menu')`, así la web pública sigue siendo estática y rápida.
6. Las imágenes van con `next/image` y `remotePatterns` apuntando al dominio de Supabase Storage.

### Fase 3 (opcional)
- Guardar cada pedido en una tabla `orders` antes de abrir WhatsApp, para tener historial y estadísticas en el admin.
- Zonas o barrios con tarifa de domicilio fija, para mostrar el total exacto.
- Horario automático (abierto o cerrado según la hora de Bogotá).
- Fotos reales de los productos (reemplazar los placeholders con ícono).

## 5. Despliegue y costos

- **Vercel**: conectar el repositorio de GitHub y desplegar. Variables: `NEXT_PUBLIC_SITE_URL` y, en la fase 2, `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (clave publicable).
- ⚠️ **El plan Hobby (gratis) de Vercel es solo para uso personal y no comercial.** Una web de un negocio entra como comercial según sus términos, y lo correcto sería el plan Pro (USD 20 al mes). Opciones para no pagar hosting: (a) usar Hobby mientras se desarrolla y decidir antes de publicar, o (b) desplegar en Cloudflare Workers con el adaptador OpenNext. El código no cambia en ninguno de los dos casos.
- **Supabase Free**: pausa el proyecto tras 1 semana sin actividad en la base de datos. Como la web pública es estática y casi no consulta la base, hay un **cron diario** (`vercel.json` → `/api/keepalive` que hace un `select` liviano) para que no se pause.
- **Dominio**: se compra fuera (por ejemplo un `.com`, que suele costar alrededor de USD 10–15 al año) y se apunta a Vercel con un registro `A` o `CNAME`. Sin dominio, la web queda gratis en `*.vercel.app`.

## 6. Pendientes por confirmar con el local
- Horario real (`site.ts` dice 12:00–10:00 p. m., tomado de un directorio en línea).
- Medios de pago a domicilio: **Efectivo y Nequi** (confirmado el 22/12/2026). El número de Nequi se escribe en Ajustes. Al recoger, decide el cliente.
- Costo del domicilio por barrio (si quieren mostrarlo).
- Sabores de los jugos naturales.
- Fotos reales de los productos y del local.

## 7. Comandos
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # debe pasar sin errores antes de cada commit
```

## 8. Checklist de calidad (ui-ux-pro-max)
Contraste 4.5:1, foco visible, objetivos táctiles de 44 px o más, `prefers-reduced-motion`, sin scroll horizontal en 375 px, `next/image` en todas las imágenes, `priority` solo en el hero, etiquetas visibles en los formularios, errores junto al campo y animaciones de 150–300 ms en micro-interacciones.
