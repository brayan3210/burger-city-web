import type { Category, Menu, Product, Variant } from "@/domain/menu";

/**
 * Carta transcrita de las dos caras del menú impreso de Burger City Girardot (dic. 2026).
 * Es la fuente de datos de la fase 1 y el script de carga inicial (seed) de Supabase en la fase 2.
 */

const combo3 = (id: string, a: number, b: number, c: number): Variant[] => [
  { id: `${id}-sencilla`, label: "Sencilla", price: a },
  { id: `${id}-papa`, label: "Con papa", price: b },
  { id: `${id}-papa-gaseosa`, label: "Papa y gaseosa", price: c },
];
const single = (id: string, price: number, label = "Porción"): Variant[] => [{ id: `${id}-u`, label, price }];

export const categories: Category[] = [
  { id: "c-premium", slug: "burgers-premium", name: "Burgers", tagline: "Premium", icon: "burger", order: 1 },
  { id: "c-especiales", slug: "burgers-especiales", name: "Burgers", tagline: "Especiales", icon: "burger", order: 2 },
  { id: "c-dobles", slug: "burgers-dobles", name: "Burgers dobles", icon: "burger", order: 3 },
  { id: "c-triple", slug: "burger-triple", name: "Burger triple", icon: "burger", order: 4 },
  { id: "c-clasicas", slug: "burgers-clasicas", name: "Burgers", tagline: "Clásicas", icon: "burger", order: 5 },
  { id: "c-combos", slug: "combos", name: "Combos", icon: "combo", order: 6 },
  { id: "c-hotdog-esp", slug: "hot-dogs-especiales", name: "Hot dogs", tagline: "Especiales", icon: "hotdog", order: 7 },
  { id: "c-hotdog-cla", slug: "hot-dogs-clasicos", name: "Hot dogs", tagline: "Clásicos", icon: "hotdog", order: 8 },
  { id: "c-alitas", slug: "alitas-y-muslos", name: "Alitas y muslos", icon: "wings", order: 9 },
  { id: "c-patacones", slug: "patacones", name: "Patacones", icon: "patacon", order: 10 },
  { id: "c-maicitos", slug: "maicitos", name: "Maicitos", icon: "corn", order: 11 },
  { id: "c-plancha", slug: "carnes-a-la-plancha", name: "Carnes a la plancha", icon: "grill", order: 12 },
  { id: "c-papas", slug: "papas", name: "Papas", icon: "fries", order: 13 },
  { id: "c-entradas", slug: "entradas", name: "Entradas", icon: "starter", order: 14 },
  { id: "c-jugos", slug: "jugos-naturales", name: "Jugos naturales", icon: "juice", order: 15 },
  { id: "c-bebidas", slug: "bebidas", name: "Bebidas", icon: "drink", order: 16 },
];

type Seed = Omit<Product, "available" | "order"> & { available?: boolean };

