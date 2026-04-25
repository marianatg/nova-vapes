"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ShoppingBag, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

interface Props {
  devices: Product[];
  open: boolean;
  onClose: () => void;
  onAddToCart: (device: Product) => void;
}

const SPEC_ROWS: {
  label: string;
  render: (d: Product) => string;
  numeric?: (d: Product) => number | null;
  bestIs?: "low" | "high";
}[] = [
  {
    label:   "Price",
    render:  d => `£${d.price.toFixed(2)}`,
    numeric: d => d.price,
    bestIs:  "low",
  },
  {
    label:   "Resistance",
    render:  d => d.resistance ?? "—",
  },
  {
    label:   "Wattage",
    render:  d => d.wattage ?? "—",
  },
  {
    label:   "Battery",
    render:  d => d.battery ?? "—",
  },
  {
    label:   "System Type",
    render:  d => d.deviceKind === "pod-device" ? "Pod System" : "Refill System",
  },
  {
    label:   "Rating",
    render:  d => `★ ${d.rating} / 5`,
    numeric: d => d.rating ?? null,
    bestIs:  "high",
  },
  {
    label:   "Reviews",
    render:  d => d.reviewCount ? `${d.reviewCount.toLocaleString()} reviews` : "—",
    numeric: d => d.reviewCount ?? null,
    bestIs:  "high",
  },
];

export function CompareModal({ devices, open, onClose, onAddToCart }: Props) {
  const cols = devices.length;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 24 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="fixed inset-x-4 top-[4vh] bottom-[4vh] z-50 max-w-4xl mx-auto rounded-2xl border border-white/[0.08] bg-[#080f08] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-white/[0.06] shrink-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-green mb-0.5">
                  Side-by-Side Comparison
                </p>
                <h2 className="text-xl font-bold text-white leading-tight">
                  {devices.map(d => d.name).join("  vs  ")}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label="Close comparison"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* ── Scrollable body ── */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-8 py-6 space-y-8">

                {/* Device image + name row */}
                <div
                  className="grid gap-5"
                  style={{ gridTemplateColumns: `160px repeat(${cols}, 1fr)` }}
                >
                  <div /> {/* spacer */}
                  {devices.map(d => (
                    <div key={d.slug} className="space-y-3 text-center">
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.08]">
                        <Image src={d.image} alt={d.name} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/60 to-transparent" />
                        {d.tag && (
                          <span className="absolute top-2 left-2 text-xs font-bold bg-nova-green text-nova-dark rounded px-2 py-0.5">
                            {d.tag}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">{d.name}</p>
                        <p className="text-nova-light/60 text-xs mt-0.5 leading-snug">{d.tagline}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Spec table */}
                <div className="rounded-xl overflow-hidden border border-white/[0.06]">
                  {SPEC_ROWS.map(({ label, render, numeric, bestIs }, rowI) => {
                    const nums = numeric ? devices.map(d => numeric(d)) : [];
                    const validNums = nums.filter((n): n is number => n !== null);
                    const bestVal = validNums.length === devices.length
                      ? bestIs === "low" ? Math.min(...validNums) : Math.max(...validNums)
                      : null;

                    return (
                      <div
                        key={label}
                        className={cn(
                          "grid gap-4 px-5 py-3.5 items-center",
                          rowI % 2 === 0 ? "bg-white/[0.025]" : "bg-transparent",
                          rowI < SPEC_ROWS.length - 1 && "border-b border-white/[0.04]"
                        )}
                        style={{ gridTemplateColumns: `160px repeat(${cols}, 1fr)` }}
                      >
                        {/* Spec label */}
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/35">
                          {label}
                        </p>

                        {/* Values */}
                        {devices.map(d => {
                          const numVal = numeric ? numeric(d) : null;
                          const isBest = bestVal !== null && numVal !== null && numVal === bestVal;
                          return (
                            <div key={d.slug} className="text-center flex items-center justify-center gap-1">
                              <span
                                className={cn(
                                  "text-sm font-semibold",
                                  isBest ? "text-nova-green" : "text-nova-light"
                                )}
                              >
                                {render(d)}
                              </span>
                              {isBest && bestIs === "low"  && <TrendingDown className="w-3 h-3 text-nova-green shrink-0" />}
                              {isBest && bestIs === "high" && <TrendingUp   className="w-3 h-3 text-nova-green shrink-0" />}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>

            {/* ── Footer CTAs ── */}
            <div
              className="border-t border-white/[0.06] bg-white/[0.01] px-8 py-4 grid gap-4 shrink-0 items-center"
              style={{ gridTemplateColumns: `160px repeat(${cols}, 1fr)` }}
            >
              <p className="text-xs text-white/30 leading-snug">
                Green values indicate the best in each category.
              </p>
              {devices.map(d => (
                <Button
                  key={d.slug}
                  onClick={() => { onAddToCart(d); onClose(); }}
                  className="w-full bg-nova-green hover:bg-nova-green/90 text-nova-dark font-bold rounded-full h-10 text-sm gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Cart
                </Button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
