"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tag, Zap, Package, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PHOTOS } from "@/lib/unsplash";
import { cn } from "@/lib/utils";
import { usePersona } from "@/context/PersonaContext";

/* ── Countdown ── */
function useCountdown(hours: number) {
  const [secs, setSecs] = useState(hours * 3600);
  useEffect(() => {
    const id = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(secs / 3600)).padStart(2, "0");
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return { h, m, s };
}

/* ── Deals ── */
const deals = [
  {
    id: "deal-apex",
    name: "Nova Apex Pro",
    original: 49.99,
    sale: 34.99,
    save: 30,
    tag: "Deal of the Day",
    img: PHOTOS.product,
    hot: true,
    costPerUse: "< £0.01 / puff · 3,500 puff coil rating",
  },
  {
    id: "deal-duo",
    name: "Duo Bundle",
    original: 99.98,
    sale: 84.99,
    save: 15,
    tag: "Save 15%",
    img: PHOTOS.explorer[0],
    hot: false,
    costPerUse: "£0.03 / puff · lasts ~10 days",
  },
  {
    id: "deal-squad",
    name: "Squad Bundle",
    original: 149.97,
    sale: 109.99,
    save: 27,
    tag: "Save 27%",
    img: PHOTOS.explorer[1],
    hot: false,
    costPerUse: "£0.02 / puff · lasts ~20 days",
  },
  {
    id: "deal-cedar",
    name: "Cedarwood Mint × 6",
    original: 77.94,
    sale: 59.99,
    save: 23,
    tag: "Pod Pack",
    img: PHOTOS.explorer[2],
    hot: false,
    costPerUse: "£0.02 / puff · lasts ~15 days",
  },
];

function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 20 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.45, ease: "easeOut" as const },
  };
}

function fadeIn(delay = 0) {
  return {
    initial:    { opacity: 0, y: 26 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.6, ease: "easeOut" as const },
  };
}

