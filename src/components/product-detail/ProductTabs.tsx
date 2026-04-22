"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = ["Description", "Technical Specs", "Reviews"] as const;
type Tab = (typeof TABS)[number];

const specs = [
  { param: "Nicotine Strength", value: "20 mg/mL",   note: "Salt nicotine"   },
  { param: "VG / PG Ratio",     value: "70 / 30",    note: "Cloud optimised" },
  { param: "Coil Resistance",   value: "0.8 Ω",      note: "Mesh ceramic"    },
  { param: "Wattage Range",     value: "12 – 18 W",  note: "Auto-regulated"  },
  { param: "Puff Count",        value: "≈ 3,500",    note: "±5% tolerance"   },
  { param: "Battery",           value: "1,100 mAh",  note: "USB-C, 45 min"   },
  { param: "Juice Capacity",    value: "8.5 mL",     note: "Leak-proof pod"  },
  { param: "Airflow",           value: "Adjustable", note: "3-step MTL/DTL"  },
  { param: "Dimensions",        value: "127 × 34 mm",note: "Ultra-slim"      },
  { param: "Weight",            value: "52 g",       note: "Empty"           },
];

const reviews = [
  {
    name: "Margaux T.", date: "March 2026", rating: 5, verified: true,
    text: "The Cedarwood Mint flavour is exceptional — genuinely complex, not synthetic. The build quality feels leagues above anything I've used before. Three months in and the draw hasn't degraded at all.",
  },
  {
    name: "Oliver K.", date: "February 2026", rating: 5, verified: true,
    text: "Spent weeks researching before buying. The ceramic coil is the real differentiator — consistent temperature, no burnt hits whatsoever. Plum Bergamot is now my permanent flavour.",
  },
  {
    name: "Siena M.", date: "January 2026", rating: 4, verified: true,
    text: "Stunning device. Battery life is genuinely impressive for the size — 3–4 days between charges. Only small gripe is the USB-C port feels slightly recessed, but it's a minor detail.",
  },
  {
    name: "James P.", date: "January 2026", rating: 5, verified: false,
    text: "The adjustable airflow is the feature I didn't know I needed. Full MTL gives the closest thing to a proper cigarette draw I've found. The aesthetic is also just stunning.",
  },
];

const features = [
  { icon: "◈", title: "Ceramic Mesh Coil",  body: "Flavour-pure heating at the molecular level. No metallic interference, no dry hits." },
  { icon: "⊕", title: "ThermoBalance™",     body: "Proprietary temperature regulation keeps every draw consistent, from first puff to last." },
  { icon: "⌁", title: "Leak-Proof Pod",     body: "Triple-sealed pod mechanism — verified across 5,000+ insertion cycles in stress testing." },
  { icon: "◻", title: "Adjustable Airflow", body: "Three-position MTL-to-DTL dial. Find your draw, lock it in." },
];

