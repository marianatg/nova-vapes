"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { products, flavorCategories, type Product, type ProductCategory, type FlavorCategory } from "@/lib/data";
import { CategoryHero } from "./CategoryHero";
import { cn } from "@/lib/utils";

const slugToCategory: Record<string, ProductCategory> = {
  devices:  "device",
  pods:     "pod",
  eliquids: "eliquid",
};

type SortKey = "default" | "price-asc" | "price-desc" | "rating" | "savings";

const sortLabels: Record<string, string> = {
  default:     "Featured",
  "price-asc": "Price: Low → High",
  "price-desc":"Price: High → Low",
  rating:      "Top Rated",
  savings:     "Biggest Savings",
};

/* Per-persona default sort */
const personaDefaultSort: Record<string, SortKey> = {
  expert:    "rating",
  explorer:  "default",
  saver:     "savings",
  universal: "rating",
};

/* Persona accent colours */
const accent: Record<string, string> = {
  expert:    "nova-green",
  explorer:  "nova-violet",
  saver:     "nova-coral",
  universal: "nova-green",
};

/* Editorial card accent classes for explorer/universal — same layout, own color */
const editorialCls: Record<string, { overlay: string; badge: string; hoverBtn: string; price: string }> = {
  explorer:  { overlay: "bg-nova-violet/[0.12]", badge: "bg-nova-violet text-white",      hoverBtn: "hover:bg-nova-violet/30", price: "text-nova-violet" },
  universal: { overlay: "bg-nova-green/[0.12]",  badge: "bg-nova-green text-nova-dark",   hoverBtn: "hover:bg-nova-green/30",  price: "text-nova-green"  },
};

function sortProducts(items: Product[], key: SortKey): Product[] {
  const copy = [...items];
  if (key === "price-asc")  return copy.sort((a, b) => a.price - b.price);
  if (key === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (key === "rating")     return copy.sort((a, b) => b.rating - a.rating);
  if (key === "savings")    return copy.sort((a, b) =>
    ((b.originalPrice ?? b.price) - b.price) - ((a.originalPrice ?? a.price) - a.price)
  );
  return copy;
}

const FLAVOR_CAT_STYLE: Record<FlavorCategory, string> = {
  menthol: "bg-[#5abfb0]/15 text-[#5abfb0] border-[#5abfb0]/25",
  fruity:  "bg-[#FF7B7D]/15 text-[#FF7B7D] border-[#FF7B7D]/25",
  tobacco: "bg-[#c4934a]/15 text-[#c4934a] border-[#c4934a]/25",
};

function FlavorTags({ product }: { product: Product }) {
  const cat = flavorCategories[product.slug] as FlavorCategory | undefined;
  const profile = product.flavorProfile;
  if (!cat && !profile?.length) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {cat && (
        <span className={cn("text-[10px] font-semibold uppercase tracking-wide border rounded px-1.5 py-0.5", FLAVOR_CAT_STYLE[cat])}>
          {cat}
        </span>
      )}
      {profile?.map(note => (
        <span key={note} className="text-[10px] text-white/45 border border-white/10 bg-white/[0.04] rounded px-1.5 py-0.5">
          {note}
        </span>
      ))}
    </div>
  );
}

