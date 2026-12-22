/** null cuando no hay Supabase configurado: la web funciona entonces con la carta del seed. */
export const supabaseEnv = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? { url, key } : null;
};

/** Ruta en el bucket «products» → URL pública. Las rutas que empiezan por "/" son archivos de /public. */
export const imageUrl = (path: string | null | undefined): string | undefined => {
  if (!path) return undefined;
  if (path.startsWith("/")) return path;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${path}`;
};
