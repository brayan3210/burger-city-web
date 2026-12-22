import Image from "next/image";
import clsx from "clsx";

/** Llena su contenedor. Los PNG recortados se ven completos sobre el amarillo; las fotos cubren el marco. */
export function ProductPhoto({ src, sizes, className }: { src: string; sizes: string; className?: string }) {
  return <Image src={src} alt="" fill sizes={sizes} className={clsx(src.endsWith(".png") ? "object-contain p-[6%]" : "object-cover", className)} />;
}
