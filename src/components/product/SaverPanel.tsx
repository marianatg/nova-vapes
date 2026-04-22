"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PHOTOS } from "@/lib/unsplash";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const bundles = [
  {
    id: "starter",
    title: "Starter Pack",
    price: 49.99,
    original: 49.99,
    units: 1,
    tag: null as string | null,
    highlight: false,
    perks: ["1 × Nova Apex Pro", "2 × Flavour pods", "USB-C cable"],
  },
  {
    id: "duo",
    title: "Duo Bundle",
    price: 84.99,
    original: 99.98,
    units: 2,
    tag: "Save 15%",
    highlight: true,
    perks: ["2 × Nova Apex Pro", "6 × Flavour pods", "2 × USB-C cable", "Carry pouch"],
  },
  {
    id: "trio",
    title: "Squad Bundle",
    price: 109.99,
    original: 149.97,
    units: 3,
    tag: "Save 27%",
    highlight: false,
    perks: ["3 × Nova Apex Pro", "12 × Flavour pods", "3 × USB-C cable", "Carry pouch", "Priority support"],
  },
];

const TIERS = [
  { minUnits: 1, label: "No discount",  pct: 0  },
  { minUnits: 2, label: "10% off",       pct: 10 },
  { minUnits: 3, label: "15% off",       pct: 15 },
];

