"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/lib/unsplash";
import { cn } from "@/lib/utils";

/* ── Nova Apex flagship specs (shown in expert panel feature) ── */
const specs = [
  { param: "Coil Resistance",     value: "0.3 Ω",        note: "Sub-ohm mesh"      },
  { param: "Operating Wattage",   value: "20 – 80 W",    note: "Fully adjustable"  },
  { param: "Battery Capacity",    value: "1,800 mAh",    note: "USB-C, 55 min"     },
  { param: "Tank Capacity",       value: "5.5 mL",       note: "Top-fill"          },
  { param: "VG / PG Ratio",       value: "70 / 30",      note: "High-VG optimised" },
  { param: "Nicotine Range",      value: "0 – 6 mg/mL",  note: "Freebase only"     },
  { param: "Airflow",             value: "Adjustable",   note: "DTL / restricted"  },
  { param: "Display",             value: "OLED",         note: "Wattage & puff ctr"},
];

/* ── Compatibility matrix ── */
type Status = "optimal" | "good" | "usable" | "caution" | "warning" | "incompatible";

const matrix: { consumable: string; sku: string; pod: Status; refillable: Status }[] = [
  { consumable: "Salt Nic 20mg",  sku: "SN-20", pod: "optimal",      refillable: "caution"      },
  { consumable: "Salt Nic 10mg",  sku: "SN-10", pod: "good",         refillable: "usable"       },
  { consumable: "Freebase 3mg",   sku: "FB-03", pod: "usable",       refillable: "optimal"      },
  { consumable: "Freebase 6mg",   sku: "FB-06", pod: "usable",       refillable: "optimal"      },
  { consumable: "High-VG 70/30",  sku: "HV-70", pod: "warning",      refillable: "optimal"      },
  { consumable: "Low-VG 50/50",   sku: "LV-50", pod: "optimal",      refillable: "good"         },
  { consumable: "MTL E-liquid",   sku: "MT-RL", pod: "good",         refillable: "incompatible" },
];

const statusDef: Record<Status, { label: string; cls: string; bg: string }> = {
  optimal:      { label: "✓ Optimal",  cls: "text-nova-green",          bg: "bg-nova-green/10"   },
  good:         { label: "✓ Good",     cls: "text-nova-green",       bg: "bg-nova-green/5"    },
  usable:       { label: "○ Usable",   cls: "text-nova-light",      bg: ""                  },
  caution:      { label: "⚠ Caution", cls: "text-nova-coral",         bg: "bg-nova-coral/10"  },
  warning:      { label: "⚠ High-VG", cls: "text-nova-coral font-bold",bg: "bg-nova-coral/15" },
  incompatible: { label: "✗ N/A",      cls: "text-nova-light",      bg: ""                  },
};

