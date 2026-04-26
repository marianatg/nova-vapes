"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";
import { cn } from "@/lib/utils";

const BASE_LINKS = [
  { label: "Devices",   href: "/category/devices"  },
  { label: "Pods",      href: "/category/pods"     },
  { label: "E-Liquids", href: "/category/eliquids" },
  { label: "Bundles",   href: "/bundles"           },
];

const navLinks: Record<string, { label: string; href: string }[]> = {
  expert:    BASE_LINKS,
  explorer:  BASE_LINKS,
  saver:     BASE_LINKS,
  universal: BASE_LINKS,
};

const accentColor: Record<string, string> = {
  expert:    "hover:text-nova-green",
  explorer:  "hover:text-nova-violet",
  saver:     "hover:text-nova-coral",
  universal: "hover:text-nova-green",
};

const badgeColor: Record<string, string> = {
  expert:    "bg-nova-green text-nova-dark",
  explorer:  "bg-nova-violet text-white",
  saver:     "bg-nova-coral text-white",
  universal: "bg-nova-green text-nova-dark",
};

export function Navbar() {
  const { persona } = usePersona();
  const { totalQty, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/[0.06] backdrop-blur-md bg-nova-dark/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/">
          <motion.div
            className="shrink-0"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src="/nova-logo.png"
              alt="Nova Vapes"
              width={120}
              height={40}
              className="h-auto w-auto max-h-[40px] object-contain"
              priority
            />
          </motion.div>
        </Link>

        {/* Persona switcher (centre) */}
        <PersonaSwitcher />

        {/* Right — persona nav + cart */}
        <div className="flex items-center gap-4 shrink-0">
          <AnimatePresence mode="wait">
            <motion.nav
              key={persona}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="hidden md:flex items-center gap-5 text-sm text-nova-light"
            >
              {navLinks[persona].map(link => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn("transition-colors duration-200", accentColor[persona])}
                >
                  {link.label}
                </Link>
              ))}
            </motion.nav>
          </AnimatePresence>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open cart"
            className="relative p-2 rounded-full border border-white/[0.1] hover:border-nova-green/40 hover:bg-nova-green/[0.08] transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-nova-light" />
            {totalQty > 0 && (
              <span className={cn(
                "absolute -top-1.5 -right-1.5 min-w-[1.25rem] h-5 px-1 rounded-full flex items-center justify-center text-xs font-bold select-none",
                badgeColor[persona]
              )}>
                {totalQty}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
