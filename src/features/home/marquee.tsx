import { Star } from "lucide-react";

const COPIES = 4;

/** Cinta roja infinita con las categorías. */
export function Marquee({ words }: { words: string[] }) {
  return (
    <div className="relative z-10 -mt-7 overflow-x-clip" aria-hidden>
      <div className="-mx-4 -rotate-1 overflow-hidden bg-ketchup py-3.5 text-white">
        <div className="marquee flex w-max">
          {Array.from({ length: COPIES }, (_, copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
              {words.map((word) => (
                <span key={word} className="flex items-center gap-8 whitespace-nowrap font-display text-xl sm:text-2xl">
                  {word} <Star className="h-5 w-5 fill-mustard text-mustard" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
