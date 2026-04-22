"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, AlertTriangle, Sparkles, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { usePersona } from "@/context/PersonaContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/* ─── Compatibility alert logic ─── */
function isHighVGConflict(vgRatio: string, resistance: string) {
  const vg = parseInt(vgRatio.split("/")[0]);
  const ohm = parseFloat(resistance);
  return vg >= 70 && ohm >= 1.0;
}

/* ─── Explorer "Complete the Vibe" suggestions ─── */
const VIBE_SUGGESTIONS = [
  {
    id: "vibe-plum",
    name: "Plum Bergamot Pod",
    price: "£12.99",
    flavor: "Dark & citrusy",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&auto=format&fit=crop&q=80",
  },
  {
    id: "vibe-alpine",
    name: "Crisp Alpine Pod",
    price: "£12.99",
    flavor: "Snow-pure & airy",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&auto=format&fit=crop&q=80",
  },
];

/* ─── Expert Mode ─── */
function ExpertCart() {
  const { items, updateQty, removeItem, subtotal, total } = useCart();

  const conflicts = items.filter(i => isHighVGConflict(i.vgRatio, i.resistance));

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">

        {/* Compatibility alerts */}
        <AnimatePresence>
          {conflicts.map(item => (
            <motion.div
              key={`alert-${item.id}`}
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              className="rounded-xl border border-nova-coral/40 bg-nova-coral/10 px-4 py-3 flex gap-3 items-start"
            >
              <AlertTriangle className="w-4 h-4 text-nova-coral shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-nova-coral">Compatibility Warning</p>
                <p className="text-[11px] text-nova-light/60 mt-0.5 leading-snug">
                  High-VG {item.vgRatio} liquid detected for {item.resistance} Pod.
                  Reduced vapour density and coil longevity expected.
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Item rows — compact technical list */}
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 space-y-2.5"
          >
            <div className="flex items-start gap-3">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white leading-tight truncate">{item.name}</p>
                <p className="text-[10px] text-nova-green/70 font-mono mt-0.5">{item.sku}</p>
                <p className="text-[10px] text-nova-light/35 mt-0.5">{item.flavor}</p>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-nova-light/30 hover:text-white transition-colors p-1"
                aria-label="Remove"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            {/* Technical tags */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: `VG/PG ${item.vgRatio}`, warn: isHighVGConflict(item.vgRatio, item.resistance) },
                { label: item.resistance, warn: false },
              ].map(({ label, warn }) => (
                <span
                  key={label}
                  className={cn(
                    "text-[10px] font-mono rounded-md px-1.5 py-0.5 border",
                    warn
                      ? "border-nova-coral/40 text-nova-coral/80 bg-nova-coral/10"
                      : "border-white/10 text-nova-light/40 bg-white/[0.03]"
                  )}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Qty + price row */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center rounded-full border border-white/[0.1] overflow-hidden">
                <button
                  onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="px-2.5 py-1.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Decrease"
                >
                  <Minus className="w-2.5 h-2.5 text-white/50" />
                </button>
                <span className="w-6 text-center text-[11px] font-medium text-white select-none">{item.quantity}</span>
                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="px-2.5 py-1.5 hover:bg-white/[0.06] transition-colors"
                  aria-label="Increase"
                >
                  <Plus className="w-2.5 h-2.5 text-white/50" />
                </button>
              </div>
              <p className="text-sm font-semibold text-nova-green">£{(item.price * item.quantity).toFixed(2)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <CartFooter subtotal={subtotal} total={total} />
    </div>
  );
}

/* ─── Explorer Mode ─── */
function ExplorerCart() {
  const { items, updateQty, removeItem, subtotal, total } = useCart();

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

        {/* Item rows — lifestyle / image-forward */}
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            className="flex gap-3 items-start"
          >
            <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-nova-violet/40 to-transparent" />
            </div>
            <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-white leading-tight">{item.name}</p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-nova-light/25 hover:text-white transition-colors shrink-0"
                  aria-label="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] text-accent/80">{item.flavor}</p>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center rounded-full border border-white/[0.1] overflow-hidden">
                  <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-2 py-1 hover:bg-white/[0.06] transition-colors">
                    <Minus className="w-2.5 h-2.5 text-white/40" />
                  </button>
                  <span className="w-5 text-center text-[11px] font-medium text-white select-none">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-white/[0.06] transition-colors">
                    <Plus className="w-2.5 h-2.5 text-white/40" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-white">£{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Divider */}
        <div className="h-px bg-white/[0.06]" />

        {/* Complete the Vibe */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
              Complete the Vibe
            </p>
          </div>
          <div className="space-y-2.5">
            {VIBE_SUGGESTIONS.map(s => (
              <div key={s.id} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5 group cursor-pointer hover:border-accent/30 transition-colors">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                  <Image src={s.image} alt={s.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{s.name}</p>
                  <p className="text-[10px] text-nova-light/35">{s.flavor}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-accent">{s.price}</p>
                  <p className="text-[10px] text-nova-light/30 group-hover:text-accent/60 transition-colors">+ Add</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CartFooter subtotal={subtotal} total={total} />
    </div>
  );
}

/* ─── Saver Mode ─── */
function SaverCart() {
  const {
    items, updateQty, removeItem,
    subtotal, total, totalQty,
    discountPct, savingsAmount,
    nextTierQty, nextTierDiscount,
  } = useCart();

  const progressMax = 3;
  const progressPct = Math.min((totalQty / progressMax) * 100, 100);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

        {/* Savings progress bar */}
        <div className="rounded-xl border border-secondary/30 bg-secondary/[0.08] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-secondary" />
              <p className="text-xs font-semibold text-secondary">
                {nextTierQty > 0
                  ? `Add ${nextTierQty} more to save ${(nextTierDiscount * 100).toFixed(0)}%`
                  : `Maximum savings unlocked!`}
              </p>
            </div>
            {discountPct > 0 && (
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-[10px] font-bold px-2">
                -{(discountPct * 100).toFixed(0)}% active
              </Badge>
            )}
          </div>

          {/* Track */}
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-secondary/80 to-secondary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />
          </div>

          {/* Tier markers */}
          <div className="flex justify-between text-[10px] text-nova-light/30">
            <span className={cn(totalQty >= 1 && "text-secondary font-semibold")}>1 item</span>
            <span className={cn(totalQty >= 2 && "text-secondary font-semibold")}>2 · 10% off</span>
            <span className={cn(totalQty >= 3 && "text-secondary font-semibold")}>3 · 15% off</span>
          </div>
        </div>

        {/* Item rows */}
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            className="flex items-center gap-3"
          >
            <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white/10">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{item.name}</p>
              <p className="text-[10px] text-nova-light/40">{item.flavor}</p>
            </div>
            <div className="inline-flex items-center rounded-full border border-white/[0.1] overflow-hidden">
              <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-2 py-1.5 hover:bg-white/[0.06] transition-colors">
                <Minus className="w-2.5 h-2.5 text-white/40" />
              </button>
              <span className="w-5 text-center text-[11px] font-medium text-white select-none">{item.quantity}</span>
              <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-2 py-1.5 hover:bg-white/[0.06] transition-colors">
                <Plus className="w-2.5 h-2.5 text-white/40" />
              </button>
            </div>
            <button onClick={() => removeItem(item.id)} className="text-nova-light/25 hover:text-white transition-colors p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}

        {/* Savings breakdown */}
        {discountPct > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-secondary/20 bg-secondary/[0.06] px-4 py-3 space-y-2"
          >
            <div className="flex justify-between text-xs text-nova-light/50">
              <span>Subtotal</span>
              <span>£{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-secondary font-semibold">
              <span>Bundle Discount ({(discountPct * 100).toFixed(0)}%)</span>
              <span>-£{savingsAmount.toFixed(2)}</span>
            </div>
          </motion.div>
        )}
      </div>

      <CartFooter subtotal={subtotal} total={total} savingsAmount={savingsAmount} />
    </div>
  );
}

/* ─── Shared footer ─── */
function CartFooter({
  subtotal,
  total,
  savingsAmount = 0,
}: {
  subtotal: number;
  total: number;
  savingsAmount?: number;
}) {
  return (
    <div className="border-t border-white/[0.07] px-5 py-4 space-y-3 bg-nova-dark/80 backdrop-blur-sm">
      <div className="flex justify-between items-baseline">
        <span className="text-xs text-nova-light/40">Total</span>
        <div className="text-right">
          {savingsAmount > 0 && (
            <p className="text-[10px] text-nova-light/30 line-through leading-none mb-0.5">
              £{subtotal.toFixed(2)}
            </p>
          )}
          <p className="text-lg font-bold text-white">£{total.toFixed(2)}</p>
        </div>
      </div>
      <Link href="/checkout" onClick={() => {}}>
        <Button className="w-full bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full gap-2 h-11 text-sm">
          <ShoppingBag className="w-4 h-4" />
          Proceed to Checkout
        </Button>
      </Link>
      <p className="text-center text-[10px] text-nova-light/20">Free shipping · 30-day returns · Secure checkout</p>
    </div>
  );
}

/* ─── Main MiniCart ─── */
export function MiniCart() {
  const { open, setOpen, totalQty } = useCart();
  const { persona } = usePersona();

  const personaLabel = {
    expert: "Technical Cart",
    explorer: "Your Collection",
    saver: "Your Savings",
  }[persona];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[380px] bg-nova-dark border-l border-white/[0.07] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-nova-green" />
                <span className="font-semibold text-white text-sm">{personaLabel}</span>
                <span className="rounded-full bg-nova-green/20 text-nova-green text-[10px] font-bold px-2 py-0.5">
                  {totalQty}
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-2 hover:bg-white/[0.06] text-nova-light/40 hover:text-white transition-colors"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Persona body */}
            <div className="flex-1 overflow-hidden">
              {persona === "expert"   && <ExpertCart />}
              {persona === "explorer" && <ExplorerCart />}
              {persona === "saver"    && <SaverCart />}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