const raw: Seed[] = [
  // ── Burgers premium ──────────────────────────────────────────────
  { id: "american-burger", categoryId: "c-premium", name: "American Burger", badges: ["picante"], featured: true,
    description: "Sin vegetales, carne de res, queso cheddar, queso mozzarella, doble tocineta, 4 jalapeños y 2 aros de cebolla.",
    variants: combo3("american", 22900, 28900, 32400), image: "/products/burger-hero.png" },
  { id: "italiana", categoryId: "c-premium", name: "Italiana",
    description: "Carne de res, maíz tierno, salsa bechamel con pollo y champiñones, queso, tomate, lechuga y cebolla.",
    variants: combo3("italiana", 22900, 28900, 32400) },
  { id: "mexican", categoryId: "c-premium", name: "Mexican", badges: ["picante"],
    description: "Carne de res, salchicha ranchera, maíz, salsa ceviche, queso, lechuga, tomate y cebolla.",
    variants: combo3("mexican", 22900, 28900, 32400) },
  { id: "ranchera", categoryId: "c-premium", name: "Ranchera",
    description: "Carne de res, tocineta, nachos, salsa de la casa, tomate, lechuga, cebolla, queso mozzarella y picante.",
    variants: combo3("ranchera", 22900, 28900, 32400) },
  { id: "mega-burger", categoryId: "c-premium", name: "Mega Burger", badges: ["favorito"], featured: true, image: "/products/mega-burger.webp",
    description: "Carne de res, jamón, tocineta, trozos de lomo fino, trozos de pechuga, salchicha, lechuga, cebolla y tomate.",
    variants: combo3("mega", 22900, 28900, 32400) },

  // ── Burgers especiales ───────────────────────────────────────────
  { id: "patacon-burger", categoryId: "c-especiales", name: "Patacón", badges: ["favorito"], featured: true, image: "/products/patacon-burger.webp",
    description: "Patacón, carne de res, carne desmechada, jamón, tocineta, papas chip, lechuga, tomate y cebolla.",
    variants: combo3("patacon", 22200, 28200, 31700) },
  { id: "criolla", categoryId: "c-especiales", name: "Criolla",
    description: "Carne de res, tocineta, pollo desmechado en salsa criolla, queso, tomate y cebolla.",
    variants: combo3("criolla", 22200, 28200, 31700) },
  { id: "rodeo-burger", categoryId: "c-especiales", name: "Rodeo Burger",
    description: "Carne de res, carne desmechada, salsa rodeo, tocineta, tomate, lechuga y cebolla.",
    variants: combo3("rodeo", 22200, 28200, 31700) },
  { id: "tocineitor", categoryId: "c-especiales", name: "Tocineitor",
    description: "Carne de res, triple tocineta, doble queso, tomate, lechuga y cebolla.",
    variants: combo3("tocineitor", 22200, 28200, 31700) },

  // ── Burgers dobles ───────────────────────────────────────────────
  { id: "doble-americana", categoryId: "c-dobles", name: "Doble Americana",
    description: "6 tocinetas, doble carne, doble queso y vegetales.", variants: combo3("dobleam", 27200, 33200, 36700) },
  { id: "burger-mixta", categoryId: "c-dobles", name: "Burger Mixta", featured: true, image: "/products/burger-mixta.webp",
    description: "Carne de res, pollo apanado, doble tocineta, doble queso y vegetales.", variants: combo3("mixta", 27200, 33200, 36700) },
  { id: "big-burger", categoryId: "c-dobles", name: "Big Burger",
    description: "Doble tocineta, doble carne, doble queso, doble jamón y vegetales.", variants: combo3("big", 27200, 33200, 36700) },
  { id: "doble-chicken", categoryId: "c-dobles", name: "Doble Chicken",
    description: "Pollo apanado, doble queso, doble jamón y vegetales.", variants: combo3("doblech", 27200, 33200, 36700) },

  // ── Burger triple ────────────────────────────────────────────────
  { id: "triple-burger", categoryId: "c-triple", name: "Triple Burger", featured: true, image: "/products/triple-burger.webp",
    description: "Triple carne de res, triple tocineta, triple queso, tomate, lechuga y cebolla.", variants: combo3("triple", 29900, 34900, 37900) },
  { id: "triple-mixta", categoryId: "c-triple", name: "Triple Mixta",
    description: "Tres porciones de res o pollo apanado (combínalo a tu gusto), queso y vegetales.", variants: combo3("triplemix", 29900, 34900, 37900) },

  // ── Burgers clásicas ─────────────────────────────────────────────
  { id: "clasica", categoryId: "c-clasicas", name: "Clásica",
    description: "Carne de res, queso, lechuga, tomate y cebolla.", variants: combo3("clasica", 15900, 20900, 23900) },
  { id: "tocineta", categoryId: "c-clasicas", name: "Tocineta",
    description: "Carne de res, queso, tocineta, lechuga, tomate y cebolla.", variants: combo3("tocineta", 18900, 23900, 26900) },
  { id: "chicken", categoryId: "c-clasicas", name: "Chicken",
    description: "Pollo apanado, jamón, queso, tomate, lechuga y cebolla.", variants: combo3("chicken", 18900, 23900, 26900) },

  // ── Combos ───────────────────────────────────────────────────────
  { id: "clasicas-x2", categoryId: "c-combos", name: "Clásicas x2", description: "2 hamburguesas clásicas.", variants: single("clasicasx2", 22900, "Combo") },
  { id: "perros-x2", categoryId: "c-combos", name: "Perros x2", description: "2 hot dogs clásicos.", variants: single("perrosx2", 22900, "Combo") },
  { id: "burger-alitas", categoryId: "c-combos", name: "Burger Alitas",
    description: "6 alas + 2 burgers clásicas + 1 tazón de papas + 1 gaseosa 1.5 L.", variants: single("burgeralitas", 55900, "Combo") },
  { id: "combo-fantastico", categoryId: "c-combos", name: "Combo Fantástico", featured: true, image: "/products/combo-fantastico.webp",
    description: "4 burgers especiales + 1 tazón de papas + gaseosa 1.5 L.", variants: single("fantastico", 71900, "Combo") },
  { id: "combo-amigos", categoryId: "c-combos", name: "Combo Amigos",
    description: "4 burgers o perros clásicos + 1 tazón de papas + gaseosa 1.5 L.", variants: single("amigos", 56900, "Combo") },
  { id: "combo-alas-12", categoryId: "c-combos", name: "Combo de Alas x12",
    description: "12 alas o 12 muslos + porción de papas + gaseosa 1.5 L.", variants: single("alas12", 57900, "Combo") },
  { id: "combo-alas-25", categoryId: "c-combos", name: "Combo de Alas x25",
    description: "25 alas o 25 muslos + 2 gaseosas 1.5 L + 2 porciones de papas.", variants: single("alas25", 93900, "Combo") },
  { id: "dupla-del-sabor", categoryId: "c-combos", name: "Dupla del Sabor",
    description: "7 alas + 1 porción de papas + burger clásica.", variants: single("dupla", 45900, "Combo") },
  { id: "festival-hamburguesas", categoryId: "c-combos", name: "Festival de Hamburguesas",
    description: "2 burgers especiales + 1 tazón de papas.", variants: single("festival", 44900, "Combo") },

  // ── Hot dogs ─────────────────────────────────────────────────────
  { id: "hd-ranchero", categoryId: "c-hotdog-esp", name: "Ranchero",
    description: "Salchicha americana, doble queso, jamón, tocineta y maíz.", variants: combo3("hdranchero", 17900, 22900, 26900) },
  { id: "hd-cochinito", categoryId: "c-hotdog-esp", name: "Cochinito",
    description: "Salchicha americana rellena de queso mozzarella enrollado en tocineta.", variants: combo3("hdcochinito", 17900, 22900, 26900) },
  { id: "hd-italiano", categoryId: "c-hotdog-esp", name: "Italiano",
    description: "Salchicha americana, salsa bechamel con pollo, champiñones, maíz tierno y queso.", variants: combo3("hditaliano", 17900, 22900, 26900) },
  { id: "hd-american-pitbull", categoryId: "c-hotdog-esp", name: "American Pitbull",
    description: "Salchicha americana, doble queso, jamón, tocineta y queso cheddar.", variants: combo3("hdpitbull", 17900, 22900, 26900) },
  { id: "hd-clasico", categoryId: "c-hotdog-cla", name: "Clásico",
    description: "Salchicha americana y queso.", variants: combo3("hdclasico", 13800, 17800, 20800) },

  // ── Alitas y muslos (todas con papas) ────────────────────────────
  { id: "alitas", categoryId: "c-alitas", name: "Alitas o muslos con papas",
    description: "Elige la cantidad. Todas las porciones incluyen papas.",
    variants: [
      { id: "alitas-x5", label: "x5", price: 29900 },
      { id: "alitas-x7", label: "x7", price: 31900 },
      { id: "alitas-x10", label: "x10", price: 41900 },
    ] },

  // ── Patacones ────────────────────────────────────────────────────
  { id: "patacon-pollo", categoryId: "c-patacones", name: "Patacón de Pollo",
    description: "Patacón tostado, pollo desmechado, maíz tierno, queso gratinado, salsa bechamel con champiñones y papas.", variants: single("patpollo", 28900) },
  { id: "patacon-mixto", categoryId: "c-patacones", name: "Patacón Mixto",
    description: "Patacón tostado, pollo y carne desmechada, maíz tierno, salsa bechamel con champiñones, queso gratinado y papas.", variants: single("patmixto", 28900) },
  { id: "patacon-ranchero", categoryId: "c-patacones", name: "Patacón Ranchero",
    description: "Patacón tostado, carne desmechada, maíz tierno, jamón, tocineta, salsa BBQ, queso gratinado y papas.", variants: single("patranchero", 28900) },

  // ── Maicitos ─────────────────────────────────────────────────────
  { id: "maicito-pollo", categoryId: "c-maicitos", name: "Maicito de Pollo",
    description: "Maíz tierno con pollo desmechado, bañado en salsa bechamel y queso mozzarella.", variants: single("maipollo", 22900) },
  { id: "maicito-mixto", categoryId: "c-maicitos", name: "Maicito Mixto",
    description: "Pollo, carne desmechada, maíz tierno, queso mozzarella y salsa bechamel con champiñones.", variants: single("maimixto", 22900) },
  { id: "maicito-ranchero", categoryId: "c-maicitos", name: "Maicito Ranchero",
    description: "Maicitos tiernos con jamón, tocineta, queso mozzarella y salchicha ranchera en salsa BBQ.", variants: single("mairanchero", 22900) },

  // ── Carnes a la plancha ──────────────────────────────────────────
  { id: "costillas-bbq", categoryId: "c-plancha", name: "Costillas BBQ",
    description: "350 g de costillas ahumadas en salsa BBQ, papas a la francesa y ensalada.", variants: single("costillas", 36900) },
  { id: "churrasco", categoryId: "c-plancha", name: "Churrasco",
    description: "350 g de churrasco a la parrilla, papas a la francesa y ensalada.", variants: single("churrasco", 36900) },
  { id: "pechuga", categoryId: "c-plancha", name: "Pechuga",
    description: "Pechuga a la plancha con papas a la francesa y ensalada.", variants: single("pechuga", 31900) },
  { id: "picada-americana", categoryId: "c-plancha", name: "Picada Americana para 2", featured: true, image: "/products/picada-americana.webp",
    description: "Costillas, trozos de churrasco y pechuga, 4 aros de cebolla, papa a la francesa, maíz tierno, chorizo, champiñones salteados, cebolla y pimentón salteado.",
    variants: single("picada", 53900) },

  // ── Papas ────────────────────────────────────────────────────────
  { id: "salchipapa", categoryId: "c-papas", name: "Salchipapa", description: "Doble salchicha americana con papas a la francesa.", variants: single("salchipapa", 17900) },
  { id: "choripapa", categoryId: "c-papas", name: "Choripapa", description: "Doble chorizo con papas a la francesa.", variants: single("choripapa", 18900) },
  { id: "papas-gigantes", categoryId: "c-papas", name: "Papas Gigantes",
    description: "Trozos de pollo y carne, papas a la francesa, chorizo, maíz tierno, 4 quesos fundidos, tocineta y jamón.", variants: single("gigantes", 39900) },
  { id: "salchipapa-monster", categoryId: "c-papas", name: "Salchipapa Monster", badges: ["favorito"],
    description: "2 salchichas, 2 chorizos, porción de carne desmechada, porción de pollo desmechado, 2 jamones, 2 huevos de codorniz, 2 quesos y 2 aros de cebolla.",
    variants: single("monster", 39900) },
  { id: "papas-con-todo", categoryId: "c-papas", name: "Con Todo",
    description: "Papas con salsa de carne, salchicha ranchera, queso gratinado, tocineta y jamón.", variants: single("contodo", 26900) },
  { id: "super-choripapa", categoryId: "c-papas", name: "Super Choripapa",
    description: "Chorizo, jamón, maíz tierno, papas a la francesa con queso mozzarella gratinado.", variants: single("superchori", 26900) },
  { id: "mega-salchipapa", categoryId: "c-papas", name: "Mega Salchipapa",
    description: "Papas a la francesa, salchichas, jamón, tocineta, maíz tierno, queso mozzarella y salsa de queso cheddar.", variants: single("megasalchi", 26900) },

  // ── Entradas ─────────────────────────────────────────────────────
  { id: "mini-empanadas", categoryId: "c-entradas", name: "Mini Empanadas", description: "Crocantes, para abrir el apetito.",
    variants: [{ id: "emp-x6", label: "x6", price: 8500 }, { id: "emp-x8", label: "x8", price: 9500 }] },
  { id: "huevos-codorniz", categoryId: "c-entradas", name: "Huevos de Codorniz", description: "Porción de 5 unidades.", variants: single("codorniz", 5900, "x5") },
  { id: "aros-cebolla", categoryId: "c-entradas", name: "Aros de Cebolla", description: "Porción de 5 unidades.", variants: single("aros", 9900, "x5") },

  // ── Jugos y bebidas ──────────────────────────────────────────────
  { id: "jugo-natural", categoryId: "c-jugos", name: "Jugo Natural", description: "Fruta del día. Indica el sabor en la nota.",
    variants: [{ id: "jugo-agua", label: "En agua", price: 8000 }, { id: "jugo-leche", label: "En leche", price: 9000 }] },
  { id: "limonada-natural", categoryId: "c-bebidas", name: "Limonada Natural", description: "Refrescante y recién hecha.", variants: single("limnat", 8000, "Vaso") },
  { id: "cerezada", categoryId: "c-bebidas", name: "Cerezada Granizada", description: "Granizada de cereza.", variants: single("cerezada", 9000, "Vaso") },
  { id: "limonada-coco", categoryId: "c-bebidas", name: "Limonada de Coco", description: "Cremosa, con coco.", variants: single("limcoco", 9000, "Vaso") },
  { id: "limonada-frutos-rojos", categoryId: "c-bebidas", name: "Limonada de Frutos Rojos", description: "Con frutos rojos.", variants: single("limfrutos", 9000, "Vaso") },
  { id: "limonada-hierbabuena", categoryId: "c-bebidas", name: "Limonada Hierbabuena", description: "Con hierbabuena fresca.", variants: single("limhierba", 9000, "Vaso") },
];

export const products: Product[] = raw.map((p, i) => ({ available: true, ...p, order: i }));

export const seedMenu: Menu = { categories, products };
