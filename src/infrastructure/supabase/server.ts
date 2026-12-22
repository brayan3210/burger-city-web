import "server-only";
import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { supabaseEnv } from "./env";

/** Cliente con la sesión del administrador (cookies). Toda escritura pasa por aquí y por las políticas RLS. */
export async function createSessionClient() {
  const env = supabaseEnv();
  if (!env) throw new Error("Supabase no está configurado");
  const store = await cookies();
  // Supabase compara la hora actual con el vencimiento de la sesión: no puede quedar en el prerender.
  await io();
  return createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Durante el render no se pueden escribir cookies; proxy.ts ya renueva la sesión.
        }
      },
    },
  });
}