export function SaverHome() {
  const { addItem } = useCart();
  const { metadata } = usePersona(); // Hook initialized
  const { h, m, s } = useCountdown(9);
  const [added, setAdded] = useState<string | null>(null);

  function handleAdd(deal: typeof deals[0]) {
    setAdded(deal.id);
    addItem({
      id: deal.id,
      name: deal.name,
      sku: `NVP-${deal.id.toUpperCase()}`,
      flavor: "Multi-flavour selection",
      price: deal.sale,
      quantity: 1,
      image: deal.img,
      vgRatio: "70/30",
      resistance: "0.8 Ω",
    });
    setTimeout(() => setAdded(null), 2000);
  }

  return (
    <div className="w-full">

      {/* ── Full-bleed hero ── */}
      <div className="relative h-[85vh] min-h-[540px] overflow-hidden">
        {/* Ken Burns image */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <Image
            src={PHOTOS.saver}
            alt="Nova Vapes savings"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-nova-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-nova-coral/15 via-nova-dark/30 to-nova-dark" />

        {/* Copy — left-aligned, pinned to bottom */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 pb-14 max-w-3xl">
          <motion.p {...fadeIn(0)} className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-coral mb-4">
            {metadata.title} · Value Picks
          </motion.p>

          <motion.h1
            {...fadeIn(0.1)}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.0] tracking-[-0.04em]"
          >
            Save more.<br />
            <span className="text-nova-coral">Vape better.</span>
          </motion.h1>

          <motion.p {...fadeIn(0.2)} className="mt-5 text-nova-light text-base leading-relaxed max-w-xl italic">
            "{metadata.driver}"
          </motion.p>

          {/* Savings pill */}
          <motion.div {...fadeIn(0.25)} className="mt-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-nova-coral/15 border border-nova-coral/30 px-4 py-1.5">
              <Tag className="w-3.5 h-3.5 text-nova-coral shrink-0" />
              <span className="text-nova-coral font-semibold text-sm">Up to 29% off bundles today</span>
            </div>
          </motion.div>

          <motion.div {...fadeIn(0.3)} className="mt-7 flex gap-4 flex-wrap">
            <Link href="/bundles">
              <Button
                size="lg"
                className="bg-nova-coral hover:bg-nova-coral/90 text-white font-bold rounded-full px-8 gap-2"
              >
                <Tag className="w-4 h-4" />
                Shop Deals
              </Button>
            </Link>
            <Link href="/bundles">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 backdrop-blur-sm"
              >
                View Bundles
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Rest of content ── */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-14">

      {/* ── Deal of the Day banner ── */}
      <motion.div
        {...fadeUp(0)}
        className="rounded-2xl overflow-hidden border border-nova-coral/30 bg-gradient-to-r from-nova-coral/15 via-nova-coral/[0.07] to-transparent relative"
      >
        <div className="px-8 py-7 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <Badge className="bg-nova-coral text-white font-bold text-xs uppercase tracking-wider px-3 py-1 flex items-center gap-1.5">
                <Zap className="w-3 h-3" />
                {metadata.title} — {metadata.motivation}
              </Badge>
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                30% OFF<br />
                <span className="text-nova-coral">Nova Apex Pro</span>
              </h1>
              <p className="text-nova-light mt-2 italic">
                "{metadata.driver}"
              </p>
            </div>
            <Button
              onClick={() => handleAdd(deals[0])}
              className="bg-nova-coral hover:bg-nova-coral/90 text-white font-bold rounded-full px-8 h-11 gap-2"
            >
              <Tag className="w-4 h-4" />
              {added === deals[0].id ? "Added! ✓" : "Grab This Deal"}
            </Button>
          </div>

          {/* Countdown */}
          <div className="shrink-0 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-nova-coral mb-3">
              Offer expires in
            </p>
            <div className="flex gap-2 items-center">
              {[h, m, s].map((unit, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="rounded-xl border border-nova-coral/30 bg-nova-coral/10 w-14 h-14 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={unit}
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 12, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-2xl font-bold text-nova-coral tabular-nums block"
                      >
                        {unit}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  {i < 2 && <span className="text-nova-coral font-bold text-xl">:</span>}
                </div>
              ))}
            </div>
            <div className="flex gap-2 justify-center mt-1.5">
              {["HRS", "MIN", "SEC"].map(l => (
                <span key={l} className="text-xs text-nova-light uppercase tracking-wider w-14 text-center">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Free shipping progress ── */}
      <motion.div
        {...fadeUp(0.1)}
        className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 flex items-center gap-5"
      >
        <Truck className="w-5 h-5 text-nova-coral shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-white font-semibold">Free shipping on orders over £40</span>
            <span className="text-nova-coral font-bold">£34.99 / £40</span>
          </div>
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-nova-coral/70 to-nova-coral"
              initial={{ width: 0 }}
              animate={{ width: "87%" }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            />
          </div>
          <p className="text-nova-light text-xs italic">Maximize your {metadata.motivation.toLowerCase()}</p>
        </div>
      </motion.div>

      {/* ── Deals grid ── */}
      <div className="space-y-6">
        <motion.div {...fadeUp(0.15)} className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-nova-coral mb-1">
              Today's Savings Indicators
            </p>
            <h2 className="text-3xl font-bold text-white">{metadata.emotionalTrigger}</h2>
          </div>
          <span className="text-sm text-nova-light">Refreshes daily</span>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {deals.map((d, i) => (
            <motion.div
              key={d.id}
              {...fadeUp(0.2 + i * 0.07)}
              className={cn(
                "group rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300",
                d.hot
                  ? "border-nova-coral/40 bg-nova-coral/[0.05] hover:border-nova-coral/60"
                  : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14]"
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={d.img}
                  alt={d.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/70 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge className={cn(
                    "font-bold text-xs",
                    d.hot
                      ? "bg-nova-coral text-white"
                      : "bg-white/15 text-white border border-white/20"
                  )}>
                    {d.tag}
                  </Badge>
                </div>
                <div className="absolute bottom-3 right-3">
                  <div className="rounded-lg bg-nova-coral text-white font-bold text-sm px-2.5 py-1">
                    -{d.save}%
                  </div>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="font-bold text-white text-sm">{d.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-bold text-nova-coral">£{d.sale.toFixed(2)}</span>
                    <span className="text-nova-light text-sm line-through">£{d.original.toFixed(2)}</span>
                  </div>
                  <p className="flex items-center gap-1 mt-1.5 text-[11px] text-nova-light/50">
                    <Zap className="w-3 h-3 text-nova-coral/50 shrink-0" />
                    {d.costPerUse}
                  </p>
                </div>
                {/* Dynamic Logic: Show evaluation criteria if it matches bundle/cost */}
                <div className="text-xs text-nova-light flex flex-col gap-1">
                    {metadata.evaluationCriteria.slice(0, 2).map(c => (
                        <span key={c}>✓ {c}</span>
                    ))}
                </div>
                <Button
                  onClick={() => handleAdd(d)}
                  className={cn(
                    "w-full rounded-full font-semibold text-xs h-9",
                    d.hot
                      ? "bg-nova-coral hover:bg-nova-coral/90 text-white"
                      : "border border-white/10 bg-transparent hover:bg-white/[0.05] text-white"
                  )}
                  variant={d.hot ? "default" : "outline"}
                >
                  <Package className="w-3.5 h-3.5 mr-1.5" />
                  {added === d.id ? "Added ✓" : "Add to Cart"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Trust row ── */}
      <motion.div
        {...fadeUp(0.3)}
        className="flex flex-wrap gap-5 justify-center border-t border-white/[0.06] pt-8"
      >
        {[
          "🚚  Free shipping on £40+",
          "↩  30-day hassle-free returns",
          "🔒  Secure checkout",
          "⭐  4.9 / 5 from 2,400+ reviews",
          "📦  Same-day dispatch before 2pm",
        ].map(item => (
          <span key={item} className="text-sm text-nova-light">{item}</span>
        ))}
      </motion.div>

      </div>{/* end inner content */}
    </div>
  );
}
