<div align="center">
  <img src="public/brand/logo.png" alt="Burger City" width="160">
  <h1>Burger City Girardot</h1>
  <p>Web de pedidos a domicilio y para recoger: el cliente arma su pedido y llega escrito al WhatsApp del local.</p>
  <p>Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Supabase</p>
</div>

![Portada](docs/capturas/inicio.jpg)

## Qué hace

**Para el cliente**

- Ve la carta completa, con buscador que ignora tildes y categorías que se resaltan al bajar.
- Elige presentación (sencilla, con papa, papa y gaseosa), cantidad y nota para la cocina.
- Pide a domicilio o para recoger en el local.
- Escribe sus datos o comparte la ubicación, y el pedido se abre en WhatsApp ya redactado, con código, subtotal y cambio.
- El carrito sobrevive a recargas y se pone al día si cambian los precios.

**Para el local (`/admin`)**

- Cambia un precio en la misma fila, o marca un producto como agotado con un toque.
- Crea, edita, ordena y borra productos y categorías. Las fotos se comprimen solas antes de subir.
- Edita WhatsApp, dirección, horario, medios de pago, datos de Nequi, recogida en el local y la foto de portada.
- Con el interruptor «Cerrado» la carta se sigue viendo, pero no se pueden enviar pedidos.

No se procesan pagos en línea.

> Las fotos de comida son de referencia, generadas con IA, mientras llegan las del local. Las de productos se cambian desde el panel; las de categorías, en `src/config/category-art.ts`.

## Capturas

| Categorías | Favoritos |
|---|---|
| ![Categorías](docs/capturas/categorias.jpg) | ![Favoritos](docs/capturas/favoritos.jpg) |

| Carta | Producto |
|---|---|
| ![Carta](docs/capturas/menu.jpg) | ![Producto](docs/capturas/producto.jpg) |

| Portada en móvil | Carta | Pedido | Datos de entrega |
|---|---|---|---|
| ![Portada en móvil](docs/capturas/movil-inicio.jpg) | ![Carta en móvil](docs/capturas/movil-menu.jpg) | ![Pedido](docs/capturas/movil-pedido.jpg) | ![Datos de entrega](docs/capturas/movil-entrega.jpg) |

| Panel: productos | Panel: editar | Panel: ajustes |
|---|---|---|
| ![Productos](docs/capturas/panel-productos.jpg) | ![Editar](docs/capturas/panel-editar.jpg) | ![Ajustes](docs/capturas/panel-ajustes.jpg) |

## Empezar

Requiere Node.js 22.18 o superior.

```bash
git clone https://github.com/brayan3210/burger-city-web.git
cd burger-city-web
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000. Sin Supabase configurado, la web funciona con la carta incluida en el código y el panel queda desactivado.

### Conectar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor**, ejecuta los archivos de `supabase/migrations/` en orden y después `supabase/seed.sql`.
3. Copia la URL y la clave publicable en `.env.local`.
4. En **Authentication → Users**, crea el usuario del administrador y dale permiso:

   ```sql
   insert into admins (user_id) select id from auth.users where email = 'correo@ejemplo.com';
   ```

5. Entra en `/admin`.

## Comandos

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run lint` | Revisar el código con ESLint |
| `npm run typecheck` | Revisar los tipos |
| `npm run seed:generate` | Regenerar `supabase/seed.sql` desde la carta en código |

## Cómo está organizado

```
src/
  domain/          Reglas puras: carta, pedido, dinero. Sin React ni Next.
  application/     Casos de uso, caché y validación con zod.
  infrastructure/  Supabase y la carta en código.
  features/        Pantallas por tema: inicio, carta, carrito, pedido, panel.
  components/      Piezas compartidas.
  app/             Rutas: (site) para el público, admin para el panel.
supabase/          Migraciones y carga inicial.
```

- **Pública y rápida.** Las páginas del cliente son estáticas. Al guardar en el panel se invalida la caché y el cambio se ve en la siguiente visita.
- **Permisos en la base.** Todo el mundo puede leer la carta; solo quien está en la tabla `admins` puede escribir. Lo garantizan las políticas RLS de Postgres, además de las comprobaciones del servidor.

El plan completo y las decisiones de arquitectura están en [CLAUDE.md](CLAUDE.md).