function ProductCard({ product, persona }: { product: Product; persona: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const col = accent[persona];

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    setAdded(true);
    addItem({
      id: product.slug,
      name: product.name,
      sku: `NVP-${product.slug.toUpperCase().slice(0, 8)}`,
      flavor: product.tagline,
      price: product.price,
      quantity: 1,
      image: product.image,
      vgRatio: product.vgPg ?? "50/50",
      resistance: product.resistance ?? "0.8 Ω",
    });
    setTimeout(() => setAdded(false), 2000);
  }

  /* Expert: compact data-table card */
  if (persona === "expert") {
    return (
      <Link href={`/product/${product.slug}`}>
        <motion.div
          layout
          className="group rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-nova-green/30 hover:bg-nova-green/[0.04] transition-all duration-300 p-4 flex gap-4 items-start cursor-pointer"
        >
          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-white text-sm leading-tight">{product.name}</p>
                <p className="text-xs text-nova-light mt-0.5">{product.tagline}</p>
              </div>
              <p className="text-nova-green font-bold text-sm shrink-0">£{product.price.toFixed(2)}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[product.resistance, product.wattage, product.battery, product.vgPg, product.nicotine]
                .filter(Boolean).map(v => (
                  <span key={v} className="text-xs font-mono border border-white/10 bg-white/[0.03] text-nova-light rounded px-1.5 py-0.5">
                    {v}
                  </span>
                ))}
            </div>
            {product.category !== "device" && <FlavorTags product={product} />}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-nova-coral text-nova-coral" />
                <span className="text-xs text-nova-light">{product.rating} · {product.reviewCount.toLocaleString()}</span>
              </div>
              <button
                onClick={handleAdd}
                className={cn(
                  "text-xs font-semibold rounded-full px-3 py-1 transition-all",
                  added
                    ? "bg-nova-green/20 text-nova-green"
                    : "border border-nova-green/30 text-nova-green hover:bg-nova-green/10"
                )}
              >
                {added ? "Added ✓" : "+ Cart"}
              </button>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  /* Explorer / Universal: tall editorial card — same layout, persona accent color */
  if (persona === "explorer" || persona === "universal") {
    const ec = editorialCls[persona];
    return (
      <Link href={`/product/${product.slug}`}>
        <motion.div layout className="group cursor-pointer">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/80 via-transparent to-transparent" />
            <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500", ec.overlay)} />
            {product.tag && (
              <div className="absolute top-3 left-3">
                <Badge className={cn("font-semibold text-xs", ec.badge)}>{product.tag}</Badge>
              </div>
            )}
            <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <button
                onClick={handleAdd}
                className={cn("w-full rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold py-2.5 transition-colors", ec.hoverBtn)}
              >
                {added ? "Added to Collection ✓" : "Add to Collection"}
              </button>
            </div>
          </div>
          <div className="space-y-1.5 px-1">
            <div className="flex justify-between items-start">
              <p className="font-semibold text-white text-sm leading-tight">{product.name}</p>
              <p className={cn("font-bold text-sm", ec.price)}>£{product.price.toFixed(2)}</p>
            </div>
            <p className="text-xs text-nova-light italic">{product.tagline}</p>
            {product.category !== "device" && <FlavorTags product={product} />}
            <div className="flex items-center gap-1 pt-0.5">
              <Star className="w-3 h-3 fill-nova-coral text-nova-coral" />
              <span className="text-xs text-nova-light">{product.rating}</span>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  /* Saver: deal-focused card with savings badge */
  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  return (
    <Link href={`/product/${product.slug}`}>
      <motion.div
        layout
        className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-nova-coral/30 transition-all duration-300 overflow-hidden cursor-pointer"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/70 to-transparent" />
          {product.tag && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-nova-coral text-white font-bold text-xs">{product.tag}</Badge>
            </div>
          )}
          {savings > 0 && (
            <div className="absolute top-3 right-3 bg-nova-coral text-white font-black text-xs rounded-lg px-2 py-1">
              Save £{savings.toFixed(2)}
            </div>
          )}
        </div>
        <div className="p-4 space-y-3">
          <div>
            <p className="font-bold text-white text-sm">{product.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-black text-nova-coral">£{product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-nova-light text-sm line-through">£{product.originalPrice.toFixed(2)}</span>
              )}
            </div>
          </div>
          {product.category !== "device" && <FlavorTags product={product} />}
          <button
            onClick={handleAdd}
            className={cn(
              "w-full rounded-full font-semibold text-xs h-9 border transition-all",
              added
                ? "border-nova-coral/50 bg-nova-coral/20 text-nova-coral"
                : "border-nova-coral/30 text-nova-coral hover:bg-nova-coral/10"
            )}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </motion.div>
    </Link>
  );
}

export function CategoryPage({ slug }: { slug: string }) {
  const { persona } = usePersona();
  const category = slugToCategory[slug];

  const [sort, setSort] = useState<SortKey>(personaDefaultSort[persona]);
  const [sortOpen, setSortOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const allInCategory = products.filter(p => p.category === category);

  /* ── Filter logic ── */
  const filtered = (() => {
    if (activeFilter === "all") return allInCategory;
    if (slug === "devices") {
      return allInCategory.filter(p => p.deviceKind === activeFilter);
    }
    return allInCategory.filter(p => flavorCategories[p.slug] === activeFilter);
  })();

  const items = sortProducts(filtered, sort);

  /* ── Count map for hero ── */
  const counts: Record<string, number> = { all: allInCategory.length };
  if (slug === "devices") {
    counts["pod-device"]    = allInCategory.filter(p => p.deviceKind === "pod-device").length;
    counts["refill-device"] = allInCategory.filter(p => p.deviceKind === "refill-device").length;
  } else {
    counts["tobacco"] = allInCategory.filter(p => flavorCategories[p.slug] === "tobacco").length;
    counts["menthol"] = allInCategory.filter(p => flavorCategories[p.slug] === "menthol").length;
    counts["fruity"]  = allInCategory.filter(p => flavorCategories[p.slug] === "fruity").length;
  }

  const colClass = {
    expert:    { text: "text-nova-green",  border: "border-nova-green/30",  bg: "bg-nova-green/10"  },
    explorer:  { text: "text-nova-violet", border: "border-nova-violet/30", bg: "bg-nova-violet/10" },
    saver:     { text: "text-nova-coral",  border: "border-nova-coral/30",  bg: "bg-nova-coral/10"  },
    universal: { text: "text-nova-green",  border: "border-nova-green/30",  bg: "bg-nova-green/10"  },
  }[persona]!;

  const gridClass = persona === "expert"
    ? "grid grid-cols-1 gap-3"
    : (persona === "explorer" || persona === "universal")
      ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6"
      : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5";

  return (
    <div className="space-y-0">

      {/* ── Interactive Hero ── */}
      <CategoryHero
        slug={slug}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">

      {/* ── Sort bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between gap-4 flex-wrap"
      >
        <p className="text-xs text-nova-light">{items.length} products</p>

        {/* Sort dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => setSortOpen(v => !v)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all",
              colClass.border, colClass.text, "hover:opacity-80"
            )}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {sortLabels[sort]}
            <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", sortOpen && "rotate-180")} />
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-48 rounded-xl border border-white/[0.08] bg-nova-dark/95 backdrop-blur-md shadow-xl z-20 overflow-hidden"
              >
                {(Object.keys(sortLabels) as SortKey[]).map(key => (
                  <button
                    key={key}
                    onClick={() => { setSort(key); setSortOpen(false); }}
                    className={cn(
                      "w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-white/[0.05]",
                      sort === key ? colClass.text + " font-semibold" : "text-nova-light"
                    )}
                  >
                    {sortLabels[key]}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Grid ── */}
      <motion.div layout className={gridClass}>
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
            >
              <ProductCard product={p} persona={persona} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {items.length === 0 && (
        <div className="text-center py-20 text-nova-light">
          <p className="text-lg font-semibold">No products in this category</p>
          <p className="text-sm mt-1 opacity-60">Try a different filter</p>
        </div>
      )}

      </div>
    </div>
  );
}
