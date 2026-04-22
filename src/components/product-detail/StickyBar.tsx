"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import { PHOTOS } from "@/lib/unsplash";

interface StickyBarProps {
  show: boolean;
  quantity: number;
  setQuantity: (v: number | ((p: number) => number)) => void;
  price: number;
  selectedFlavor: string;
}

export default function StickyBar({
  show, quantity, setQuantity, price, selectedFlavor,
}: StickyBarProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.07] bg-nova-dark/92 backdrop-blur-xl"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 h-16 flex items-center gap-4 sm:gap-8">

            {/* Mini product info */}
            <div className="hidden sm:flex items-center gap-3 min-w-0 shrink-0">
              <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0">
                <Image src={PHOTOS.product} alt="Nova Apex Pro" fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-white text-xs leading-none">Nova Apex Pro</p>
                <p className="text-[10px] text-nova-light/35 mt-0.5 truncate">{selectedFlavor}</p>
              </div>
            </div>

            <div className="hidden sm:block h-5 w-px bg-white/[0.08] shrink-0" />

            {/* Price */}
            <p className="text-nova-green font-bold text-base sm:text-lg shrink-0">
              £{(price * quantity).toFixed(2)}
            </p>

            {/* Qty + CTA (pushed right) */}
            <div className="ml-auto flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-white/[0.1] overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-2.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Decrease"
                >
                  <Minus className="w-3 h-3 text-white/45" />
                </button>
                <span className="w-7 text-center text-xs font-medium text-white select-none">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-2.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Increase"
                >
                  <Plus className="w-3 h-3 text-white/45" />
                </button>
              </div>

              <Button
                size="sm"
                className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full gap-1.5 text-xs sm:text-sm whitespace-nowrap h-9 px-4 sm:px-5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add to Cart</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
