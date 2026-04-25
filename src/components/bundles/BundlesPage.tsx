"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Package, Zap, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { bundlesByPersona, type Bundle } from "@/lib/bundles";
import { cn } from "@/lib/utils";

/* ── Accent classes ──────────────────────────────────────────── */
const accentCls = {
  expert:    { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",  badge: "bg-nova-green text-nova-dark",  highlight: "border-nova-green/20 bg-nova-green/[0.05]",  check: "text-nova-green"  },
  explorer:  { text: "text-nova-violet", border: "border-nova-violet/30", btn: "bg-nova-violet hover:bg-nova-violet/90 text-white",    badge: "bg-nova-violet text-white",     highlight: "border-nova-violet/20 bg-nova-violet/[0.05]", check: "text-nova-violet" },
  saver:     { text: "text-nova-coral",  border: "border-nova-coral/30",  btn: "bg-nova-coral hover:bg-nova-coral/90 text-white",      badge: "bg-nova-coral text-white",      highlight: "border-nova-coral/20 bg-nova-coral/[0.05]",   check: "text-nova-coral"  },
  universal: { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",  badge: "bg-nova-green text-nova-dark",  highlight: "border-nova-green/20 bg-nova-green/[0.05]",  check: "text-nova-green"  },
};

/* ── Persona header content ──────────────────────────────────── */
const heroContent = {
  expert: {
    eyebrow: "Performance Bundles",
    heading: "The smartest setup, pre-configured",
    sub:     "Every bundle is specced for compatibility — coil resistance, VG/PG ratio, and wattage all matched for optimal performance.",
  },
  explorer: {
    eyebrow: "Curated Collections",
    heading: "Discover your perfect setup",
    sub:     "Handpicked devices and flavours that work together. Start a journey — switch whenever inspiration strikes.",
  },
  saver: {
    eyebrow: "Value Bundles",
    heading: "Pay less. Vape more.",
    sub:     "Every bundle undercuts buying individual items. We've done the maths so you don't have to.",
  },
  universal: {
    eyebrow: "Precision Collections",
    heading: "Engineered to feel extraordinary",
    sub:     "Every bundle is built on technical compatibility and chosen for sensory impact — precision and atmosphere in one kit.",
  },
};

function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 18 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.45, ease: "easeOut" as const },
  };
}

