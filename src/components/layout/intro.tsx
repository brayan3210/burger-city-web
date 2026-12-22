import Image from "next/image";

/**
 * Telón de entrada: cae el logo y se levanta. Es solo CSS (ver globals.css), así que se quita
 * aunque falle el JavaScript, no bloquea los clics y no aparece con «reducir movimiento».
 */
export function Intro() {
  return (
    <div aria-hidden className="intro fixed inset-0 z-[90] grid place-items-center bg-mustard">
      <div className="text-center">
        <Image src="/brand/logo.png" alt="" width={220} height={220} priority className="intro-logo mx-auto h-44 w-44 sm:h-56 sm:w-56" />
        <div className="mx-auto mt-6 h-2 w-48 overflow-hidden rounded-full bg-ink/15">
          <div className="intro-bar h-full origin-left rounded-full bg-ketchup" />
        </div>
      </div>
    </div>
  );
}
