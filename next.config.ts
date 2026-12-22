import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Solo las fotos públicas del bucket «products».
    remotePatterns: supabaseUrl ? [new URL("/storage/v1/object/public/products/**", supabaseUrl)] : [],
  },
  experimental: {
    // Las fotos llegan ya comprimidas desde el navegador; 4 MB cabe en el límite de Vercel (4,5 MB).
    serverActions: { bodySizeLimit: "4mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