/* ── Bundle Card ─────────────────────────────────────────────── */
function BundleCard({ bundle, persona, index }: { bundle: Bundle; persona: string; index: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const cls = accentCls[persona as keyof typeof accentCls];
  const savings = bundle.originalPrice - bundle.bundlePrice;
  const savePct = Math.round((savings / bundle.originalPrice) * 100);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    setAdded(true);
    addItem({
      id:         bundle.id,
      name:       bundle.name,
      sku:        `NVB-${bundle.id.toUpperCase().slice(0, 8)}`,
      flavor:     bundle.tagline,
      price:      bundle.bundlePrice,
      quantity:   1,
      image:      bundle.image,
      vgRatio:    "70/30",
      resistance: "Various",
    });
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <motion.div
      {...fadeUp(0.1 + index * 0.08)}
      className={cn(
        "rounded-2xl border overflow-hidden transition-all duration-300",
        bundle.hot
          ? cn(cls.border, "bg-white/[0.02] hover:bg-white/[0.04]")
          : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14]"
      )}
    >
      {/* Image */}
      <Link href={`/bundles/${bundle.id}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={bundle.image}
            alt={bundle.name}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/80 via-nova-dark/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {bundle.tag && (
              <Badge className={cn("font-bold text-xs", cls.badge)}>
                {bundle.tag}
              </Badge>
            )}
            <Badge className="bg-nova-dark/80 text-nova-light border border-white/10 font-semibold text-xs">
              Save {savePct}%
            </Badge>
          </div>

          {/* Price overlay */}
          <div className="absolute bottom-3 right-3 text-right">
            <p className={cn("text-2xl font-black", cls.text)}>£{bundle.bundlePrice.toFixed(2)}</p>
            <p className="text-nova-light text-xs line-through">£{bundle.originalPrice.toFixed(2)}</p>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <Link href={`/bundles/${bundle.id}`}>
            <h3 className="font-bold text-nova-light text-lg leading-tight hover:opacity-80 transition-opacity">{bundle.name}</h3>
          </Link>
          <p className="text-nova-light text-sm mt-1">{bundle.tagline}</p>
        </div>

        {/* Items included */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-nova-light mb-2">Includes</p>
          {bundle.items.map(item => (
            <div key={item.name} className="flex items-start gap-2">
              <Check className={cn("w-3 h-3 shrink-0 mt-0.5", cls.check)} />
              <div>
                <span className="text-xs font-medium text-nova-light">{item.name}</span>
                <span className="text-xs text-nova-light ml-1">— {item.detail}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Persona-specific highlight */}
        <div className={cn("rounded-xl border px-3.5 py-2.5 text-xs text-nova-light leading-snug", cls.highlight)}>
          <span className={cn("font-semibold", cls.text)}>Why it works: </span>
          {bundle.highlight}
        </div>

        {/* CTAs */}
        <div className="flex gap-2 pt-1">
          <Button
            onClick={handleAdd}
            className={cn("flex-1 font-semibold rounded-full h-10 gap-2 text-sm", cls.btn)}
          >
            <ShoppingBag className="w-4 h-4" />
            {added ? "Added to Cart ✓" : `Add Bundle — £${bundle.bundlePrice.toFixed(2)}`}
          </Button>
          <Link href={`/bundles/${bundle.id}`}>
            <Button
              variant="outline"
              className={cn("rounded-full h-10 px-4 text-sm font-semibold border bg-transparent hover:opacity-80", cls.border, cls.text)}
            >
              View →
            </Button>
          </Link>
        </div>

        {/* Savings callout */}
        <p className="text-center text-xs text-nova-light">
          You save <span className={cn("font-bold", cls.text)}>£{savings.toFixed(2)}</span> vs buying separately
        </p>
      </div>
    </motion.div>
  );
}

/* ── Main component ──────────────────────────────────────────── */
export function BundlesPage() {
  const { persona, metadata } = usePersona();
  const cls = accentCls[persona];
  const hero = heroContent[persona];
  const bundles = bundlesByPersona[persona];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-14">

      {/* ── Hero ── */}
      <motion.div
        key={persona}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        <p className={cn("text-xs font-semibold uppercase tracking-[0.3em]", cls.text)}>
          Nova Vapes · {hero.eyebrow}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-nova-light leading-tight">
          {hero.heading}
        </h1>
        <p className="text-nova-light max-w-xl">{hero.sub}</p>

        {/* Persona motivation badge */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={cn("font-semibold text-xs px-3 py-1 gap-1.5", cls.badge)}>
            <Zap className="w-3 h-3" />
            {metadata.title}: {metadata.motivation}
          </Badge>
          <span className="text-xs text-nova-light italic">"{metadata.driver}"</span>
        </div>
      </motion.div>

      {/* ── Evaluation criteria bar ── */}
      <motion.div
        {...fadeUp(0.1)}
        className={cn(
          "rounded-2xl border px-6 py-4 flex flex-wrap gap-x-6 gap-y-2",
          cls.highlight
        )}
      >
        <p className={cn("text-xs font-semibold uppercase tracking-wider w-full mb-1", cls.text)}>
          What matters to you
        </p>
        {metadata.evaluationCriteria.map(c => (
          <div key={c} className="flex items-center gap-1.5">
            <Check className={cn("w-3.5 h-3.5", cls.check)} />
            <span className="text-xs text-nova-light">{c}</span>
          </div>
        ))}
      </motion.div>

      {/* ── Bundles grid ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={persona}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {bundles.map((bundle, i) => (
            <BundleCard key={bundle.id} bundle={bundle} persona={persona} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* ── How bundles work ── */}
      <motion.div {...fadeUp(0.3)} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: Package,      label: "Pre-matched",    body: "Every bundle is curated for compatibility — no guesswork." },
          { icon: Zap,          label: "Instant saving",  body: `Save up to 23% vs buying ${persona === "expert" ? "components" : persona === "explorer" ? "items" : "products"} separately.` },
          { icon: ChevronRight, label: "Free delivery",   body: "All bundles qualify for free next-day delivery." },
        ].map(({ icon: Icon, label, body }) => (
          <div key={label} className="space-y-2">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mx-auto", cls.highlight)}>
              <Icon className={cn("w-4 h-4", cls.text)} />
            </div>
            <p className="font-semibold text-nova-light text-sm">{label}</p>
            <p className="text-xs text-nova-light">{body}</p>
          </div>
        ))}
      </motion.div>

      {/* ── Emotional trigger footer ── */}
      <motion.div {...fadeUp(0.35)} className="text-center space-y-2 pb-4">
        <p className={cn("text-2xl font-bold", cls.text)}>{metadata.emotionalTrigger}</p>
        <p className="text-nova-light text-sm">{metadata.roleOfPlatform}</p>
      </motion.div>
    </div>
  );
}
