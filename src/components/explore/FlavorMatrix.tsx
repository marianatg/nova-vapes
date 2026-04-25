"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { products, flavorCategories, type FlavorCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

// ── Axis: x = Fresh(−1) → Warm(+1) | y = Dark(−1) → Sweet(+1) ──
const POSITIONS: Record<string, { x: number; y: number }> = {
  // Menthol — Fresh quadrant (left)
  "arctic-blast-pod":         { x: -0.82, y: -0.08 },
  "arctic-menthol-eliquid":   { x: -0.76, y: -0.03 },
  "polar-mint-pod":           { x: -0.65, y:  0.22 },
  "spearmint-breeze-eliquid": { x: -0.52, y:  0.28 },
  // Fresh-Sweet (fruit with ice/citrus)
  "blueberry-ice-eliquid":    { x: -0.38, y:  0.52 },
  "icy-watermelon-pod":       { x: -0.30, y:  0.68 },
  "strawberry-lemon-eliquid": { x: -0.16, y:  0.62 },
  // Sweet Fruity — centre
  "blackcurrant-rush-pod":    { x: -0.05, y:  0.42 },
  "strawberry-fields-pod":    { x:  0.14, y:  0.67 },
  "peach-frost-pod":          { x:  0.30, y:  0.57 },
  "peach-raspberry-eliquid":  { x:  0.24, y:  0.72 },
  "mango-sunrise-pod":        { x:  0.40, y:  0.76 },
  "mango-passion-eliquid":    { x:  0.48, y:  0.83 },
  // Tobacco — Warm quadrant (right)
  "virginia-gold-pod":        { x:  0.62, y: -0.18 },
  "virginia-blend-eliquid":   { x:  0.57, y: -0.26 },
  "cuban-blend-pod":          { x:  0.72, y: -0.50 },
  "dark-reserve-pod":         { x:  0.80, y: -0.74 },
  "dark-tobacco-eliquid":     { x:  0.86, y: -0.84 },
};

const DOT_CLS: Record<FlavorCategory, string> = {
  menthol: "bg-[#5abfb0] ring-[#5abfb0]/30",
  fruity:  "bg-[#FF7B7D] ring-[#FF7B7D]/30",
  tobacco: "bg-[#c4934a] ring-[#c4934a]/30",
};

const TAG_CLS: Record<FlavorCategory, string> = {
  menthol: "text-[#5abfb0] bg-[#5abfb0]/15",
  fruity:  "text-[#FF7B7D] bg-[#FF7B7D]/15",
  tobacco: "text-[#c4934a] bg-[#c4934a]/15",
};

const CATEGORY_LABEL: Record<FlavorCategory, string> = {
  menthol: "Menthol",
  fruity:  "Fruity",
  tobacco: "Tobacco",
};

