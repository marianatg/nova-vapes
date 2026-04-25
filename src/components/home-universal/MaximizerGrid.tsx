"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Tag, ChevronRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { usePersona } from "@/context/PersonaContext";
import { products, personaFeatured, type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const BUNDLE_NUDGE: Record<string, string> = {
  device:  "Bundle with consumables → save up to 23%",
  pod:     "Buy 3 pods → save 15%",
  eliquid: "Buy 3 bottles → save 15%",
};

/* Floating premium card — border neon accent, shadow-xl, whileHover lift */
function ValueCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const savePct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    setAdded(true);
    addItem({
      id:         product.slug,
      name:       product.name,
      sku:        `NVP-${product.slug.toUpperCase().slice(0, 8)}`,
      flavor:     product.tagline,
      price:      product.price,
      quantity:   1,
      image:      product.image,
      vgRatio:    product.vgPg ?? "50/50",
      resistance: product.resistance ?? "0.8 Ω",
    });
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Link href={`/product/${product.slug}`}>
      <motion.div
        layout
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        className={cn(
          "group cursor-pointer rounded-2xl overflow-hidden",
          "border border-nova-green/20 hover:border-nova-green",
          "bg-white/[0.02] shadow-xl shadow-black/20",
          "transition-colors duration-300"
        )}
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/80 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-nova-green/[0.10] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Tag badge */}
          {product.tag && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-nova-green text-nova-dark font-semibold text-xs">
                {product.tag}
              </Badge>
            </div>
          )}

          {/* Savings chip */}
          {savePct > 0 && (
            <div className="absolute top-3 right-3">
              <span className="bg-nova-green text-nova-dark font-black text-xs rounded-lg px-2 py-1 block">
                -{savePct}%
              </span>
            </div>
          )}

          {/* Hover CTA */}
          <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAdd}
              className="w-full rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold py-2.5 hover:bg-nova-green/30 transition-colors"
            >
              {added ? "Added ✓" : "Add to Collection"}
            </button>
          </div>
        </div>

        {/* Info — inside the card */}
        <div className="p-4 space-y-1.5">
          <div className="flex justify-between items-start gap-2">
            <p className="font-semibold text-nova-light text-sm leading-tight">{product.name}</p>
            <div className="text-right shrink-0">
              <p className="text-nova-green font-bold text-sm">£{product.price.toFixed(2)}</p>
              {product.originalPrice && (
                <p className="text-muted-foreground text-xs line-through">£{product.originalPrice.toFixed(2)}</p>
              )}
            </div>
          </div>
          <p className="text-xs text-muted-foreground italic leading-snug">{product.tagline}</p>
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-nova-green text-nova-green" />
              <span className="text-xs text-muted-foreground">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Tag className="w-2.5 h-2.5 text-nova-green" />
              {BUNDLE_NUDGE[product.category].split("→")[0].trim()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function MaximizerGrid() {
  const { metadata } = usePersona();

  const saverSlugs = [
    ...personaFeatured.saver.devices,
    ...personaFeatured.saver.pods.slice(0, 4),
    ...personaFeatured.saver.eliquids.slice(0, 2),
  ];
  const grid = saverSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is Product => p !== undefined);

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 space-y-8">

      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="flex items-end justify-between gap-4 flex-wrap"
      >
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-green">
            Smart Picks — Value-Optimised
          </p>
          <h2 className="text-4xl font-bold text-nova-light">
            The complete range,
            <br />
            curated for value.
          </h2>
          {/* Pulls driver + evaluationCriteria from universal metadata */}
          <p className="text-muted-foreground text-sm italic mt-1">
            "{metadata.driver}"
          </p>
          <p className="text-muted-foreground text-sm max-w-lg">
            {metadata.evaluationCriteria[0]} · {metadata.evaluationCriteria[2]}. Every product
            below is orderable individually or as a bundle — bundles save up to 23%.
          </p>
        </div>
        <Link
          href="/bundles"
          className="flex items-center gap-1.5 text-sm text-nova-green hover:text-nova-green/80 transition-colors font-semibold shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          View all bundles
          <ChevronRight className="w-4 h-4" />
        </Link>
      </motion.div>

      {/* ── Floating card grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {grid.map((product, i) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
          >
            <ValueCard product={product} />
          </motion.div>
        ))}
      </div>

      {/* ── Bundle save banner ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-nova-green/25 bg-nova-green/[0.06] px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <p className="font-bold text-nova-light">Bundle & Save — up to 23% off</p>
          <p className="text-muted-foreground text-sm">
            Pre-matched device + consumable kits. {metadata.emotionalTrigger}.
          </p>
        </div>
        <Link href="/bundles" className="shrink-0">
          <Button className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full px-7 gap-2">
            <Tag className="w-4 h-4" />
            Shop Bundles
          </Button>
        </Link>
      </motion.div>
    </section>
  );
}
