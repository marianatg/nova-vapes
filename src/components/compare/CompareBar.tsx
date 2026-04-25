"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

interface Props {
  selected: Product[];
  onRemove: (slug: string) => void;
  onClear: () => void;
  onCompare: () => void;
}

export function CompareBar({ selected, onRemove, onClear, onCompare }: Props) {
  return (
    <AnimatePresence>
      {selected.length > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 22, stiffness: 280 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-nova-green/20 bg-nova-dark/95 backdrop-blur-md shadow-[0_-8px_32px_rgba(0,0,0,0.5)]"
        >
          <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-5">

            {/* Label */}
            <div className="flex items-center gap-2 shrink-0">
              <BarChart2 className="w-4 h-4 text-nova-green" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-nova-green hidden sm:block">
                Compare
              </span>
            </div>

            {/* Device slots (always show 3) */}
            <div className="flex gap-3 flex-1 overflow-x-auto">
              {Array.from({ length: 3 }).map((_, i) => {
                const device = selected[i];
                return (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl border px-3 py-2 min-w-[160px] shrink-0 transition-colors",
                      device
                        ? "border-nova-green/30 bg-nova-green/[0.05]"
                        : "border-white/[0.08] bg-transparent border-dashed"
                    )}
                  >
                    {device ? (
                      <>
                        <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10">
                          <Image src={device.image} alt={device.name} fill className="object-cover" />
                        </div>
                        <span className="text-white text-xs font-medium truncate flex-1 leading-tight">
                          {device.name}
                        </span>
                        <button
                          onClick={() => onRemove(device.slug)}
                          className="text-white/30 hover:text-white/80 transition-colors shrink-0 ml-1"
                          aria-label={`Remove ${device.name}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <span className="text-white/20 text-xs">Add device</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 shrink-0">
              <button
                onClick={onClear}
                className="text-xs text-white/35 hover:text-white/70 transition-colors"
              >
                Clear all
              </button>
              <Button
                onClick={onCompare}
                disabled={selected.length < 2}
                className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-bold rounded-full px-6 h-9 text-sm disabled:opacity-40 disabled:cursor-not-allowed gap-1.5"
              >
                <BarChart2 className="w-3.5 h-3.5" />
                Compare {selected.length > 1 ? `(${selected.length})` : ""}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
