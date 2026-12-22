import type { CategoryIcon } from "@/domain/menu";

/**
 * Foto de cada familia de la carta y nombre para cuando reúne varias categorías.
 * Son fotos de referencia: se cambian aquí cuando lleguen las reales.
 */
export const categoryArt: Record<CategoryIcon, { family: string; image: string }> = {
  burger: { family: "Hamburguesas", image: "/categories/burger.webp" },
  combo: { family: "Combos", image: "/categories/combo.webp" },
  hotdog: { family: "Hot dogs", image: "/categories/hotdog.webp" },
  wings: { family: "Alitas", image: "/categories/wings.webp" },
  patacon: { family: "Patacones", image: "/categories/patacon.webp" },
  corn: { family: "Maicitos", image: "/categories/corn.webp" },
  grill: { family: "A la plancha", image: "/categories/grill.webp" },
  fries: { family: "Papas", image: "/categories/fries.webp" },
  starter: { family: "Entradas", image: "/categories/starter.webp" },
  juice: { family: "Jugos", image: "/categories/juice.webp" },
  drink: { family: "Bebidas", image: "/categories/drink.webp" },
};