// Slugs that are in the matrix
const matrixSlugs = Object.keys(POSITIONS);
const matrixProducts = matrixSlugs
  .map(slug => products.find(p => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => p !== undefined);

interface HoverCard {
  slug: string;
  popupSide: "left" | "right"; // which side to open the popup
  popupVert: "above" | "below";
}

export function FlavorMatrix() {
  const [hovered, setHovered] = useState<HoverCard | null>(null);

  const hoveredProduct = hovered
    ? matrixProducts.find(p => p.slug === hovered.slug) ?? null
    : null;

  function handleEnter(slug: string, x: number, y: number) {
    setHovered({
      slug,
      popupSide: x > 0.4 ? "left" : "right",
      popupVert: y < -0.5 ? "below" : "above",
    });
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-nova-violet mb-2">
          Flavour Matrix
        </p>
        <h2 className="text-3xl font-bold text-white">Plot your palate.</h2>
        <p className="text-nova-light/60 text-sm mt-1.5 max-w-lg">
          Every flavour mapped by character. Hover to explore — click to shop.
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 flex-wrap">
        {(["menthol", "fruity", "tobacco"] as FlavorCategory[]).map(cat => (
          <div key={cat} className="flex items-center gap-2">
            <span className={cn("w-3 h-3 rounded-full", DOT_CLS[cat])} />
            <span className="text-xs text-nova-light/60">{CATEGORY_LABEL[cat]}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 ml-2">
          <span className="w-3 h-3 rounded-full border-2 border-white/30" />
          <span className="text-xs text-nova-light/60">Pod</span>
          <span className="w-3 h-3 rounded border border-white/30 ml-2" />
          <span className="text-xs text-nova-light/60">E-Liquid</span>
        </div>
      </div>

      {/* Matrix */}
      <div
        className="relative w-full rounded-2xl overflow-visible"
        style={{ height: 560 }}
      >
        {/* Quadrant background tints */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.07]">
          {/* top-left: Fresh + Sweet */}
          <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#0a1a18]" />
          {/* top-right: Warm + Sweet */}
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#1a1208]" />
          {/* bottom-left: Fresh + Dark */}
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#080e0d]" />
          {/* bottom-right: Warm + Dark */}
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#100a04]" />
        </div>

        {/* Axis lines */}
        <div className="absolute inset-0 pointer-events-none">
          {/* vertical centre */}
          <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/[0.08]" />
          {/* horizontal centre */}
          <div className="absolute left-0 right-0 top-1/2 h-px bg-white/[0.08]" />
        </div>

        {/* Axis labels */}
        {/* Top: SWEET */}
        <span className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 pointer-events-none">
          Sweet
        </span>
        {/* Bottom: DARK */}
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 pointer-events-none">
          Dark
        </span>
        {/* Left: FRESH */}
        <span className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 pointer-events-none">
          Fresh
        </span>
        {/* Right: WARM */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 pointer-events-none">
          Warm
        </span>

        {/* Flavour dots — Link is the positioned root so hover and click use the same element */}
        {matrixProducts.map(product => {
          const pos = POSITIONS[product.slug];
          if (!pos) return null;
          const cat = flavorCategories[product.slug] as FlavorCategory | undefined;
          if (!cat) return null;

          const leftPct  = ((pos.x + 1) / 2) * 100;
          const topPct   = ((1 - pos.y) / 2) * 100;
          const isActive = hovered?.slug === product.slug;
          const isPod    = product.category === "pod";

          return (
            <Link
              key={product.slug}
              href={`/product/${product.slug}`}
              aria-label={product.name}
              className="absolute flex flex-col items-center"
              style={{
                left: `${leftPct}%`,
                top:  `${topPct}%`,
                transform: "translate(-50%, -50%)",
                zIndex: isActive ? 20 : 10,
              }}
              onMouseEnter={() => handleEnter(product.slug, pos.x, pos.y)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Dot */}
              <motion.div
                whileHover={{ scale: 1.5 }}
                transition={{ type: "spring", damping: 18, stiffness: 400 }}
                className={cn(
                  "ring-2 shrink-0",
                  DOT_CLS[cat],
                  isPod ? "w-5 h-5 rounded-full" : "w-5 h-5 rounded-sm rotate-45"
                )}
              />

              {/* Flavour name label */}
              <span className="mt-2 text-[9px] text-white/35 whitespace-nowrap pointer-events-none leading-none">
                {product.name.split(" ").slice(0, 2).join(" ")}
              </span>

              {/* Hover popup */}
              <AnimatePresence>
                {isActive && hoveredProduct && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className={cn(
                      "absolute z-30 w-52 rounded-xl border border-white/[0.1] bg-[#0d150d]/95 backdrop-blur-md shadow-2xl overflow-hidden",
                      hovered.popupVert === "above"
                        ? "bottom-[calc(100%+16px)]"
                        : "top-[calc(100%+16px)]",
                      hovered.popupSide === "right"
                        ? "left-0"
                        : "right-0"
                    )}
                    style={{ pointerEvents: "none" }}
                  >
                    {/* Product image */}
                    <div className="relative h-28 w-full overflow-hidden">
                      <Image
                        src={hoveredProduct.image}
                        alt={hoveredProduct.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d150d]/80 to-transparent" />
                      {cat && (
                        <span
                          className={cn(
                            "absolute bottom-2 left-2 text-[10px] font-bold uppercase tracking-wider rounded px-2 py-0.5",
                            TAG_CLS[cat]
                          )}
                        >
                          {CATEGORY_LABEL[cat]}
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 text-[10px] text-white/40">
                        {isPod ? "Pod" : "E-Liquid"}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="p-3 space-y-1.5">
                      <p className="font-bold text-white text-sm leading-tight">
                        {hoveredProduct.name}
                      </p>
                      <p className="text-white/55 text-xs leading-snug">
                        {hoveredProduct.tagline}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-nova-violet font-semibold text-sm">
                          £{hoveredProduct.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-nova-violet text-nova-violet" />
                          <span className="text-white/50 text-xs">{hoveredProduct.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </div>

      {/* Tap-to-explore hint on small screens */}
      <p className="text-xs text-white/25 text-center md:hidden">
        Tap a dot to explore the flavour
      </p>
    </section>
  );
}
