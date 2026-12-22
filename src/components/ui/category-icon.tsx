import {
  Hamburger,
  Sandwich,
  Drumstick,
  CookingPot,
  Wheat,
  Beef,
  Popcorn,
  Egg,
  Citrus,
  CupSoda,
  Package,
  type LucideIcon,
} from "lucide-react";
import type { CategoryIcon as Key } from "@/domain/menu";

const map: Record<Key, LucideIcon> = {
  burger: Hamburger,
  hotdog: Sandwich,
  wings: Drumstick,
  patacon: CookingPot,
  corn: Wheat,
  grill: Beef,
  fries: Popcorn,
  starter: Egg,
  juice: Citrus,
  drink: CupSoda,
  combo: Package,
};

export function CategoryIcon({ icon, className }: { icon: Key; className?: string }) {
  const Icon = map[icon];
  return <Icon aria-hidden className={className} />;
}
