"use client";

import { createContext, useContext, useState, useMemo } from "react";
import { PHOTOS } from "@/lib/unsplash";

export interface CartItem {
  id: string;
  name: string;
  sku: string;
  flavor: string;
  price: number;
  quantity: number;
  image: string;
  vgRatio: string;
  resistance: string;
}

interface CartContextValue {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  subtotal: number;
  total: number;
  totalQty: number;
  discountPct: number;
  savingsAmount: number;
  nextTierQty: number;
  nextTierDiscount: number;
}

const TIERS = [
  { minQty: 3, discount: 0.15 },
  { minQty: 2, discount: 0.10 },
  { minQty: 1, discount: 0.00 },
];

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "apex-cedar",
      name: "Nova Apex Pro",
      sku: "NVP-001-CM",
      flavor: "Cedarwood Mint",
      price: 49.99,
      quantity: 1,
      image: PHOTOS.product,
      vgRatio: "70/30",
      resistance: "1.2 Ω",
    },
  ]);
  const [open, setOpen] = useState(false);

  const totalQty = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.quantity, 0), [items]);

  const currentTier = TIERS.find(t => totalQty >= t.minQty) ?? TIERS[TIERS.length - 1];
  const nextTier = [...TIERS].reverse().find(t => t.minQty > totalQty);

  const discountPct = currentTier.discount;
  const savingsAmount = subtotal * discountPct;
  const total = subtotal - savingsAmount;
  const nextTierQty = nextTier ? nextTier.minQty - totalQty : 0;
  const nextTierDiscount = nextTier ? nextTier.discount : discountPct;

  const addItem = (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    const qty = item.quantity ?? 1;
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { ...item, quantity: qty }];
    });
    setOpen(true);
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) { removeItem(id); return; }
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  return (
    <CartContext.Provider value={{
      items, open, setOpen,
      addItem, removeItem, updateQty,
      subtotal, total, totalQty,
      discountPct, savingsAmount,
      nextTierQty, nextTierDiscount,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
