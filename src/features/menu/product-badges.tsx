import { Flame, Star } from "lucide-react";
import type { ProductBadge } from "@/domain/menu";

export function ProductBadges({ badges = [] }: { badges?: ProductBadge[] }) {
  if (!badges.includes("picante") && !badges.includes("favorito")) return null;
  return (
    <span className="flex gap-1.5 text-sm font-bold">
      {badges.includes("picante") && (
        <span className="flex items-center gap-1 rounded-full bg-ketchup px-2.5 py-1 text-white">
          <Flame className="h-3.5 w-3.5" aria-hidden /> Picante
        </span>
      )}
      {badges.includes("favorito") && (
        <span className="flex items-center gap-1 rounded-full bg-mustard/30 px-2.5 py-1">
          <Star className="h-3.5 w-3.5" aria-hidden /> Favorito
        </span>
      )}
    </span>
  );
}
