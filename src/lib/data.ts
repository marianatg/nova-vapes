export type ProductCategory = "device" | "pod" | "eliquid";
export type DeviceKind = "pod-device" | "refill-device";
export type DeviceShape = "bar" | "box";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  tag?: string;
  /* device classification */
  deviceKind?: DeviceKind;
  deviceShape?: DeviceShape;
  /* technical specs */
  resistance?: string;
  wattage?: string;
  battery?: string;
  puffs?: number;
  capacity?: string;
  nicotine?: string;
  vgPg?: string;
  /* compatibility */
  compatibleWith?: string[];
  consumableType?: "pod" | "eliquid";
  /* flavour */
  flavorProfile?: string[];
}

export const products: Product[] = [

  /* ── Pod Devices ──────────────────────────────────────────── */
  {
    slug:        "nova-bar",
    name:        "Nova Bar",
    tagline:     "Slim, draw-activated pod",
    category:    "device",
    deviceKind:  "pod-device",
    deviceShape: "bar",
    price:       24.99,
    rating:      4.6,
    reviewCount: 1847,
    image:       "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&auto=format&fit=crop&q=80",
    tag:         "Bestseller",
    resistance:  "1.2 Ω",
    wattage:     "11 W",
    battery:     "400 mAh",
    puffs:       600,
    capacity:    "2 mL",
    consumableType: "pod",
  },
  {
    slug:        "nova-cube",
    name:        "Nova Cube",
    tagline:     "Adjustable box-mod pod",
    category:    "device",
    deviceKind:  "pod-device",
    deviceShape: "box",
    price:       44.99,
    rating:      4.8,
    reviewCount: 923,
    image:       "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=800&auto=format&fit=crop&q=80",
    tag:         "New",
    resistance:  "0.8 Ω",
    wattage:     "12–20 W",
    battery:     "1,000 mAh",
    puffs:       1800,
    capacity:    "3 mL",
    consumableType: "pod",
  },

  /* ── Refill Devices ───────────────────────────────────────── */
  {
    slug:       "nova-flow",
    name:       "Nova Flow",
    tagline:    "Top-fill open system",
    category:   "device",
    deviceKind: "refill-device",
    price:      54.99,
    rating:     4.7,
    reviewCount: 654,
    image:      "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    resistance: "0.6 Ω",
    wattage:    "15–25 W",
    battery:    "1,200 mAh",
    capacity:   "4 mL",
    consumableType: "eliquid",
  },
  {
    slug:       "nova-apex",
    name:       "Nova Apex",
    tagline:    "Flagship sub-ohm refill",
    category:   "device",
    deviceKind: "refill-device",
    price:      89.99,
    rating:     4.9,
    reviewCount: 2418,
    image:      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&auto=format&fit=crop&q=80",
    tag:        "Flagship",
    resistance: "0.3 Ω",
    wattage:    "20–80 W",
    battery:    "1,800 mAh",
    capacity:   "5.5 mL",
    consumableType: "eliquid",
  },

  /* ── Pods — Tobacco ───────────────────────────────────────── */
  {
    slug:         "virginia-gold-pod",
    name:         "Virginia Gold",
    tagline:      "Light honeyed tobacco",
    category:     "pod",
    price:        12.99,
    rating:       4.7,
    reviewCount:  834,
    image:        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Virginia Leaf", "Honeyed", "Light"],
  },
  {
    slug:         "dark-reserve-pod",
    name:         "Dark Reserve",
    tagline:      "Rich, full-bodied tobacco",
    category:     "pod",
    price:        12.99,
    rating:       4.8,
    reviewCount:  1102,
    image:        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "Fan Favourite",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Dark Tobacco", "Rich", "Full Body"],
  },
  {
    slug:         "cuban-blend-pod",
    name:         "Cuban Blend",
    tagline:      "Smooth, earthy tobacco",
    category:     "pod",
    price:        12.99,
    rating:       4.6,
    reviewCount:  521,
    image:        "https://images.unsplash.com/photo-1519181245277-cffeb6f82e0b?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "10 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Cuban Leaf", "Earthy", "Smooth"],
  },

  /* ── Pods — Menthol ───────────────────────────────────────── */
  {
    slug:         "arctic-blast-pod",
    name:         "Arctic Blast",
    tagline:      "Intense ice menthol",
    category:     "pod",
    price:        12.99,
    rating:       4.9,
    reviewCount:  1456,
    image:        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "Top Seller",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Menthol", "Ice", "Intense"],
  },
  {
    slug:         "polar-mint-pod",
    name:         "Polar Mint",
    tagline:      "Smooth spearmint coolness",
    category:     "pod",
    price:        12.99,
    rating:       4.7,
    reviewCount:  688,
    image:        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "10 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Spearmint", "Cool", "Refreshing"],
  },
  {
    slug:         "icy-watermelon-pod",
    name:         "Icy Watermelon",
    tagline:      "Sweet watermelon, cool finish",
    category:     "pod",
    price:        12.99,
    rating:       4.8,
    reviewCount:  912,
    image:        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Watermelon", "Ice", "Sweet"],
  },

  /* ── Pods — Fruity ────────────────────────────────────────── */
  {
    slug:         "mango-sunrise-pod",
    name:         "Mango Sunrise",
    tagline:      "Tropical ripe mango",
    category:     "pod",
    price:        12.99,
    rating:       4.9,
    reviewCount:  1283,
    image:        "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "Flavour of the Month",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Mango", "Tropical", "Sweet"],
  },
  {
    slug:         "strawberry-fields-pod",
    name:         "Strawberry Fields",
    tagline:      "Fresh, sun-ripened strawberry",
    category:     "pod",
    price:        12.99,
    rating:       4.8,
    reviewCount:  976,
    image:        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Strawberry", "Fresh", "Berry"],
  },
  {
    slug:         "peach-frost-pod",
    name:         "Peach Frost",
    tagline:      "Stone fruit with cool finish",
    category:     "pod",
    price:        12.99,
    rating:       4.7,
    reviewCount:  743,
    image:        "https://images.unsplash.com/photo-1511806754518-53bada35f930?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "10 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Peach", "Stone Fruit", "Cool"],
  },
  {
    slug:         "blackcurrant-rush-pod",
    name:         "Blackcurrant Rush",
    tagline:      "Bold, dark berry burst",
    category:     "pod",
    price:        12.99,
    rating:       4.8,
    reviewCount:  867,
    image:        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "20 mg/mL",
    vgPg:         "50/50",
    capacity:     "2 mL",
    compatibleWith: ["nova-bar", "nova-cube"],
    flavorProfile: ["Blackcurrant", "Dark Berry", "Bold"],
  },

  /* ── E-Liquids — Tobacco ──────────────────────────────────── */
  {
    slug:         "dark-tobacco-eliquid",
    name:         "Dark Tobacco Reserve",
    tagline:      "Complex, full-bodied legacy",
    category:     "eliquid",
    price:        9.99,
    originalPrice: 12.99,
    rating:       4.8,
    reviewCount:  441,
    image:        "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "On Sale",
    nicotine:     "6 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Dark Tobacco", "Walnut", "Complex"],
  },
  {
    slug:         "virginia-blend-eliquid",
    name:         "Virginia Blend",
    tagline:      "Light, smooth tobacco",
    category:     "eliquid",
    price:        9.99,
    rating:       4.6,
    reviewCount:  312,
    image:        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "3 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Virginia Leaf", "Light", "Smooth"],
  },

  /* ── E-Liquids — Menthol ──────────────────────────────────── */
  {
    slug:         "arctic-menthol-eliquid",
    name:         "Arctic Menthol",
    tagline:      "Pure, intense coolness",
    category:     "eliquid",
    price:        9.99,
    rating:       4.7,
    reviewCount:  388,
    image:        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "6 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Menthol", "Ice", "Pure"],
  },
  {
    slug:         "spearmint-breeze-eliquid",
    name:         "Spearmint Breeze",
    tagline:      "Soft, refreshing mint",
    category:     "eliquid",
    price:        9.99,
    originalPrice: 11.99,
    rating:       4.7,
    reviewCount:  297,
    image:        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "On Sale",
    nicotine:     "3 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Spearmint", "Herbal", "Soft"],
  },

  /* ── E-Liquids — Fruity ───────────────────────────────────── */
  {
    slug:         "mango-passion-eliquid",
    name:         "Mango & Passion",
    tagline:      "Sun-drenched tropical blend",
    category:     "eliquid",
    price:        9.99,
    rating:       4.9,
    reviewCount:  502,
    image:        "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&h=800&auto=format&fit=crop&q=80",
    tag:          "Top Rated",
    nicotine:     "3 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Mango", "Passion Fruit", "Tropical"],
  },
  {
    slug:         "strawberry-lemon-eliquid",
    name:         "Strawberry Lemon",
    tagline:      "Tangy summer zing",
    category:     "eliquid",
    price:        9.99,
    rating:       4.8,
    reviewCount:  467,
    image:        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "6 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Strawberry", "Lemon", "Citrus"],
  },
  {
    slug:         "blueberry-ice-eliquid",
    name:         "Blueberry Ice",
    tagline:      "Cool berry sensation",
    category:     "eliquid",
    price:        9.99,
    rating:       4.7,
    reviewCount:  389,
    image:        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "3 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Blueberry", "Ice", "Berry"],
  },
  {
    slug:         "peach-raspberry-eliquid",
    name:         "Peach & Raspberry",
    tagline:      "Summer stone fruit medley",
    category:     "eliquid",
    price:        9.99,
    rating:       4.8,
    reviewCount:  421,
    image:        "https://images.unsplash.com/photo-1511806754518-53bada35f930?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine:     "6 mg/mL",
    vgPg:         "70/30",
    capacity:     "10 mL",
    compatibleWith: ["nova-flow", "nova-apex"],
    flavorProfile: ["Peach", "Raspberry", "Stone Fruit"],
  },
];

