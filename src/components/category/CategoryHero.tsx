"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePersona } from "@/context/PersonaContext";
import { type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

/* ── Filter definitions ── */
const DEVICE_FILTERS = [
  { id: "all",           label: "All Devices"     },
  { id: "pod-device",    label: "Pod Systems"      },
  { id: "refill-device", label: "Refill Systems"   },
];

const CONSUMABLE_FILTERS = [
  { id: "all",     label: "All"     },
  { id: "tobacco", label: "Tobacco" },
  { id: "menthol", label: "Menthol" },
  { id: "fruity",  label: "Fruity"  },
];

/* ── Background gradients per filter state ── */
const filterGradient: Record<string, string> = {
  all:           "from-nova-dark via-nova-dark to-nova-dark",
  "pod-device":  "from-nova-dark via-[#0a1a0b] to-nova-dark",
  "refill-device":"from-nova-dark via-[#100a1a] to-nova-dark",
  tobacco:       "from-nova-dark via-[#1a100a] to-nova-dark",
  menthol:       "from-nova-dark via-[#0a1a16] to-nova-dark",
  fruity:        "from-nova-dark via-[#1a0a14] to-nova-dark",
};

const filterAccentGlow: Record<string, string> = {
  all:           "",
  "pod-device":  "bg-nova-green/[0.06]",
  "refill-device":"bg-nova-violet/[0.06]",
  tobacco:       "bg-[#c08040]/[0.08]",
  menthol:       "bg-[#40c0a0]/[0.08]",
  fruity:        "bg-nova-coral/[0.07]",
};

/* ── Persona-adaptive hero copy ── */
const heroCopy: Record<string, Record<string, { eyebrow: string; heading: string; sub: string }>> = {
  expert: {
    devices:  { eyebrow: "Hardware Catalogue",  heading: "Precision-engineered devices",           sub: "Filter by system type. Every spec verified."                     },
    pods:     { eyebrow: "Pod Catalogue",        heading: "Salt-nic pods, lab tested",              sub: "Filter by flavour family. 50/50 VG/PG, 0.8–1.2Ω optimal range." },
    eliquids: { eyebrow: "E-Liquid Catalogue",   heading: "High-VG formulations, verified",         sub: "Filter by flavour profile. 70/30 VG/PG, 0.3–0.6Ω optimal range."},
  },
  explorer: {
    devices:  { eyebrow: "Discover Hardware",   heading: "Find your signature device",             sub: "Every system tells a different story. Start exploring."           },
    pods:     { eyebrow: "Flavour Journeys",     heading: "Taste something unexpected",             sub: "Explore by flavour mood — from earthy tobacco to tropical bursts." },
    eliquids: { eyebrow: "Liquid Explorations",  heading: "Atmosphere in every inhale",             sub: "Immerse yourself in flavour families crafted to inspire."          },
  },
  saver: {
    devices:  { eyebrow: "Value Devices",        heading: "Maximum hardware, minimum spend",        sub: "More device for less. Filter and compare."                        },
    pods:     { eyebrow: "Pod Deals",            heading: "Great flavour, great price",             sub: "Bundle 3+ pods to save 15%. Filter by flavour to find your go-to."},
    eliquids: { eyebrow: "E-Liquid Deals",       heading: "Your daily vape, at better value",       sub: "Filter by flavour family and find the bottles worth stocking up on."},
  },
  universal: {
    devices:  { eyebrow: "Device Range",         heading: "Precision tools, curated",               sub: "Filter by system type. Every device precision-matched."            },
    pods:     { eyebrow: "Pod Range",            heading: "Engineered flavour, every draw",         sub: "Filter by flavour family. Coil compatibility verified."            },
    eliquids: { eyebrow: "E-Liquid Range",       heading: "Atmosphere, distilled",                  sub: "Filter by flavour profile. High-VG precision formulations."        },
  },
};

/* ── Persona pill styles ── */
const pillStyle: Record<string, { active: string; inactive: string; indicator: string }> = {
  expert:    { active: "text-nova-green",  inactive: "text-nova-light hover:text-nova-green",  indicator: "bg-nova-green"  },
  explorer:  { active: "text-nova-violet", inactive: "text-nova-light hover:text-nova-violet", indicator: "bg-nova-violet" },
  saver:     { active: "text-nova-coral",  inactive: "text-nova-light hover:text-nova-coral",  indicator: "bg-nova-coral"  },
  universal: { active: "text-nova-green",  inactive: "text-nova-light hover:text-nova-green",  indicator: "bg-nova-green"  },
};

interface Props {
  slug: string;
  activeFilter: string;
  onFilterChange: (f: string) => void;
  counts: Record<string, number>;
}

export function CategoryHero({ slug, activeFilter, onFilterChange, counts }: Props) {
  const { persona } = usePersona();
  const filters = slug === "devices" ? DEVICE_FILTERS : CONSUMABLE_FILTERS;
  const copy = heroCopy[persona]?.[slug] ?? heroCopy.expert[slug];
  const ps = pillStyle[persona];
  const totalCount = counts["all"] ?? 0;

  return (
    <div className="relative overflow-hidden">
      {/* Animated background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={cn(
            "absolute inset-0 bg-gradient-to-br",
            filterGradient[activeFilter] ?? filterGradient.all
          )}
        />
      </AnimatePresence>

      {/* Accent glow overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`glow-${activeFilter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={cn("absolute inset-0", filterAccentGlow[activeFilter])}
        />
      </AnimatePresence>

      {/* Decorative count watermark */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 select-none pointer-events-none"
        aria-hidden
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeFilter}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.04, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="text-[160px] font-black text-white leading-none"
          >
            {counts[activeFilter] ?? totalCount}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-14 space-y-8">

        {/* Eyebrow + headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className={cn("text-xs font-semibold uppercase tracking-[0.3em] mb-3", ps.active)}>
            Nova Vapes · {copy.eyebrow}
          </p>
          <h1 className="text-5xl font-black text-nova-light leading-tight">
            {copy.heading}
          </h1>
          <p className="text-nova-light mt-3 text-sm max-w-md leading-relaxed">
            {copy.sub}
          </p>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-1 flex-wrap"
        >
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            const count = counts[f.id] ?? 0;
            return (
              <button
                key={f.id}
                onClick={() => onFilterChange(f.id)}
                className={cn(
                  "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                  isActive ? ps.active : ps.inactive
                )}
              >
                {/* Spring-animated pill background */}
                {isActive && (
                  <motion.span
                    layoutId="category-filter-pill"
                    className="absolute inset-0 rounded-full border border-white/[0.12] bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f.label}</span>
                <span className={cn(
                  "relative rounded-full px-1.5 py-0.5 text-xs font-bold",
                  isActive
                    ? cn(ps.indicator, "text-nova-dark bg-opacity-100")
                    : "bg-white/[0.08] text-nova-light"
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center gap-6 text-xs text-nova-light pt-1 flex-wrap"
        >
          {filters.filter(f => f.id !== "all").map(f => (
            <span key={f.id} className="flex items-center gap-1.5">
              <span className={cn(
                "w-1.5 h-1.5 rounded-full",
                activeFilter === f.id ? ps.indicator : "bg-white/20"
              )} />
              <span className={activeFilter === f.id ? "text-white font-semibold" : ""}>
                {f.label}: <strong className="text-white">{counts[f.id] ?? 0}</strong>
              </span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-nova-dark to-transparent" />
    </div>
  );
}
