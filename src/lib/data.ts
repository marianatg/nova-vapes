export type ProductCategory = "device" | "pod" | "eliquid";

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
  /* technical */
  resistance?: string;
  wattage?: string;
  battery?: string;
  puffs?: number;
  capacity?: string;
  nicotine?: string;
  vgPg?: string;
  /* compatibility */
  compatibleWith?: string[];   /* slugs of devices this consumable fits */
  consumableType?: "pod" | "eliquid";
}

export const products: Product[] = [
  /* ── Devices ── */
  {
    slug: "nova-apex-pro",
    name: "Nova Apex Pro",
    tagline: "Flagship performance",
    category: "device",
    price: 49.99,
    rating: 4.9,
    reviewCount: 2418,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&auto=format&fit=crop&q=80",
    tag: "Bestseller",
    resistance: "0.8 Ω",
    wattage: "12–18 W",
    battery: "1,100 mAh",
    puffs: 3500,
    capacity: "8.5 mL",
    consumableType: "pod",
  },
  {
    slug: "nova-pro-plus",
    name: "Nova Pro+",
    tagline: "Beyond the horizon",
    category: "device",
    price: 64.99,
    rating: 4.9,
    reviewCount: 831,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    tag: "New",
    resistance: "0.5 Ω",
    wattage: "18–30 W",
    battery: "1,500 mAh",
    puffs: 5000,
    capacity: "12 mL",
    consumableType: "eliquid",
  },
  {
    slug: "nova-slim",
    name: "Nova Slim",
    tagline: "Form meets function",
    category: "device",
    price: 39.99,
    rating: 4.8,
    reviewCount: 1203,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&auto=format&fit=crop&q=80",
    resistance: "1.2 Ω",
    wattage: "8–12 W",
    battery: "800 mAh",
    puffs: 2000,
    capacity: "5 mL",
    consumableType: "pod",
  },
  {
    slug: "nova-lite",
    name: "Nova Lite",
    tagline: "Everyday elegance",
    category: "device",
    price: 29.99,
    rating: 4.7,
    reviewCount: 2156,
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    resistance: "1.5 Ω",
    wattage: "6–10 W",
    battery: "650 mAh",
    puffs: 1500,
    capacity: "3 mL",
    consumableType: "pod",
  },

  /* ── Pod Cartridges (Apex Pro + Slim + Lite compatible) ── */
  {
    slug: "cedarwood-mint-pod",
    name: "Cedarwood Mint",
    tagline: "Grounding forest clarity",
    category: "pod",
    price: 12.99,
    rating: 4.9,
    reviewCount: 987,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&auto=format&fit=crop&q=80",
    tag: "Fan Favourite",
    nicotine: "20 mg/mL",
    vgPg: "50/50",
    capacity: "2 mL",
    compatibleWith: ["nova-apex-pro", "nova-slim", "nova-lite"],
  },
  {
    slug: "plum-bergamot-pod",
    name: "Plum Bergamot",
    tagline: "Dark citrus mystique",
    category: "pod",
    price: 12.99,
    rating: 4.8,
    reviewCount: 743,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&auto=format&fit=crop&q=80",
    tag: "Flavour of the Month",
    nicotine: "20 mg/mL",
    vgPg: "50/50",
    capacity: "2 mL",
    compatibleWith: ["nova-apex-pro", "nova-slim", "nova-lite"],
  },
  {
    slug: "crisp-alpine-pod",
    name: "Crisp Alpine",
    tagline: "Snow-pure clarity",
    category: "pod",
    price: 12.99,
    rating: 4.7,
    reviewCount: 612,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine: "10 mg/mL",
    vgPg: "50/50",
    capacity: "2 mL",
    compatibleWith: ["nova-apex-pro", "nova-slim", "nova-lite"],
  },
  {
    slug: "amber-citrus-pod",
    name: "Amber Citrus",
    tagline: "Sunrise warmth",
    category: "pod",
    price: 12.99,
    rating: 4.6,
    reviewCount: 529,
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine: "20 mg/mL",
    vgPg: "50/50",
    capacity: "2 mL",
    compatibleWith: ["nova-apex-pro", "nova-slim", "nova-lite"],
  },

  /* ── E-Liquids (Pro+ compatible — refillable) ── */
  {
    slug: "dark-tobacco-eliquid",
    name: "Dark Tobacco",
    tagline: "Complex legacy",
    category: "eliquid",
    price: 9.99,
    rating: 4.8,
    reviewCount: 441,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine: "6 mg/mL",
    vgPg: "70/30",
    capacity: "10 mL",
    compatibleWith: ["nova-pro-plus"],
  },
  {
    slug: "cedarwood-mint-eliquid",
    name: "Cedarwood Mint 70/30",
    tagline: "Grounding — high VG",
    category: "eliquid",
    price: 9.99,
    rating: 4.7,
    reviewCount: 388,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine: "3 mg/mL",
    vgPg: "70/30",
    capacity: "10 mL",
    compatibleWith: ["nova-pro-plus"],
  },
  {
    slug: "plum-bergamot-eliquid",
    name: "Plum Bergamot 70/30",
    tagline: "Dark citrus — high VG",
    category: "eliquid",
    price: 9.99,
    rating: 4.9,
    reviewCount: 502,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    tag: "Top Rated",
    nicotine: "6 mg/mL",
    vgPg: "70/30",
    capacity: "10 mL",
    compatibleWith: ["nova-pro-plus"],
  },
  {
    slug: "crisp-alpine-eliquid",
    name: "Crisp Alpine 70/30",
    tagline: "Snow-pure — high VG",
    category: "eliquid",
    price: 9.99,
    rating: 4.6,
    reviewCount: 297,
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    nicotine: "3 mg/mL",
    vgPg: "70/30",
    capacity: "10 mL",
    compatibleWith: ["nova-pro-plus"],
  },
];

export function getByCategory(cat: ProductCategory) {
  return products.filter(p => p.category === cat);
}

export function getBySlug(slug: string) {
  return products.find(p => p.slug === slug) ?? null;
}

export function getCompatibleConsumables(deviceSlug: string) {
  return products.filter(p =>
    p.compatibleWith?.includes(deviceSlug)
  );
}

export const categoryMeta: Record<string, { title: string; description: string }> = {
  devices:   { title: "Devices",     description: "Hardware engineered for the discerning vaper." },
  pods:      { title: "Pod Packs",   description: "Pre-filled flavour pods. Snap in, draw, repeat." },
  eliquids:  { title: "E-Liquids",   description: "High-VG formulations for refillable systems." },
};