/* ── Utility helpers ─────────────────────────────────────────── */

export function getByCategory(cat: ProductCategory) {
  return products.filter(p => p.category === cat);
}

export function getBySlug(slug: string) {
  return products.find(p => p.slug === slug) ?? null;
}

export function getCompatibleConsumables(deviceSlug: string) {
  return products.filter(p => p.compatibleWith?.includes(deviceSlug));
}

export function getCompatibleDevices(consumableSlug: string) {
  const consumable = products.find(p => p.slug === consumableSlug);
  if (!consumable?.compatibleWith?.length) return [];
  return products.filter(p => consumable.compatibleWith!.includes(p.slug));
}

export function getDevices() {
  return products.filter(p => p.category === "device");
}

export function getPodDevices() {
  return products.filter(p => p.category === "device" && p.deviceKind === "pod-device");
}

export function getRefillDevices() {
  return products.filter(p => p.category === "device" && p.deviceKind === "refill-device");
}

/* ── Flavour sub-category lookup (pods + e-liquids) ─────────── */

export type FlavorCategory = "tobacco" | "menthol" | "fruity";

export const flavorCategories: Record<string, FlavorCategory> = {
  "virginia-gold-pod":       "tobacco",
  "dark-reserve-pod":        "tobacco",
  "cuban-blend-pod":         "tobacco",
  "arctic-blast-pod":        "menthol",
  "polar-mint-pod":          "menthol",
  "icy-watermelon-pod":      "menthol",
  "mango-sunrise-pod":       "fruity",
  "strawberry-fields-pod":   "fruity",
  "peach-frost-pod":         "fruity",
  "blackcurrant-rush-pod":   "fruity",
  "dark-tobacco-eliquid":    "tobacco",
  "virginia-blend-eliquid":  "tobacco",
  "arctic-menthol-eliquid":  "menthol",
  "spearmint-breeze-eliquid":"menthol",
  "mango-passion-eliquid":   "fruity",
  "strawberry-lemon-eliquid":"fruity",
  "blueberry-ice-eliquid":   "fruity",
  "peach-raspberry-eliquid": "fruity",
};

