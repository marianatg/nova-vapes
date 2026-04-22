"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Heart, Minus, Plus, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHOTOS } from "@/lib/unsplash";
import ProductTabs from "./ProductTabs";
import RelatedProducts from "./RelatedProducts";
import StickyBar from "./StickyBar";

const flavors = [
  { id: "cedar-mint",   name: "Cedarwood Mint",  color: "#3d7a72", desc: "Cool & grounding"  },
  { id: "plum-berg",    name: "Plum Bergamot",    color: "#6b2a5d", desc: "Dark & citrusy"   },
  { id: "amber-citrus", name: "Amber Citrus",     color: "#c4821a", desc: "Warm & vibrant"   },
  { id: "crisp-alpine", name: "Crisp Alpine",     color: "#4a7d9f", desc: "Clean & airy"     },
  { id: "dark-tobacco", name: "Dark Tobacco",     color: "#3d2b1f", desc: "Rich & complex"   },
] as const;

type Flavor = (typeof flavors)[number];

const PRICE = 49.99;

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(flavors[0]);
  const [wishlisted, setWishlisted] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const ctaRef  = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textY  = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  useEffect(() => {
    const el = ctaRef.current;
    const onScroll = () => {
      if (el) setShowStickyBar(el.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-nova-dark text-nova-light relative overflow-x-hidden font-sans"
    >
      {/* ── Film grain overlay ── */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px",
        }}
      />

      {/* ── HERO ─────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen overflow-hidden">

        {/* Ambient glow */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-[28%] -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-nova-green/[0.04] blur-[120px]" />
          <div className="absolute top-[65%] right-[8%] w-[400px] h-[400px] rounded-full bg-nova-violet/[0.07] blur-[80px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 min-h-screen flex flex-col lg:flex-row items-center gap-14 py-28">

          {/* ── Text column ─────────────── */}
          <motion.div style={{ y: textY }} className="flex-1 space-y-8 order-2 lg:order-1">

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-nova-green block shrink-0" />
              <span className="text-nova-green text-[11px] font-semibold uppercase tracking-[0.35em]">
                Nova Apex Pro
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(3rem,6.5vw,6.5rem)] font-light leading-[1.0] tracking-tight"
            >
              <span className="text-white">The Apex</span>
              <br />
              <span className="text-white">of </span>
              <em className="not-italic text-nova-green">Refined</em>
              <br />
              <span className="text-white">Craft.</span>
            </motion.h1>

            {/* Stars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.22 }}
              className="flex items-center gap-2.5"
            >
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-nova-coral text-nova-coral" />
                ))}
              </div>
              <span className="text-sm text-nova-light/50">4.9 · 2,418 reviews</span>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="flex items-center gap-5 sm:gap-9"
            >
              {[
                { v: "3,500", l: "Puffs"    },
                { v: "8.5mL", l: "Capacity" },
                { v: "20mg",  l: "Nicotine" },
                { v: "1,100", l: "mAh"      },
              ].map(({ v, l }, i) => (
                <div key={l} className={cn("space-y-0.5", i > 0 && "border-l border-white/[0.08] pl-5 sm:pl-9")}>
                  <p className="text-xl sm:text-2xl font-semibold text-white">{v}</p>
                  <p className="text-[10px] text-nova-light/35 uppercase tracking-[0.2em]">{l}</p>
                </div>
              ))}
            </motion.div>

            {/* Flavour selector */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
              className="space-y-3"
            >
              <p className="text-[11px] text-nova-light/35 uppercase tracking-[0.25em]">
                Flavour —{" "}
                <span className="text-nova-green">{selectedFlavor.name}</span>
                <span className="text-nova-light/25 ml-2">· {selectedFlavor.desc}</span>
              </p>
              <div className="flex gap-3.5">
                {flavors.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFlavor(f)}
                    title={f.name}
                    aria-label={f.name}
                    aria-pressed={selectedFlavor.id === f.id}
                    className={cn(
                      "w-7 h-7 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-green focus-visible:ring-offset-2 focus-visible:ring-offset-nova-dark",
                      selectedFlavor.id === f.id
                        ? "ring-2 ring-nova-green ring-offset-2 ring-offset-nova-dark scale-125"
                        : "opacity-40 hover:opacity-80 hover:scale-110"
                    )}
                    style={{ backgroundColor: f.color }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Qty + CTA */}
            <motion.div
              ref={ctaRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52 }}
              className="flex flex-col sm:flex-row gap-3 items-start sm:items-center"
            >
              {/* Qty */}
              <div className="inline-flex items-center rounded-full border border-white/[0.12] overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-3.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5 text-white/50" />
                </button>
                <span className="w-9 text-center text-sm font-medium text-white select-none">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-3.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5 text-white/50" />
                </button>
              </div>

              <Button
                size="lg"
                className="sm:flex-1 sm:max-w-[280px] bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full text-sm tracking-wide gap-2 h-12 transition-transform active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart — £{(PRICE * quantity).toFixed(2)}
              </Button>

              <button
                onClick={() => setWishlisted(w => !w)}
                className="p-3.5 rounded-full border border-white/[0.1] hover:border-nova-violet/40 hover:bg-nova-violet/[0.1] transition-all"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  className={cn(
                    "w-4 h-4 transition-colors",
                    wishlisted ? "fill-nova-violet text-nova-violet" : "text-white/45"
                  )}
                />
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.62 }}
              className="flex flex-wrap gap-2"
            >
              {["Free Delivery", "30-Day Returns", "ISO 9001", "TPD Compliant"].map((t) => (
                <Badge
                  key={t}
                  variant="outline"
                  className="border-white/[0.08] text-nova-light/30 text-[10px] tracking-wide font-normal py-1"
                >
                  {t}
                </Badge>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Image column ─────────────── */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] shrink-0 mx-auto order-1 lg:order-2"
          >
            {/* Glow */}
            <div className="absolute inset-[12%] rounded-full bg-nova-green/[0.07] blur-3xl" />
            <div className="absolute inset-[28%] rounded-full bg-nova-violet/[0.12] blur-2xl" />

            {/* Orbit — outer */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-6%] rounded-full border border-nova-green/[0.08]"
            >
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-nova-green/50" />
            </motion.div>

            {/* Orbit — inner */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[5%] rounded-full border border-white/[0.04]"
            >
              <div className="absolute bottom-[6%] left-[6%] w-1 h-1 rounded-full bg-nova-violet/60" />
            </motion.div>

            {/* Floating image */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden"
            >
              <Image
                src={PHOTOS.product}
                alt="Nova Apex Pro"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/55 via-transparent to-nova-green/[0.04]" />
            </motion.div>

            {/* Floating badge — efficiency */}
            <motion.div
              initial={{ opacity: 0, x: 22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="absolute -right-2 sm:-right-8 top-[20%] rounded-2xl border border-nova-green/[0.15] bg-nova-dark/90 backdrop-blur-md px-4 py-3 text-right"
            >
              <p className="text-nova-green text-xl font-bold leading-none">98.2%</p>
              <p className="text-nova-light/35 text-[10px] mt-1 tracking-widest">Efficiency</p>
            </motion.div>

            {/* Floating badge — rating */}
            <motion.div
              initial={{ opacity: 0, x: -22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="absolute -left-2 sm:-left-8 bottom-[26%] rounded-2xl border border-white/[0.08] bg-nova-dark/90 backdrop-blur-md px-4 py-3"
            >
              <p className="text-white text-xl font-bold leading-none">4.9 ★</p>
              <p className="text-nova-light/35 text-[10px] mt-1 tracking-widest">2.4k Reviews</p>
            </motion.div>

            {/* Price pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, type: "spring", stiffness: 300 }}
              className="absolute top-5 right-5 bg-nova-green text-nova-dark font-bold text-sm px-3.5 py-1.5 rounded-full shadow-lg"
            >
              £49.99
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] text-nova-light/20 uppercase tracking-[0.35em]">Scroll</span>
          <motion.div
            animate={{ scaleY: [1, 0.3, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-px h-8 bg-nova-green origin-top"
          />
        </motion.div>
      </section>

      {/* Hairline divider */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14">
        <div className="h-px bg-gradient-to-r from-transparent via-nova-green/[0.15] to-transparent" />
      </div>

      <ProductTabs />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14">
        <div className="h-px bg-gradient-to-r from-transparent via-nova-green/[0.15] to-transparent" />
      </div>

      <RelatedProducts />

      <StickyBar
        show={showStickyBar}
        quantity={quantity}
        setQuantity={setQuantity}
        price={PRICE}
        selectedFlavor={selectedFlavor.name}
      />
    </div>
  );
}