export function SaverPanel() {
  const { addItem } = useCart();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedBundle = bundles.find(b => b.id === selectedId);
  const selectedUnits = selectedBundle?.units ?? 0;

  const currentTierIdx = TIERS.reduce((best, t, i) =>
    selectedUnits >= t.minUnits ? i : best, 0
  );
  const nextTier = TIERS[currentTierIdx + 1] ?? null;
  const toNextTier = nextTier ? nextTier.minUnits - selectedUnits : 0;
  const progressPct = Math.min((selectedUnits / 3) * 100, 100);

  const handleAddBundle = (bundle: typeof bundles[0]) => {
    setSelectedId(bundle.id);
    addItem({
      id: bundle.id,
      name: bundle.title,
      sku: `NVP-BND-${bundle.units}`,
      flavor: "Multi-flavour selection",
      price: bundle.price,
      quantity: 1,
      image: PHOTOS.product,
      vgRatio: "70/30",
      resistance: "0.8 Ω",
    });
  };

  return (
    <motion.section
      key="saver"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="w-full max-w-6xl mx-auto px-6 py-16 space-y-12"
    >
      {/* ── Top banner ── */}
      <div className="relative rounded-2xl overflow-hidden border border-secondary/30 bg-gradient-to-r from-secondary/15 via-secondary/[0.07] to-transparent px-8 py-6 flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-1 space-y-2">
          <Badge className="bg-secondary text-secondary-foreground font-bold text-xs uppercase tracking-wider px-3 py-1">
            ⚡ Limited Offer — Ends Sunday
          </Badge>
          <h2 className="text-3xl font-bold text-white">
            More Nova, <span className="text-secondary">less spend.</span>
          </h2>
          <p className="text-nova-light/50 text-sm">
            Stock up and save — every bundle ships free, same day.
          </p>
        </div>
        <motion.div
          layoutId="product-image-frame"
          className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0 border border-secondary/30"
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
        >
          <Image src={PHOTOS.product} alt="Nova Apex Pro" fill className="object-cover" />
        </motion.div>
      </div>

      {/* ── Savings Meter ── */}
      <div className="rounded-2xl border border-secondary/25 bg-secondary/[0.06] p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-1">
              Savings Meter
            </p>
            <h3 className="text-lg font-bold text-white">
              {selectedId === null
                ? "Select a bundle to unlock savings"
                : selectedUnits >= 3
                  ? "Maximum savings unlocked! 🎉"
                  : `Add ${toNextTier} more unit${toNextTier > 1 ? "s" : ""} to save ${nextTier?.pct}%`}
            </h3>
          </div>

          <AnimatePresence mode="wait">
            {TIERS[currentTierIdx].pct > 0 && (
              <motion.div
                key={`tier-badge-${currentTierIdx}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="rounded-xl border border-secondary/40 bg-secondary/20 px-5 py-3 text-center"
              >
                <p className="text-2xl font-black text-secondary">{TIERS[currentTierIdx].pct}%</p>
                <p className="text-[10px] text-nova-light/40 uppercase tracking-wider mt-0.5">Discount Active</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress track */}
        <div className="space-y-2.5">
          <div className="relative h-3 bg-white/[0.07] rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-secondary/70 to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>

          {/* Tier markers */}
          <div className="flex justify-between">
            {TIERS.map((tier, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <motion.div
                  className={cn(
                    "w-2 h-2 rounded-full border-2 transition-colors duration-500",
                    selectedUnits >= tier.minUnits
                      ? "bg-secondary border-secondary"
                      : "bg-transparent border-white/20"
                  )}
                  animate={selectedUnits >= tier.minUnits ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.4 }}
                />
                <span className={cn(
                  "text-[10px] text-center transition-colors duration-300",
                  selectedUnits >= tier.minUnits ? "text-secondary font-semibold" : "text-nova-light/25"
                )}>
                  {tier.minUnits === 1 ? "1 unit" : `${tier.minUnits} units`}
                  {tier.pct > 0 && (
                    <span className="block">{tier.label}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Savings summary */}
        <AnimatePresence>
          {selectedBundle && TIERS[currentTierIdx].pct > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-secondary/20 pt-4 flex items-center justify-between"
            >
              <div className="text-sm text-nova-light/50">
                <span className="line-through mr-2">£{selectedBundle.original.toFixed(2)}</span>
                <span className="text-secondary font-semibold">You save £{(selectedBundle.original - selectedBundle.price).toFixed(2)}</span>
              </div>
              <p className="text-xl font-black text-white">£{selectedBundle.price.toFixed(2)}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Bundle cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bundles.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.45, ease: "easeOut" }}
          >
            <Card
              onClick={() => setSelectedId(b.id)}
              className={cn(
                "relative cursor-pointer transition-all duration-300 border",
                b.highlight
                  ? "border-secondary shadow-lg shadow-secondary/15 bg-gradient-to-b from-secondary/10 to-transparent"
                  : "border-white/[0.08] bg-white/[0.02]",
                selectedId === b.id && "ring-2 ring-secondary"
              )}
            >
              {b.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-secondary text-secondary-foreground font-bold text-xs px-4 py-1">
                    Best Value
                  </Badge>
                </div>
              )}
              <CardHeader className="pt-8 pb-4 space-y-1">
                <h3 className="font-bold text-lg text-white">{b.title}</h3>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">£{b.price.toFixed(2)}</span>
                  {b.tag && (
                    <span className="text-sm text-nova-light/30 line-through mb-0.5">
                      £{b.original.toFixed(2)}
                    </span>
                  )}
                </div>
                {b.tag && (
                  <Badge variant="secondary" className="w-fit bg-secondary/20 text-secondary border-secondary/30 text-xs font-semibold">
                    {b.tag}
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {b.perks.map(perk => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-nova-light/50">
                      <span className="w-4 h-4 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-[10px] font-bold shrink-0">
                        ✓
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={(e) => { e.stopPropagation(); handleAddBundle(b); }}
                  className={cn(
                    "w-full font-semibold rounded-full",
                    b.highlight
                      ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      : "border-white/10 hover:bg-white/[0.06] text-white"
                  )}
                  variant={b.highlight ? "default" : "outline"}
                >
                  {selectedId === b.id ? "Added to Cart ✓" : "Add Bundle to Cart"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* ── Trust row ── */}
      <div className="flex flex-wrap gap-6 justify-center pt-2 border-t border-white/[0.06]">
        {[
          "🚚  Free shipping on all orders",
          "↩  30-day hassle-free returns",
          "🔒  Secure checkout",
          "⭐  4.9 / 5 from 2,400+ reviews",
        ].map(item => (
          <span key={item} className="text-sm text-nova-light/30">{item}</span>
        ))}
      </div>
    </motion.section>
  );
}