/* ── Static category metadata ────────────────────────────────── */

export const categoryMeta: Record<string, { title: string; description: string }> = {
  devices:  { title: "Devices",    description: "Four rechargeable devices — two pod systems and two open refill systems." },
  pods:     { title: "Pods",       description: "10 pre-filled pod flavours. Tobacco, menthol and fruity — compatible with Nova Bar & Nova Cube." },
  eliquids: { title: "E-Liquids",  description: "8 high-VG e-liquids for open refill systems. Compatible with Nova Flow & Nova Apex." },
};

/* ── Persona-tailored category copy ─────────────────────────── */

export const categoryPersonaMeta: Record<string, Record<string, string>> = {
  expert: {
    devices:  "Resistance, wattage, and battery data for every device. Two pod systems, two open refill systems — all rechargeable.",
    pods:     "50/50 VG/PG salt-nicotine pods. Consistent coil performance across Nova Bar and Nova Cube.",
    eliquids: "70/30 high-VG formulations for sub-ohm and restricted-DTL setups. Compatible with Nova Flow and Nova Apex.",
  },
  explorer: {
    devices:  "Find the device that fits your style. Sleek bar or compact cube — both unlock the full flavour range.",
    pods:     "10 flavours to explore. Tobacco classics, icy menthols, and tropical fruits — swap whenever the mood changes.",
    eliquids: "Bigger clouds, bolder taste. 8 premium e-liquid blends for your open refill system.",
  },
  saver: {
    devices:  "Refillable systems save up to 60% per puff vs disposables. Pod devices offer a low entry price.",
    pods:     "Pre-filled pods at £12.99 each. Buy 3 and save 15% — no wasted liquid, no mess.",
    eliquids: "10 mL bottles at £9.99. Refilling costs a fraction of pre-filled pods. Save more every bottle.",
  },
};

/* ── Persona-curated featured product slugs ──────────────────── */

export const personaFeatured: Record<string, { devices: string[]; pods: string[]; eliquids: string[] }> = {
  expert: {
    devices:  ["nova-apex", "nova-cube", "nova-flow", "nova-bar"],
    pods:     ["dark-reserve-pod", "virginia-gold-pod", "arctic-blast-pod", "polar-mint-pod"],
    eliquids: ["dark-tobacco-eliquid", "arctic-menthol-eliquid", "virginia-blend-eliquid", "spearmint-breeze-eliquid"],
  },
  explorer: {
    devices:  ["nova-cube", "nova-bar", "nova-flow", "nova-apex"],
    pods:     ["mango-sunrise-pod", "blackcurrant-rush-pod", "icy-watermelon-pod", "strawberry-fields-pod", "peach-frost-pod"],
    eliquids: ["mango-passion-eliquid", "strawberry-lemon-eliquid", "blueberry-ice-eliquid", "peach-raspberry-eliquid"],
  },
  saver: {
    devices:  ["nova-bar", "nova-flow", "nova-cube", "nova-apex"],
    pods:     ["arctic-blast-pod", "dark-reserve-pod", "mango-sunrise-pod", "virginia-gold-pod"],
    eliquids: ["dark-tobacco-eliquid", "spearmint-breeze-eliquid", "mango-passion-eliquid", "strawberry-lemon-eliquid"],
  },
};
