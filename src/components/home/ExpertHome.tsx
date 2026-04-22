"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PHOTOS } from "@/lib/unsplash";
import { usePersona } from "@/context/PersonaContext"; // Added

const metrics = [
  { value: "98.2%",    label: "Coil Efficiency"   },
  { value: "< 20 ms",  label: "Draw Latency"       },
  { value: "± 0.5 °C", label: "Temp Stability"     },
  { value: "3,500",    label: "Puff Rating"         },
];

const devices = [
  {
    name: "Nova Apex Pro",
    tag: "Flagship",
    price: "£49.99",
    resistance: "0.8 Ω",
    wattage: "12–18 W",
    battery: "1,100 mAh",
    image: PHOTOS.product,
    highlight: true,
  },
  {
    name: "Nova Pro+",
    tag: "New",
    price: "£64.99",
    resistance: "0.5 Ω",
    wattage: "18–30 W",
    battery: "1,500 mAh",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=500&auto=format&fit=crop&q=80",
    highlight: false,
  },
  {
    name: "Nova Slim",
    tag: null,
    price: "£39.99",
    resistance: "1.2 Ω",
    wattage: "8–12 W",
    battery: "800 mAh",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=500&auto=format&fit=crop&q=80",
    highlight: false,
  },
];

function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 22 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  };
}

export function ExpertHome() {
  const { metadata } = usePersona(); // Hook initialized

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12 space-y-20">

      {/* ── Hero ── */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div {...fadeUp(0)} className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-nova-green">
              {metadata.title} · 2026 Lineup
            </p>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-[1.05]">
              Precision.<br />
              <span className="text-nova-green">Engineered.</span>
            </h1>
          </motion.div>

          <motion.p {...fadeUp(0.1)} className="text-nova-light/55 leading-relaxed max-w-lg">
            Focusing on {metadata.motivation.toLowerCase()}, every Nova device is engineered 
            to an ISO 9001 standard. Lab-verified formulations — no marketing,
            just measurable performance.
          </motion.p>

          <motion.div {...fadeUp(0.15)} className="grid grid-cols-2 gap-3">
            {metrics.map(m => (
              <div key={m.label} className="rounded-xl border border-nova-green/20 bg-nova-green/[0.06] p-4">
                <p className="text-2xl font-bold text-nova-green">{m.value}</p>
                <p className="text-xs text-nova-light/40 mt-1">{m.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="flex gap-3">
            <Button className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-semibold rounded-full px-7">
              View Specifications
            </Button>
            <Button variant="outline" className="border-nova-green/30 text-nova-green hover:bg-nova-green/[0.08] rounded-full px-7">
              Datasheet PDF
            </Button>
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-nova-green/15"
        >
          <Image src={PHOTOS.product} alt="Nova Apex Pro" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-nova-dark/60 to-nova-green/[0.08]" />
          <div className="absolute top-4 left-4 flex gap-2">
            {["ISO 9001", "TPD Compliant", "Lab Verified"].map(t => (
              <Badge key={t} className="bg-nova-green text-nova-dark font-semibold text-xs">{t}</Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Device Comparison ── */}
      <div className="space-y-6">
        <motion.div {...fadeUp(0.25)}>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-nova-green mb-2">
            Device Lineup
          </p>
          <h2 className="text-3xl font-bold text-white">Choose your platform.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {devices.map((d, i) => (
            <motion.div key={d.name} {...fadeUp(0.3 + i * 0.08)}>
              <div className={`relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 hover:border-nova-green/40 ${
                d.highlight
                  ? "border-nova-green/40 bg-nova-green/[0.06] shadow-lg shadow-nova-green/10"
                  : "border-white/[0.07] bg-white/[0.02]"
              }`}>
                {d.tag && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge className={d.highlight
                      ? "bg-nova-green text-nova-dark font-bold"
                      : "bg-white/10 text-white/70 border border-white/20"
                    }>{d.tag}</Badge>
                  </div>
                )}
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={d.image} alt={d.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/70 to-transparent" />
                </div>
                <div className="p-5 space-y-4">
                  <div>
                    <p className="font-bold text-white text-lg">{d.name}</p>
                    <p className="text-nova-green font-semibold text-xl mt-0.5">{d.price}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[
                      { v: d.resistance, l: "Resistance" },
                      { v: d.wattage,    l: "Wattage"    },
                      { v: d.battery,    l: "Battery"    },
                    ].map(({ v, l }) => (
                      <div key={l} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                        <p className="text-xs font-mono text-nova-green/80">{v}</p>
                        <p className="text-[9px] text-nova-light/30 mt-0.5 uppercase tracking-wider">{l}</p>
                      </div>
                    ))}
                  </div>
                  <Button
                    className={`w-full rounded-full font-semibold text-sm ${
                      d.highlight
                        ? "bg-nova-green hover:bg-nova-green/90 text-nova-dark"
                        : "border border-white/10 bg-transparent hover:bg-white/[0.05] text-white"
                    }`}
                    variant={d.highlight ? "default" : "outline"}
                  >
                    {d.highlight ? "Add to Cart" : "Learn More"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Compliance strip ── */}
      <motion.div
        {...fadeUp(0.4)}
        className="flex flex-wrap gap-x-8 gap-y-3 justify-center border-t border-white/[0.06] pt-10"
      >
        {["ISO 9001:2015 Certified", "TPD Article 20 Compliant", "SGS Lab Tested", "CE & RoHS Marked", "UK MHRA Registered"].map(t => (
          <span key={t} className="text-xs text-nova-light/25 font-medium">{t}</span>
        ))}
      </motion.div>
    </div>
  );
}