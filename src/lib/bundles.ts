export interface BundleItem {
  name: string;
  detail: string;
}

export interface Bundle {
  id: string;
  name: string;
  tagline: string;
  tag?: string;
  image: string;
  items: BundleItem[];
  originalPrice: number;
  bundlePrice: number;
  highlight: string;
  hot?: boolean;
  persona: "expert" | "explorer" | "saver";
  /* Extended detail-page fields */
  description: string;
  specsNote?: string;       // expert: coil/wattage breakdown
  flavourNote?: string;     // explorer: sensory narrative
  savingsNote?: string;     // saver: cost-per-puff breakdown
  trustBadges: string[];
}

export const expertBundles: Bundle[] = [
  {
    id:           "expert-apex-kit",
    persona:      "expert",
    name:         "Sub-Ohm Master Kit",
    tagline:      "Optimal 0.3Ω performance with high-VG liquid trio",
    tag:          "Best Performance",
    image:        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Apex",             detail: "0.3Ω · 20–80W · 1,800 mAh" },
      { name: "Dark Tobacco Reserve",  detail: "6 mg/mL · 70/30 · 10 mL"   },
      { name: "Virginia Blend",        detail: "3 mg/mL · 70/30 · 10 mL"   },
      { name: "Arctic Menthol",        detail: "6 mg/mL · 70/30 · 10 mL"   },
    ],
    originalPrice: 119.96,
    bundlePrice:   99.99,
    highlight:     "0.3Ω mesh coil paired with 70/30 high-VG for maximum flavour density and cloud output",
    hot:           true,
    description:   "The Sub-Ohm Master Kit pairs Nova's flagship mesh-coil device with three precision-matched 70/30 high-VG liquids. Every element is chosen for technical synergy — the Apex's 0.3Ω coil runs optimally at 40–60W where the high-VG viscosity fully saturates the wick without degradation. Three flavour profiles cover the full spectrum: rich tobacco, light tobacco, and cooling menthol.",
    specsNote:     "Apex operates at 20–80W variable; recommended 40–60W with 70/30 VG/PG. Mesh coil rated ≥1.5M puffs. Battery: 1,800 mAh with USB-C fast charge (0–80% in 45 min). All three liquids: 70/30 VG/PG, TPD-compliant 10 mL bottles.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "SGS Lab Tested", "CE & RoHS"],
  },
  {
    id:           "expert-flow-setup",
    persona:      "expert",
    name:         "Restricted-DTL Setup",
    tagline:      "Balanced airflow and nicotine for the precision vaper",
    image:        "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Flow",           detail: "0.6Ω · 15–25W · 1,200 mAh" },
      { name: "Spearmint Breeze",    detail: "3 mg/mL · 70/30 · 10 mL"   },
      { name: "Mango & Passion",     detail: "3 mg/mL · 70/30 · 10 mL"   },
      { name: "Blueberry Ice",       detail: "3 mg/mL · 70/30 · 10 mL"   },
    ],
    originalPrice: 84.96,
    bundlePrice:   69.99,
    highlight:     "0.6Ω at 15–25W: optimal wicking rate for 70/30 viscosity without coil degradation",
    description:   "The Restricted-DTL Setup delivers the intermediate vaper's ideal: enough airflow for cloud production with enough restriction for flavour concentration. The Nova Flow's 0.6Ω coil at 15–25W is the exact sweet spot for 70/30 liquids — viscosity is thin enough for fast wicking, dense enough for flavour output. Three distinct liquid profiles round out the kit.",
    specsNote:     "Flow operates at 15–25W; optimal at 20W with 70/30. Coil resistance: 0.6Ω kanthal. Airflow: 3-slot adjustable top airflow. Battery: 1,200 mAh. Liquids: 70/30 VG/PG, 3 mg/mL, 10 mL TPD bottles.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "CE & RoHS"],
  },
  {
    id:           "expert-cube-pack",
    persona:      "expert",
    name:         "Pod System Pro Pack",
    tagline:      "Salt-nic efficiency with a calibrated pod device",
    image:        "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Cube",         detail: "0.8Ω · 12–20W · 1,000 mAh" },
      { name: "Dark Reserve × 2",  detail: "20 mg/mL · 50/50 · 2 mL"    },
      { name: "Virginia Gold × 2", detail: "20 mg/mL · 50/50 · 2 mL"    },
      { name: "Arctic Blast",      detail: "20 mg/mL · 50/50 · 2 mL"    },
    ],
    originalPrice: 96.95,
    bundlePrice:   79.99,
    highlight:     "0.8Ω coil at 12–20W: salt-nic sweet spot. 50/50 VG/PG ensures consistent wicking across all pods",
    description:   "The Pod System Pro Pack is engineered for the discerning salt-nicotine user. The Nova Cube's 0.8Ω coil at 12–20W delivers the tight, warm draw that makes salt-nic hit efficiently — high nicotine satisfaction without excess wattage. The 50/50 VG/PG formula is ideal for the Cube's wicking architecture. Five pods across tobacco and menthol cover a full week of use.",
    specsNote:     "Cube operates at 12–20W; auto-draw activated. Coil: 0.8Ω ceramic-cotton composite. Leak protection: positive pressure pod seal. Pod capacity: 2 mL per pod, 5 pods included. Liquids: 50/50 VG/PG, 20 mg/mL nicotine salt, TPD-compliant.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "SGS Lab Tested", "MHRA Registered"],
  },
];

