"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag, Check, ChevronLeft, Heart, Star,
  Zap, Package, Shield, AlertTriangle, Tag, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { bundlesByPersona, type Bundle } from "@/lib/bundles";
import { cn } from "@/lib/utils";

/* ── Accent classes ── */
const accentCls = {
  expert:    { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",   badge: "bg-nova-green text-nova-dark",  hl: "border-nova-green/20 bg-nova-green/[0.05]",   check: "text-nova-green",  tag: "bg-nova-green text-nova-dark"  },
  explorer:  { text: "text-nova-violet", border: "border-nova-violet/30", btn: "bg-nova-violet hover:bg-nova-violet/90 text-white",     badge: "bg-nova-violet text-white",     hl: "border-nova-violet/20 bg-nova-violet/[0.05]", check: "text-nova-violet", tag: "bg-nova-violet text-white"    },
  saver:     { text: "text-nova-coral",  border: "border-nova-coral/30",  btn: "bg-nova-coral hover:bg-nova-coral/90 text-white",       badge: "bg-nova-coral text-white",      hl: "border-nova-coral/20 bg-nova-coral/[0.05]",   check: "text-nova-coral",  tag: "bg-nova-coral text-white"     },
  universal: { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",   badge: "bg-nova-green text-nova-dark",  hl: "border-nova-green/20 bg-nova-green/[0.05]",   check: "text-nova-green",  tag: "bg-nova-green text-nova-dark" },
};

function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 18 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.45, ease: "easeOut" as const },
  };
}