export default function ProductTabs() {
  const [active, setActive] = useState<Tab>("Description");

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14 py-20">

      {/* Tab bar */}
      <div className="flex gap-8 border-b border-white/[0.07] mb-14">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={cn(
              "relative pb-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none",
              active === tab ? "text-white" : "text-nova-light/35 hover:text-nova-light/65"
            )}
          >
            {tab}
            {active === tab && (
              <motion.div
                layoutId="tab-line"
                className="absolute bottom-0 left-0 right-0 h-px bg-nova-green"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[400px]">

        {/* ── Description ── */}
        {active === "Description" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-14"
          >
            <div className="space-y-6">
              <h2
                className="text-[clamp(2rem,4vw,3.5rem)] font-light text-white leading-tight"              >
                Precision meets<br />
                <em className="not-italic text-nova-green">pleasure</em>.
              </h2>
              <div className="space-y-4 text-nova-light/55 text-sm leading-relaxed">
                <p>
                  The Nova Apex Pro represents our most refined expression of vaping technology.
                  Conceived with the same rigour as high-end audio equipment, every element —
                  from the ceramic mesh coil to the leak-proof pod mechanism — exists to serve
                  one purpose: an uncompromising draw.
                </p>
                <p>
                  Our proprietary ThermoBalance system maintains coil temperature within ±0.5°C
                  throughout each draw, ensuring the first puff delivers the same experience as
                  the three-thousandth. This is what separates the Apex Pro from the category.
                </p>
                <p>
                  Formulated with pharmaceutical-grade PG and VG, our juice range undergoes
                  third-party testing at SGS-certified laboratories before every production run.
                  No shortcuts. No compromise.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {features.map(({ icon, title, body }) => (
                <motion.div
                  key={title}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 group"
                >
                  <span className="text-nova-green text-xl mt-0.5 shrink-0 transition-transform group-hover:scale-110">
                    {icon}
                  </span>
                  <div>
                    <p className="font-semibold text-white text-sm">{title}</p>
                    <p className="text-nova-light/40 text-xs mt-1 leading-relaxed">{body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Technical Specs ── */}
        {active === "Technical Specs" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-6"
          >
            <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.025]">
                    <TableHead className="text-nova-light/40 text-[11px] uppercase tracking-wider font-medium w-[38%]">
                      Parameter
                    </TableHead>
                    <TableHead className="text-nova-light/40 text-[11px] uppercase tracking-wider font-medium">
                      Value
                    </TableHead>
                    <TableHead className="text-nova-light/40 text-[11px] uppercase tracking-wider font-medium text-right">
                      Note
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specs.map((s, i) => (
                    <TableRow
                      key={s.param}
                      className={cn(
                        "border-white/[0.05] transition-colors hover:bg-nova-green/[0.04]",
                        i % 2 !== 0 && "bg-white/[0.015]"
                      )}
                    >
                      <TableCell className="font-medium text-sm text-nova-light/75">{s.param}</TableCell>
                      <TableCell className="font-mono text-sm text-nova-green">{s.value}</TableCell>
                      <TableCell className="text-[11px] text-nova-light/30 text-right">{s.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="flex flex-wrap gap-2">
              {["ISO 9001:2015", "TPD Compliant", "SGS Tested", "CE Marked", "RoHS"].map((t) => (
                <Badge
                  key={t}
                  variant="outline"
                  className="border-nova-green/[0.2] text-nova-green/60 text-[10px] tracking-wide"
                >
                  {t}
                </Badge>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Reviews ── */}
        {active === "Reviews" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-10"
          >
            {/* Summary */}
            <div className="flex items-start gap-10 pb-10 border-b border-white/[0.07]">
              <div className="text-center shrink-0">
                <p className="font-heading text-6xl font-light text-white leading-none">
                  4.9
                </p>
                <div className="flex gap-0.5 mt-2 justify-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-nova-coral text-nova-coral" />
                  ))}
                </div>
                <p className="text-[10px] text-nova-light/30 mt-1.5">2,418 reviews</p>
              </div>

              <div className="flex-1 space-y-2 max-w-xs pt-1">
                {[
                  { s: 5, pct: 87 }, { s: 4, pct: 9 },
                  { s: 3, pct: 3  }, { s: 2, pct: 0 }, { s: 1, pct: 1 },
                ].map(({ s, pct }) => (
                  <div key={s} className="flex items-center gap-2.5">
                    <span className="text-[11px] text-nova-light/30 w-3 text-right">{s}</span>
                    <div className="flex-1 h-0.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 0.3 + s * 0.05, duration: 0.7, ease: "easeOut" }}
                        className="h-full bg-nova-coral rounded-full"
                      />
                    </div>
                    <span className="text-[11px] text-nova-light/25 w-8">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-2 gap-5">
              {reviews.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.018] hover:bg-white/[0.035] transition-colors p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex gap-0.5 mb-1.5">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} className="w-3 h-3 fill-nova-coral text-nova-coral" />
                        ))}
                      </div>
                      <p className="font-semibold text-white text-sm">{r.name}</p>
                      <p className="text-[10px] text-nova-light/30 mt-0.5">{r.date}</p>
                    </div>
                    {r.verified && (
                      <Badge
                        variant="outline"
                        className="border-nova-green/[0.2] text-nova-green/55 text-[10px] shrink-0"
                      >
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-nova-light/55 text-sm leading-relaxed">{r.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
