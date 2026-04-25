"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Gauge, Thermometer, Battery } from "lucide-react";

const METRICS = [
  { value: "98.2%",    label: "Coil Efficiency",  sub: "Mesh-optimised",     Icon: Zap         },
  { value: "< 20 ms",  label: "Draw Latency",      sub: "Instant activation", Icon: Gauge       },
  { value: "± 0.5 °C", label: "Temp Stability",    sub: "Thermal precision",  Icon: Thermometer },
  { value: "1,800 mAh",label: "Max Battery",        sub: "Nova Apex",          Icon: Battery     },
] as const;

const COMPLIANCE = [
  "ISO 9001:2015 Certified",
  "TPD Article 20 Compliant",
  "SGS Lab Tested",
  "CE & RoHS Marked",
  "UK MHRA Registered",
] as const;

export function TechTrustStrip() {
  return (
    <section className="border-y border-white/5 bg-nova-dark">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
        >

          {/* ── Col 1: Section authority label ── */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-nova-green shrink-0" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-green">
                Technical Verification
              </p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every device. Every batch. Independently verified before it ships.
            </p>
          </div>

          {/* ── Col 2: 2×2 metric tiles ── */}
          <div className="grid grid-cols-2 gap-3">
            {METRICS.map(({ value, label, sub, Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className="group rounded-xl border border-nova-green/20 bg-white/[0.02] hover:bg-nova-green/5 px-4 py-4 transition-colors duration-300 cursor-default"
              >
                <Icon className="w-5 h-5 text-nova-green mb-2.5" />
                <p className="text-xl font-bold text-nova-green font-mono leading-none">{value}</p>
                <p className="text-xs font-medium text-nova-light mt-1.5">{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
              </motion.div>
            ))}
          </div>

          {/* ── Col 3: Compliance badges ── */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-green mb-4">
              Compliance
            </p>
            {COMPLIANCE.map(c => (
              <div key={c} className="flex items-center gap-2.5">
                <span className="w-1 h-1 rounded-full bg-nova-green shrink-0" />
                <span className="text-xs text-muted-foreground">{c}</span>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