const container = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.04 } },
};
const row = {
  hidden: { opacity: 0, x: -8 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

export function ExpertPanel() {
  const [selectedDevice, setSelectedDevice] = useState<"pod" | "refillable">("pod");

  const warnings = selectedDevice === "pod"
    ? matrix.filter(m => m.pod === "warning" || m.pod === "caution")
    : matrix.filter(m => m.refillable === "warning" || m.refillable === "caution");

  return (
    <motion.section
      key="expert"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="w-full max-w-6xl mx-auto px-6 py-16 space-y-16"
    >
      {/* ── Top grid: image + spec table ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Left — image + metrics */}
        <div className="space-y-6">
          <motion.div
            layoutId="product-image-frame"
            className="relative aspect-square rounded-2xl overflow-hidden border border-nova-green/20 bg-white/[0.03]"
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
          >
            <Image
              src={PHOTOS.product}
              alt="Nova Apex — technical view"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/50 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
              {["ISO 9001", "TPD Compliant", "Lab Verified"].map(tag => (
                <Badge key={tag} className="bg-nova-green text-nova-dark font-semibold text-xs">{tag}</Badge>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Efficiency",    value: "98.2%"    },
              { label: "Draw Latency",  value: "< 20 ms"  },
              { label: "Temp Stability",value: "± 0.5 °C" },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl border border-nova-green/20 bg-nova-green/[0.07] p-3">
                <p className="text-xl font-bold text-nova-green">{value}</p>
                <p className="text-xs text-nova-light mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — spec table */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-nova-green mb-2">
              Technical Specification
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-nova-light">Nova Apex</h2>
            <p className="mt-3 text-nova-light text-sm leading-relaxed">
              Flagship sub-ohm refill device. Every parameter optimised for consistent
              flavour delivery, battery longevity, and cloud production without compromise.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="rounded-xl border border-white/[0.07] overflow-hidden"
          >
            <Table>
              <TableHeader>
                <TableRow className="bg-nova-green/[0.06] hover:bg-nova-green/[0.06] border-white/[0.07]">
                  <TableHead className="font-semibold text-nova-light w-[40%]">Parameter</TableHead>
                  <TableHead className="font-semibold text-nova-light">Value</TableHead>
                  <TableHead className="font-semibold text-nova-light text-right">Note</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {specs.map((s) => (
                  <motion.tr
                    key={s.param}
                    variants={row}
                    className="border-b border-white/[0.05] hover:bg-nova-green/[0.04] transition-colors"
                  >
                    <TableCell className="font-medium text-sm text-nova-light">{s.param}</TableCell>
                    <TableCell className="font-mono text-sm text-nova-green">{s.value}</TableCell>
                    <TableCell className="text-xs text-nova-light text-right">{s.note}</TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </motion.div>

          <div className="flex gap-3 pt-2">
            <Button className="flex-1 bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full">
              Add to Cart — £89.99
            </Button>
            <Button variant="outline" className="border-nova-green/30 text-nova-green hover:bg-nova-green/[0.08]">
              Datasheet
            </Button>
          </div>
        </div>
      </div>

      {/* ── Compatibility Matrix ── */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 space-y-6">

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-nova-green mb-1">
            Compatibility Matrix
          </p>
          <h3 className="text-xl font-bold text-nova-light">Device × Consumable Selection</h3>
          <p className="mt-1.5 text-nova-light text-sm">
            Select your device type to see compatible consumables and receive technical alerts.
          </p>
        </div>

        {/* Device selector */}
        <div className="inline-flex p-1 rounded-xl border border-white/[0.08] bg-white/[0.03] gap-1">
          {(["pod", "refillable"] as const).map(device => (
            <button
              key={device}
              onClick={() => setSelectedDevice(device)}
              className={cn(
                "relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                selectedDevice === device
                  ? "text-nova-dark"
                  : "text-nova-light hover:text-nova-green"
              )}
            >
              {selectedDevice === device && (
                <motion.span
                  layoutId="device-pill"
                  className="absolute inset-0 rounded-lg bg-nova-green"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {device === "pod" ? "Pod System (Bar / Cube)" : "Refill System (Flow / Apex)"}
              </span>
            </button>
          ))}
        </div>

        {/* Warnings */}
        <AnimatePresence mode="wait">
          {warnings.length > 0 && (
            <motion.div
              key={selectedDevice + "-warnings"}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-nova-coral/30 bg-nova-coral/[0.08] px-4 py-3 space-y-1"
            >
              <p className="text-xs font-semibold text-nova-coral">Compatibility Alerts for selected device:</p>
              {warnings.map(w => {
                const st = selectedDevice === "pod" ? w.pod : w.refillable;
                return (
                  <p key={w.sku} className="text-xs text-nova-light leading-snug">
                    · <span className="font-mono text-nova-coral">{w.sku}</span>{" "}
                    {w.consumable} — {st === "warning"
                      ? "High-VG detected: increased coil wear expected on high-resistance pods."
                      : "Use with caution: performance may vary outside optimal parameters."}
                  </p>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Matrix table */}
        <div className="rounded-xl border border-white/[0.06] overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.025]">
                <TableHead className="text-nova-light text-xs uppercase tracking-wider font-medium w-[36%]">Consumable</TableHead>
                <TableHead className="text-nova-light text-xs uppercase tracking-wider font-medium w-[14%]">SKU</TableHead>
                <TableHead
                  className={cn(
                    "text-xs uppercase tracking-wider font-medium transition-colors duration-300",
                    selectedDevice === "pod" ? "text-nova-green" : "text-nova-light"
                  )}
                >
                  Pod System
                </TableHead>
                <TableHead
                  className={cn(
                    "text-xs uppercase tracking-wider font-medium transition-colors duration-300",
                    selectedDevice === "refillable" ? "text-nova-green" : "text-nova-light"
                  )}
                >
                  Refill System
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {matrix.map(m => {
                const podDef  = statusDef[m.pod];
                const refDef  = statusDef[m.refillable];
                const activePod = selectedDevice === "pod";
                return (
                  <TableRow
                    key={m.sku}
                    className="border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                  >
                    <TableCell className="font-medium text-sm text-nova-light">{m.consumable}</TableCell>
                    <TableCell className="font-mono text-xs text-nova-light">{m.sku}</TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "text-xs font-medium rounded-md px-2 py-0.5 transition-all duration-300",
                          podDef.cls,
                          activePod ? podDef.bg : "opacity-30"
                        )}
                      >
                        {podDef.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "text-xs font-medium rounded-md px-2 py-0.5 transition-all duration-300",
                          refDef.cls,
                          !activePod ? refDef.bg : "opacity-30"
                        )}
                      >
                        {refDef.label}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-nova-light leading-snug">
          * Compatibility ratings are based on coil resistance, VG/PG viscosity, and wicking capacity.
          High-VG liquids (≥70% VG) require coil resistance ≤0.8Ω for optimal performance.
        </p>
      </div>
    </motion.section>
  );
}
