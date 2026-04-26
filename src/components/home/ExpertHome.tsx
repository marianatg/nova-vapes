"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart2 } from "lucide-react";
import { PHOTOS } from "@/lib/unsplash";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { products, personaFeatured, type Product } from "@/lib/data";
import { CompareBar } from "@/components/compare/CompareBar";
import { CompareModal } from "@/components/compare/CompareModal";
import { cn } from "@/lib/utils";

const metrics = [
  { value: "98.2%",    label: "Coil Efficiency"   },
  { value: "< 20 ms",  label: "Draw Latency"       },
  { value: "± 0.5 °C", label: "Temp Stability"     },
  { value: "3,500",    label: "Puff Rating"         },
];

function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 22 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  };
}

export function ExpertHome() {
  const { metadata } = usePersona();
  const { addItem } = useCart();

  const devices = personaFeatured.expert.devices
    .map(slug => products.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  const [compareIds, setCompareIds]   = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const selectedDevices = compareIds
    .map(id => devices.find(d => d.slug === id))
    .filter((d): d is Product => d !== undefined);

  function toggleCompare(slug: string) {
    setCompareIds(prev =>
      prev.includes(slug)
        ? prev.filter(id => id !== slug)
        : prev.length < 3 ? [...prev, slug] : prev
    );
  }

  function handleAddToCart(d: Product) {
    addItem({
      id:         d.slug,
      name:       d.name,
      sku:        `NVP-${d.slug.toUpperCase().slice(0, 8)}`,
      flavor:     d.tagline,
      price:      d.price,
      quantity:   1,
      image:      d.image,
      vgRatio:    "N/A",
      resistance: d.resistance ?? "N/A",
    });
  }

  return (
    <div className={cn("w-full", compareIds.length > 0 && "pb-28")}>

      {/* ── Full-bleed hero ── */}
      <div className="relative h-[85vh] min-h-[540px] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <Image src="/expert0.jpg" alt="Nova Expert" fill className="object-cover" priority />
        </motion.div>
        <div className="absolute inset-0 bg-nova-dark/5" />
        <div className="absolute inset-0 bg-gradient-to-b from-nova-green/10 via-nova-dark/20 to-nova-dark" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 pb-14 max-w-3xl">
          <motion.p {...fadeUp(0)} className="text-xs font-semibold uppercase tracking-[0.35em] text-nova-white mb-4">
            {metadata.title} · 2026 Lineup
          </motion.p>
          <motion.h1 {...fadeUp(0.1)} className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.0] tracking-[-0.04em]">
            Precision.<br />
            <span className="text-nova-green">Engineered.</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="mt-5 text-nova-light text-base leading-relaxed max-w-xl italic">
            "{metadata.driver}"
          </motion.p>
          <motion.div {...fadeUp(0.3)} className="mt-7 flex gap-4 flex-wrap">
            <Link href="/category/devices">
              <Button size="lg" className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-bold rounded-full px-8">
                View Specifications
              </Button>
            </Link>
            <Link href="/category/devices">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 backdrop-blur-sm">
                Explore Devices
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-20">

      {/* ── Hero ── */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div {...fadeUp(0)} className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-nova-green">
              {metadata.title} · 2026 Lineup
            </p>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-[1.05]">
              Precision.<br />
              <span className="text-nova-green">Engineered.</span>
            </h1>
          </motion.div>

          <motion.p {...fadeUp(0.1)} className="text-nova-light leading-relaxed max-w-lg">
            Focusing on {metadata.motivation.toLowerCase()}, every Nova device is engineered
            to an ISO 9001 standard. Lab-verified formulations — no marketing,
            just measurable performance.
          </motion.p>

          <motion.div {...fadeUp(0.15)} className="grid grid-cols-2 gap-3">
            {metrics.map(m => (
              <div key={m.label} className="rounded-xl border border-nova-green/20 bg-nova-green/[0.06] p-4">
                <p className="text-2xl font-bold text-nova-green">{m.value}</p>
                <p className="text-xs text-nova-light mt-1">{m.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="flex gap-3">
            <Link href="/category/devices">
              <Button className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full px-7">
                View Specifications
              </Button>
            </Link>
            <Button variant="outline" className="border-nova-green/30 text-nova-green hover:bg-nova-green/[0.08] rounded-full px-7">
              Datasheet PDF
            </Button>
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-nova-green/15"
        >
          <Image src="/starterbundle.png" alt="Nova Apex" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-nova-dark/10 to-nova-green/[0.08]" />
          <div className="absolute top-4 left-4 flex gap-2">
            {["ISO 9001", "TPD Compliant", "Lab Verified"].map(t => (
              <Badge key={t} className="bg-nova-green text-nova-dark font-semibold text-xs">{t}</Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Device Comparison ── */}
      <div className="space-y-6">
        <motion.div {...fadeUp(0.25)}>
          <p className="text-xs font-semibold uppercase tracking-widest text-nova-green mb-2">
            Device Lineup
          </p>
          <h2 className="text-3xl font-bold text-white">Choose your platform.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {devices.map((d, i) => {
            const isHighlight = d.tag === "Flagship";
            return (
              <motion.div key={d.slug} {...fadeUp(0.3 + i * 0.08)}>
                <div className={`relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 hover:border-nova-green/40 ${
                  isHighlight
                    ? "border-nova-green/40 bg-nova-green/[0.06] shadow-lg shadow-nova-green/10"
                    : "border-white/[0.07] bg-white/[0.02]"
                }`}>
                  {d.tag && (
                    <div className="absolute top-3 right-3 z-10">
                      <Badge className={isHighlight
                        ? "bg-nova-green text-nova-dark font-bold"
                        : "bg-white/10 text-nova-light border border-white/20"
                      }>{d.tag}</Badge>
                    </div>
                  )}
                  <Link href={`/product/${d.slug}`}>
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image src={d.image} alt={d.name} fill className="object-cover" />
                    </div>
                  </Link>
                  <div className="p-5 space-y-4">
                    <div>
                      <p className="font-bold text-white text-lg">{d.name}</p>
                      <p className="text-nova-green font-semibold text-xl mt-0.5">£{d.price.toFixed(2)}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[
                        { v: d.resistance ?? "—", l: "Resistance" },
                        { v: d.wattage    ?? "—", l: "Wattage"    },
                        { v: d.battery    ?? "—", l: "Battery"    },
                      ].map(({ v, l }) => (
                        <div key={l} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                          <p className="text-xs font-mono text-nova-green">{v}</p>
                          <p className="text-xs text-nova-light mt-0.5 uppercase tracking-wider">{l}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleAddToCart(d)}
                        className={cn(
                          "flex-1 rounded-full font-semibold text-sm",
                          isHighlight
                            ? "bg-nova-green hover:bg-nova-green/90 text-nova-dark"
                            : "bg-nova-green/10 hover:bg-nova-green/20 text-nova-green border border-nova-green/25"
                        )}
                      >
                        Add to Cart
                      </Button>
                      <Button
                        onClick={() => toggleCompare(d.slug)}
                        variant="outline"
                        className={cn(
                          "rounded-full text-xs font-semibold px-3 shrink-0 border gap-1 transition-colors",
                          compareIds.includes(d.slug)
                            ? "border-nova-green bg-nova-green/15 text-nova-green"
                            : "border-white/10 text-white/50 hover:text-white hover:border-white/20",
                          !compareIds.includes(d.slug) && compareIds.length >= 3 && "opacity-30 cursor-not-allowed"
                        )}
                        disabled={!compareIds.includes(d.slug) && compareIds.length >= 3}
                        title={compareIds.length >= 3 && !compareIds.includes(d.slug) ? "Max 3 devices" : "Compare"}
                      >
                        <BarChart2 className="w-3 h-3" />
                        {compareIds.includes(d.slug) ? "Added" : "vs"}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Compliance strip ── */}
      <motion.div
        {...fadeUp(0.4)}
        className="flex flex-wrap gap-x-8 gap-y-3 justify-center border-t border-white/[0.06] pt-10"
      >
        {["ISO 9001:2015 Certified", "TPD Article 20 Compliant", "SGS Lab Tested", "CE & RoHS Marked", "UK MHRA Registered"].map(t => (
          <span key={t} className="text-xs text-nova-light font-medium">{t}</span>
        ))}
      </motion.div>

      </div>{/* end max-w-6xl */}

      {/* ── Compare bar (fixed bottom) ── */}
      <CompareBar
        selected={selectedDevices}
        onRemove={slug => setCompareIds(prev => prev.filter(id => id !== slug))}
        onClear={() => setCompareIds([])}
        onCompare={() => setCompareOpen(true)}
      />

      {/* ── Compare modal ── */}
      <CompareModal
        devices={selectedDevices}
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