/* ── Related bundle card (compact) ── */
function RelatedCard({ bundle, persona }: { bundle: Bundle; persona: string }) {
  const cls = accentCls[persona as keyof typeof accentCls];
  const savePct = Math.round(((bundle.originalPrice - bundle.bundlePrice) / bundle.originalPrice) * 100);

  return (
    <Link href={`/bundles/${bundle.id}`} className="group block">
      <div className={cn(
        "rounded-xl border overflow-hidden transition-all duration-300",
        "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.04]"
      )}>
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={bundle.image} alt={bundle.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/80 to-transparent" />
          <div className="absolute bottom-2 right-2">
            <span className={cn("text-lg font-black", cls.text)}>£{bundle.bundlePrice.toFixed(2)}</span>
          </div>
          <div className="absolute top-2 left-2">
            <Badge className="bg-nova-dark/80 text-nova-light border border-white/10 text-xs font-semibold">
              Save {savePct}%
            </Badge>
          </div>
        </div>
        <div className="p-3">
          <p className="font-semibold text-nova-light text-sm leading-tight group-hover:opacity-80 transition-opacity">{bundle.name}</p>
          <p className="text-xs text-nova-light mt-0.5">{bundle.tagline}</p>
        </div>
      </div>
    </Link>
  );
}

interface Props {
  bundle: Bundle;
}

export function BundleDetailPage({ bundle }: Props) {
  const { persona } = usePersona();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const cls = accentCls[persona];
  const savings = bundle.originalPrice - bundle.bundlePrice;
  const savePct = Math.round((savings / bundle.originalPrice) * 100);

  /* Related = other bundles for current persona (excluding this one) */
  const related = (bundlesByPersona[persona] ?? []).filter(b => b.id !== bundle.id).slice(0, 3);

  function handleAdd() {
    setAdded(true);
    addItem({
      id:         bundle.id,
      name:       bundle.name,
      sku:        `NVB-${bundle.id.toUpperCase().slice(0, 8)}`,
      flavor:     bundle.tagline,
      price:      bundle.bundlePrice * qty,
      quantity:   qty,
      image:      bundle.image,
      vgRatio:    "70/30",
      resistance: "Various",
    });
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-16">

      {/* ── Breadcrumb ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 text-xs text-nova-light"
      >
        <Link href="/" className="hover:opacity-70 transition-opacity">Home</Link>
        <span>/</span>
        <Link href="/bundles" className="hover:opacity-70 transition-opacity">Bundles</Link>
        <span>/</span>
        <span>{bundle.name}</span>
      </motion.div>

      {/* ── Main grid ── */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* Left — image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="sticky top-24 space-y-4"
        >
          <div className={cn(
            "relative aspect-square rounded-2xl overflow-hidden border",
            cls.border,
            "bg-white/[0.02]"
          )}>
            <Image src={bundle.image} alt={bundle.name} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/50 to-transparent" />

            {/* Tag badge */}
            {bundle.tag && (
              <div className="absolute top-4 left-4">
                <Badge className={cn("font-bold text-sm px-3 py-1", cls.tag)}>{bundle.tag}</Badge>
              </div>
            )}

            {/* Save chip */}
            <div className="absolute top-4 right-4">
              <span className={cn("text-sm font-black rounded-xl px-3 py-1.5 block", cls.badge)}>
                Save {savePct}%
              </span>
            </div>

            {/* Trust badges at bottom */}
            <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
              {(bundle.trustBadges ?? []).slice(0, 2).map(t => (
                <Badge key={t} className="bg-white/10 backdrop-blur-sm border border-white/15 text-nova-light text-xs font-medium">
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          {/* Trust badges row */}
          {bundle.trustBadges && bundle.trustBadges.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {bundle.trustBadges.slice(2).map(t => (
                <Badge key={t} variant="outline" className="border-white/[0.08] text-nova-light text-xs font-normal">{t}</Badge>
              ))}
            </div>
          )}

          {/* Expert: spec panel */}
          {persona === "expert" && bundle.specsNote && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={cn("rounded-xl border px-4 py-4 space-y-1.5", cls.hl)}
            >
              <p className={cn("text-xs font-semibold uppercase tracking-wider mb-2", cls.text)}>Technical Specifications</p>
              <p className="text-xs text-nova-light leading-relaxed">{bundle.specsNote}</p>
            </motion.div>
          )}
        </motion.div>

        {/* Right — info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-7"
        >
          {/* Title */}
          <div className="space-y-2">
            <Badge className={cn("font-bold text-xs", cls.badge)}>Bundle</Badge>
            <h1 className="text-4xl font-bold text-nova-light">{bundle.name}</h1>
            <p className={cn("font-medium", cls.text)}>{bundle.tagline}</p>
          </div>

          {/* Rating (static for bundles) */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("w-4 h-4", i < 4 ? "fill-nova-coral text-nova-coral" : "text-nova-light")} />
              ))}
            </div>
            <span className="text-sm text-nova-light">4.8 · 312 reviews</span>
          </div>

          {/* Price block */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-nova-light">£{bundle.bundlePrice.toFixed(2)}</span>
            <span className="text-nova-light text-lg line-through">£{bundle.originalPrice.toFixed(2)}</span>
            <span className={cn("text-sm font-bold rounded-full px-2.5 py-0.5", cls.badge)}>
              Save £{savings.toFixed(2)}
            </span>
          </div>

          {/* Description */}
          <p className="text-nova-light text-sm leading-relaxed">{bundle.description}</p>

          {/* What's included */}
          <div className={cn("rounded-xl border overflow-hidden", cls.border)}>
            <div className={cn("px-4 py-2.5 border-b", cls.hl, "border-inherit")}>
              <p className={cn("text-xs font-semibold uppercase tracking-wider", cls.text)}>
                <Package className="w-3.5 h-3.5 inline-block mr-1.5 mb-0.5" />
                What's included ({bundle.items.length} items)
              </p>
            </div>
            <div className="divide-y divide-white/[0.05]">
              {bundle.items.map(item => (
                <div key={item.name} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors">
                  <Check className={cn("w-3.5 h-3.5 shrink-0", cls.check)} />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-nova-light">{item.name}</span>
                    <span className="text-xs text-nova-light ml-2">— {item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why it works highlight */}
          <div className={cn("rounded-xl border px-4 py-3.5 flex gap-3", cls.hl)}>
            <Zap className={cn("w-4 h-4 shrink-0 mt-0.5", cls.text)} />
            <div>
              <p className={cn("text-xs font-semibold mb-1", cls.text)}>Why it works</p>
              <p className="text-xs text-nova-light leading-relaxed">{bundle.highlight}</p>
            </div>
          </div>

          {/* Explorer: flavour note */}
          {persona === "explorer" && bundle.flavourNote && (
            <motion.div
              {...fadeUp(0.15)}
              className={cn("rounded-xl border px-4 py-3.5", cls.hl)}
            >
              <p className={cn("text-xs font-semibold mb-1.5", cls.text)}>Flavour journey</p>
              <p className="text-xs text-nova-light leading-relaxed">{bundle.flavourNote}</p>
            </motion.div>
          )}

          {/* Saver: cost-per-puff breakdown */}
          {persona === "saver" && bundle.savingsNote && (
            <motion.div
              {...fadeUp(0.15)}
              className={cn("rounded-xl border px-4 py-3.5", cls.hl)}
            >
              <p className={cn("text-xs font-semibold mb-1.5 flex items-center gap-1.5", cls.text)}>
                <Tag className="w-3.5 h-3.5" />
                Value breakdown
              </p>
              <p className="text-xs text-nova-light leading-relaxed">{bundle.savingsNote}</p>
            </motion.div>
          )}

          {/* Universal: compact specs + highlight */}
          {persona === "universal" && bundle.specsNote && (
            <motion.div
              {...fadeUp(0.15)}
              className={cn("rounded-xl border px-4 py-3.5", cls.hl)}
            >
              <p className={cn("text-xs font-semibold mb-1.5", cls.text)}>Technical precision</p>
              <p className="text-xs text-nova-light leading-relaxed">{bundle.specsNote}</p>
            </motion.div>
          )}

          {/* Expert: compatibility alert */}
          {persona === "expert" && (
            <div className="rounded-xl border border-nova-coral/30 bg-nova-coral/[0.07] px-4 py-3 flex gap-3">
              <AlertTriangle className="w-4 h-4 text-nova-coral shrink-0 mt-0.5" />
              <p className="text-xs text-nova-light leading-snug">
                All liquids in this bundle are matched to the included device. Do not mix with incompatible coil resistances or wattage ranges.
              </p>
            </div>
          )}

          {/* Qty + CTA */}
          <div className="flex gap-3 items-center">
            <div className="inline-flex items-center rounded-full border border-white/[0.12] overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-white/[0.06] transition-colors">
                <span className="text-nova-light text-sm">−</span>
              </button>
              <span className="w-9 text-center text-sm font-medium text-white select-none">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-4 py-3 hover:bg-white/[0.06] transition-colors">
                <span className="text-nova-light text-sm">+</span>
              </button>
            </div>
            <Button
              onClick={handleAdd}
              className={cn("flex-1 font-semibold rounded-full h-12 gap-2 text-sm", cls.btn)}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added to Cart ✓" : `Add Bundle — £${(bundle.bundlePrice * qty).toFixed(2)}`}
            </Button>
            <button
              onClick={() => setWishlisted(w => !w)}
              className={cn(
                "p-3.5 rounded-full border transition-all",
                wishlisted ? `${cls.border} ${cls.text}` : "border-white/10 text-nova-light hover:border-white/25"
              )}
            >
              <Heart className={cn("w-4 h-4", wishlisted && "fill-current")} />
            </button>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap gap-2">
            {["Free Delivery", "30-Day Returns", "Pre-matched"].map(t => (
              <Badge key={t} variant="outline" className="border-white/[0.08] text-nova-light text-xs font-normal">
                {t}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Persona-specific content section ── */}
      {persona === "expert" && bundle.specsNote && (
        <motion.div {...fadeUp(0.2)} className={cn("rounded-2xl border p-6 space-y-4", cls.hl)}>
          <div className="flex items-center gap-2">
            <Shield className={cn("w-4 h-4", cls.text)} />
            <h2 className={cn("font-bold text-sm uppercase tracking-widest", cls.text)}>Full Technical Compatibility Report</h2>
          </div>
          <p className="text-sm text-nova-light leading-relaxed">{bundle.specsNote}</p>
          <div className="grid grid-cols-3 gap-4 pt-2">
            {[
              { v: "98.2%",   l: "Coil Efficiency"  },
              { v: "< 20ms",  l: "Ramp Latency"     },
              { v: "±0.5°C",  l: "Temp Stability"   },
            ].map(({ v, l }) => (
              <div key={l} className="text-center">
                <p className={cn("font-black text-2xl", cls.text)}>{v}</p>
                <p className="text-xs text-nova-light mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {persona === "explorer" && bundle.flavourNote && (
        <motion.div {...fadeUp(0.2)} className={cn("rounded-2xl border p-6 space-y-4", cls.hl)}>
          <h2 className={cn("font-bold text-lg", cls.text)}>The Flavour Journey</h2>
          <p className="text-sm text-nova-light leading-relaxed">{bundle.flavourNote}</p>
        </motion.div>
      )}

      {persona === "saver" && bundle.savingsNote && (
        <motion.div {...fadeUp(0.2)} className={cn("rounded-2xl border p-6 space-y-4", cls.hl)}>
          <div className="flex items-center gap-2">
            <Tag className={cn("w-4 h-4", cls.text)} />
            <h2 className={cn("font-bold text-lg", cls.text)}>The Numbers</h2>
          </div>
          <p className="text-sm text-nova-light leading-relaxed">{bundle.savingsNote}</p>
        </motion.div>
      )}

      {/* ── Related bundles ── */}
      {related.length > 0 && (
        <motion.div {...fadeUp(0.25)} className="space-y-6">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-nova-light">Other bundles you might like</h2>
            <Link href="/bundles" className={cn("text-sm font-medium hover:opacity-75 transition-opacity flex items-center gap-1", cls.text)}>
              All bundles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map(b => (
              <RelatedCard key={b.id} bundle={b} persona={persona} />
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Back link ── */}
      <Link
        href="/bundles"
        className="inline-flex items-center gap-2 text-sm text-nova-light hover:text-nova-green transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Bundles
      </Link>
    </div>
  );
}