export const explorerBundles: Bundle[] = [
  {
    id:           "explorer-discovery",
    persona:      "explorer",
    name:         "Flavour Discovery Set",
    tagline:      "One device. Five worlds of taste.",
    tag:          "Most Popular",
    image:        "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Cube",          detail: "Adjustable box-mod pod"    },
      { name: "Mango Sunrise",      detail: "Tropical ripe mango"       },
      { name: "Strawberry Fields",  detail: "Sun-ripened strawberry"    },
      { name: "Arctic Blast",       detail: "Intense ice menthol"       },
      { name: "Blackcurrant Rush",  detail: "Bold dark berry burst"     },
    ],
    originalPrice: 96.95,
    bundlePrice:   79.99,
    highlight:     "Switch flavours instantly — no cleaning, no waiting. Five distinct taste profiles in one kit",
    hot:           true,
    description:   "The Flavour Discovery Set is built for the curious vaper. One compact pod device, five completely different flavour experiences — from the sun-drenched sweetness of Mango Sunrise to the sharp, icy clarity of Arctic Blast and the deep, dark fruit of Blackcurrant Rush. Swap pods in seconds. No cleaning, no priming, no waiting.",
    flavourNote:   "Mango Sunrise opens with ripe tropical sweetness and fades into a light coconut finish. Strawberry Fields is jam-forward with a clean, natural exit. Arctic Blast delivers sharp eucalyptus-menthol with a lingering cool. Blackcurrant Rush is bold, almost tart, with dark berry depth. Together they span sweet, sour, cool, and earthy — a complete palate exploration.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "SGS Lab Tested"],
  },
  {
    id:           "explorer-tropical",
    persona:      "explorer",
    name:         "Tropical Escape",
    tagline:      "Bigger clouds, bolder tropics",
    image:        "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Flow",        detail: "Top-fill open system"     },
      { name: "Mango & Passion",  detail: "Sun-drenched tropical"    },
      { name: "Strawberry Lemon", detail: "Tangy summer zing"        },
      { name: "Peach & Raspberry",detail: "Stone fruit medley"       },
    ],
    originalPrice: 84.96,
    bundlePrice:   69.99,
    highlight:     "High-VG formula amplifies fruit notes. Open refill system means you're never stuck with one flavour",
    description:   "The Tropical Escape brings the open-system refill experience to the world of fruit-forward flavours. High-VG formulas carry fruit terpenes further and linger longer on the exhale. The Nova Flow's top-fill design lets you switch between these three tropical liquids in moments — no mess, no residual flavour crossover.",
    flavourNote:   "Mango & Passion opens with ripe mango and builds into floral passion fruit on the exhale. Strawberry Lemon balances jammy sweetness with sharp citrus brightness — perfect for warm afternoons. Peach & Raspberry is layered, starting with stone fruit warmth and finishing with a tangy berry note. All three are high-VG for maximum vapour and flavour intensity.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "CE & RoHS"],
  },
  {
    id:           "explorer-sampler",
    persona:      "explorer",
    name:         "All-Day Sampler",
    tagline:      "A flavour for every mood, all day long",
    image:        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Bar",          detail: "Slim, draw-activated"        },
      { name: "Virginia Gold",     detail: "Light honeyed tobacco"       },
      { name: "Arctic Blast",      detail: "Ice menthol"                 },
      { name: "Mango Sunrise",     detail: "Tropical ripe mango"         },
      { name: "Peach Frost",       detail: "Stone fruit with cool finish"},
    ],
    originalPrice: 76.95,
    bundlePrice:   62.99,
    highlight:     "Morning tobacco, afternoon menthol, evening fruit — one compact device for every part of your day",
    description:   "The All-Day Sampler maps your day in flavour. Virginia Gold's light, honeyed tobacco is the natural morning companion. Arctic Blast's sharp ice menthol carries you through the afternoon — refreshing and clean. As the day winds down, Mango Sunrise and Peach Frost bring sweetness and warmth. One ultra-slim draw-activated device for all four moods.",
    flavourNote:   "Virginia Gold: delicate light tobacco with a subtle honeyed sweetness — never harsh, always smooth. Arctic Blast: sharp eucalyptus-menthol with a crystalline icy finish. Mango Sunrise: ripe, full tropical sweetness with a clean exhale. Peach Frost: sun-ripened peach softened by a cool menthol finish. Four distinct sensory moments, one device.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "SGS Lab Tested"],
  },
];

