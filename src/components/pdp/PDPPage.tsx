"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag, Heart, ChevronLeft, Minus, Plus, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { getCompatibleConsumables, getCompatibleDevices, type Product } from "@/lib/data";
import { DeviceComparison } from "./DeviceComparison";
import { CompatibleCarousel } from "./CompatibleCarousel";
import { CompatibleDevices } from "./CompatibleDevices";
import { cn } from "@/lib/utils";

const specs: Record<string, { label: string; key: keyof Product }[]> = {
  device: [
    { label: "Coil Resistance", key: "resistance" },
    { label: "Wattage",         key: "wattage"    },
    { label: "Battery",         key: "battery"    },
    { label: "Puff Rating",     key: "puffs"      },
    { label: "Capacity",        key: "capacity"   },
  ],
  pod: [
    { label: "Nicotine",  key: "nicotine" },
    { label: "VG/PG",     key: "vgPg"     },
    { label: "Capacity",  key: "capacity" },
  ],
  eliquid: [
    { label: "Nicotine", key: "nicotine" },
    { label: "VG/PG",    key: "vgPg"     },
    { label: "Capacity", key: "capacity" },
  ],
};

const accentCls = {
  expert:    { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark"  },
  explorer:  { text: "text-nova-violet", border: "border-nova-violet/30", btn: "bg-nova-violet hover:bg-nova-violet/90 text-white"    },
  saver:     { text: "text-nova-coral",  border: "border-nova-coral/30",  btn: "bg-nova-coral hover:bg-nova-coral/90 text-white"      },
  universal: { text: "text-nova-green",  border: "border-nova-green/30",  btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark"  },
};

export function PDPPage({ product }: { product: Product }) {
  const { persona } = usePersona();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const cls = accentCls[persona];
  const compatibles = product.category === "device"
    ? getCompatibleConsumables(product.slug)
    : [];
  const compatibleDevices = (product.category === "pod" || product.category === "eliquid")
    ? getCompatibleDevices(product.slug)
    : [];
  const isHighVG = product.vgPg?.startsWith("70");

  function handleAdd() {
    setAdded(true);
    addItem({
      id: product.slug,
      name: product.name,
      sku: `NVP-${product.slug.toUpperCase().slice(0, 8)}`,
      flavor: product.tagline,
      price: product.price,
      quantity: qty,
      image: product.image,
      vgRatio: product.vgPg ?? "50/50",
      resistance: product.resistance ?? "0.8 Ω",
    });
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-14">

      {/* ── Breadcrumb ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 text-xs text-nova-light"
      >
        <Link href="/" className="hover:opacity-70 transition-opacity">Home</Link>
        <span>/</span>
        <Link
          href={`/category/${product.category === "device" ? "devices" : product.category === "pod" ? "pods" : "eliquids"}`}
          className="hover:opacity-70 transition-opacity capitalize"
        >
          {product.category === "device" ? "Devices" : product.category === "pod" ? "Pods" : "E-Liquids"}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </motion.div>

      {/* ── Main grid ── */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* Left — image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="sticky top-24"
        >
          <div className={cn(
            "relative aspect-square rounded-2xl overflow-hidden border",
            cls.border,
            "bg-white/[0.02]"
          )}>
            <Image src={product.image} alt={product.name} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/40 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
              {["ISO 9001", "TPD Compliant"].map(t => (
                <Badge key={t} className={cn("font-semibold text-xs", persona === "expert" ? "bg-nova-green text-nova-dark" : "bg-white/15 text-white")}>
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          {/* Persona-specific context block */}
          {persona === "expert" && product.category === "device" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 rounded-xl border border-nova-green/20 bg-nova-green/[0.05] p-4 grid grid-cols-3 gap-3 text-center"
            >
              {[
                { v: "98.2%",   l: "Efficiency"   },
                { v: "< 20ms",  l: "Latency"      },
                { v: "±0.5°C",  l: "Temp Stable"  },
              ].map(({ v, l }) => (
                <div key={l}>
                  <p className="text-nova-green font-bold text-lg">{v}</p>
                  <p className="text-xs text-nova-light mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Right — info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Tag + title */}
          <div className="space-y-2">
            {product.tag && (
              <Badge className={cn("font-bold text-xs", persona === "saver" ? "bg-nova-coral text-white" : persona === "explorer" ? "bg-nova-violet text-white" : "bg-nova-green text-nova-dark")}>
                {product.tag}
              </Badge>
            )}
            <h1 className="text-4xl font-bold text-nova-light">{product.name}</h1>
            <p className={cn("font-medium", cls.text)}>{product.tagline}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn("w-4 h-4", i < Math.round(product.rating) ? "fill-nova-coral text-nova-coral" : "text-nova-light")}
                />
              ))}
            </div>
            <span className="text-sm text-nova-light">{product.rating} · {product.reviewCount.toLocaleString()} reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-nova-light">£{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-nova-light text-lg line-through">£{product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Expert: compatibility alert for high-VG */}
          {persona === "expert" && isHighVG && (
            <div className="rounded-xl border border-nova-coral/30 bg-nova-coral/[0.07] px-4 py-3 flex gap-3">
              <AlertTriangle className="w-4 h-4 text-nova-coral shrink-0 mt-0.5" />
              <p className="text-xs text-nova-light leading-snug">
                High-VG (70/30) formula. Optimal with coil resistance ≤0.8 Ω. Verify device compatibility before purchase.
              </p>
            </div>
          )}

          {/* Specs */}
          {specs[product.category]?.some(s => product[s.key]) && (
            <div className="rounded-xl border border-white/[0.07] divide-y divide-white/[0.05] overflow-hidden">
              {specs[product.category].filter(s => product[s.key]).map(({ label, key }) => (
                <div key={key} className="flex justify-between px-4 py-2.5 hover:bg-white/[0.02] transition-colors">
                  <span className="text-xs text-nova-light">{label}</span>
                  <span className={cn("text-xs font-mono font-semibold", cls.text)}>{String(product[key])}</span>
                </div>
              ))}
            </div>
          )}

          {/* Saver: bundle nudge */}
          {persona === "saver" && (
            <div className="rounded-xl border border-nova-coral/25 bg-nova-coral/[0.07] px-4 py-3 text-sm text-nova-light">
              <span className="text-nova-coral font-semibold">Save more:</span>{" "}
              add 2 items for <strong className="text-white">10% off</strong> or 3 for <strong className="text-white">15% off</strong>.
            </div>
          )}

          {/* Qty + CTA */}
          <div className="flex gap-3 items-center">
            <div className="inline-flex items-center rounded-full border border-white/[0.12] overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-white/[0.06] transition-colors">
                <Minus className="w-3.5 h-3.5 text-nova-light" />
              </button>
              <span className="w-9 text-center text-sm font-medium text-white select-none">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-4 py-3 hover:bg-white/[0.06] transition-colors">
                <Plus className="w-3.5 h-3.5 text-nova-light" />
              </button>
            </div>
            <Button
              onClick={handleAdd}
              className={cn("flex-1 font-semibold rounded-full h-12 gap-2 text-sm", cls.btn)}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added to Cart ✓" : `Add to Cart — £${(product.price * qty).toFixed(2)}`}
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

          {/* Trust */}
          <div className="flex flex-wrap gap-2 pt-1">
            {["Free Delivery", "30-Day Returns", "ISO 9001"].map(t => (
              <Badge key={t} variant="outline" className="border-white/[0.08] text-nova-light text-xs font-normal">{t}</Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Compatible consumables carousel ── */}
      <AnimatePresence>
        {compatibles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CompatibleCarousel
              compatibles={compatibles}
              consumableType={product.consumableType}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Device comparison table ── */}
      {product.category === "device" && (
        <DeviceComparison currentSlug={product.slug} />
      )}

      {/* ── Compatible devices (pods + eliquids only) ── */}
      {compatibleDevices.length > 0 && (
        <CompatibleDevices
          devices={compatibleDevices}
          productCategory={product.category as "pod" | "eliquid"}
        />
      )}

      {/* ── Back link ── */}
      <Link
        href={`/category/${product.category === "device" ? "devices" : product.category === "pod" ? "pods" : "eliquids"}`}
        className="inline-flex items-center gap-2 text-sm text-nova-light hover:text-nova-green transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to {product.category === "device" ? "Devices" : product.category === "pod" ? "Pods" : "E-Liquids"}
      </Link>
    </div>
  );
}