export const saverBundles: Bundle[] = [
  {
    id:           "saver-starter",
    persona:      "saver",
    name:         "Starter Bundle",
    tagline:      "Everything you need. Nothing you don't.",
    tag:          "Best Entry",
    image:        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Bar",     detail: "Pod device — lowest entry cost"  },
      { name: "Arctic Blast", detail: "Top-selling flavour"             },
      { name: "Virginia Gold",detail: "Classic tobacco starter"         },
      { name: "Polar Mint",   detail: "Smooth spearmint"                },
    ],
    originalPrice: 63.96,
    bundlePrice:   49.99,
    highlight:     "Est. 1,800 puffs · ≈ £0.028/puff — vs £0.10/puff for disposables",
    hot:           true,
    description:   "The Starter Bundle is the most cost-effective entry into Nova's ecosystem. One compact device, three proven flavours — Arctic Blast (our best-seller), Virginia Gold, and Polar Mint. All the hardware you need, none of the premium mark-up. Refill, save, repeat.",
    savingsNote:   "Nova Bar + 3 pods: £49.99. Individual prices: Bar £22.99 + pods 3 × £13.99 = £63.96. You save £13.97 (22% off). Pod lifespan: ≈600 puffs each = 1,800 puffs total = ≈£0.028/puff. Compared to a £6 disposable at 600 puffs: £0.10/puff — 3.6× more expensive per puff.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "30-Day Returns"],
  },
  {
    id:           "saver-refill-economy",
    persona:      "saver",
    name:         "Refill Economy Pack",
    tagline:      "Cut your monthly spend by up to 60%",
    image:        "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Flow",            detail: "Open refill device"          },
      { name: "Dark Tobacco Reserve", detail: "10 mL — 1,800+ puffs"       },
      { name: "Spearmint Breeze",     detail: "10 mL — 1,800+ puffs"        },
      { name: "Mango & Passion",      detail: "10 mL — 1,800+ puffs"        },
      { name: "Blueberry Ice",        detail: "10 mL — 1,800+ puffs"        },
    ],
    originalPrice: 94.95,
    bundlePrice:   74.99,
    highlight:     "40 mL total supply · ≈ 7,200 puffs covered · ≈ £0.019/puff — the lowest cost-per-puff in the range",
    description:   "The Refill Economy Pack is the smart long-term play. Four 10 mL bottles give you 7,200+ puffs of coverage — that's roughly a full month at average usage. The Nova Flow's top-fill design means zero waste: no partially-used pods thrown away, just fill and go. At £0.019/puff this is the lowest cost-per-puff in the entire range.",
    savingsNote:   "Bundle: £74.99. Buying separately: Flow £34.99 + 4 × £14.99 = £94.95. You save £19.96 (21% off). 40 mL total = ≈7,200 puffs at 180 puffs/mL = ≈£0.019/puff. Vs disposables at £0.10/puff: you save 81% cost-per-puff. Monthly coverage for a moderate user (≈8,000 puffs/month): this kit covers ~90% of your month.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "Free Delivery", "30-Day Returns"],
  },
  {
    id:           "saver-pod-multipack",
    persona:      "saver",
    name:         "Pod Multipack Deal",
    tagline:      "Stock up and save more per pod",
    image:        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Arctic Blast × 2",    detail: "Best-selling menthol"    },
      { name: "Dark Reserve",        detail: "Rich tobacco"            },
      { name: "Mango Sunrise",       detail: "Tropical favourite"      },
      { name: "Strawberry Fields",   detail: "Fan favourite fruity"    },
    ],
    originalPrice: 64.95,
    bundlePrice:   49.99,
    highlight:     "5 pods · 3,000+ puffs covered · no device cost · mix tobacco, menthol and fruity in one order",
    description:   "The Pod Multipack Deal is for existing Nova device owners who want to stock up smartly. Five pods across four flavour profiles — all covered in one order at a price that beats buying them individually. Mix tobacco, menthol, and fruity. Double up on Arctic Blast (our best-seller) because you'll want the extra.",
    savingsNote:   "5 pods at bundle price: £49.99. Individual: 5 × £12.99 = £64.95. You save £14.96 (23% off). 5 pods = ≈3,000 puffs = ≈£0.017/puff. No device required — pure consumable saving. Best value per pod in the entire range.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "Free Delivery"],
  },
  {
    id:           "saver-ultimate",
    persona:      "saver",
    name:         "Ultimate Value Kit",
    tagline:      "The flagship at a bundle price you won't find elsewhere",
    image:        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=800&auto=format&fit=crop&q=80",
    items: [
      { name: "Nova Apex",            detail: "Flagship refill device"     },
      { name: "Dark Tobacco Reserve", detail: "10 mL"                     },
      { name: "Spearmint Breeze",     detail: "10 mL"                      },
      { name: "Mango & Passion",      detail: "10 mL"                      },
      { name: "Peach & Raspberry",    detail: "10 mL"                      },
    ],
    originalPrice: 129.95,
    bundlePrice:   104.99,
    highlight:     "40 mL supply with the best device in the range · ≈ £0.018/puff — best long-term value in the store",
    description:   "The Ultimate Value Kit pairs the Nova Apex — our highest-spec refill device — with a full month's supply of four premium 70/30 liquids. Buying the Apex alone costs more than this entire kit once you factor in the liquid saving. Over 12 months this bundle saves you £300+ versus buying liquid by the bottle individually.",
    savingsNote:   "Bundle: £104.99. Buying separately: Apex £69.99 + 4 × £14.99 = £129.95. You save £24.96 (19% off). 40 mL = ≈7,200 puffs = ≈£0.018/puff — the absolute best long-term cost in the range. At average usage: 12 months of refills saves £200+ vs buying 4-bottle packs monthly at full price.",
    trustBadges:   ["ISO 9001:2015", "TPD Article 20", "SGS Lab Tested", "CE & RoHS", "Free Delivery"],
  },
];

export const allBundles: Bundle[] = [
  ...expertBundles,
  ...explorerBundles,
  ...saverBundles,
];

export const bundlesByPersona: Record<string, Bundle[]> = {
  expert:    expertBundles,
  explorer:  explorerBundles,
  saver:     saverBundles,
  universal: [...expertBundles.slice(0, 2), explorerBundles[0]],
};

export function getBundleById(id: string): Bundle | undefined {
  return allBundles.find(b => b.id === id);
}
