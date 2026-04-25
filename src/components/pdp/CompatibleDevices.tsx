"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePersona } from "@/context/PersonaContext";
import { useCart } from "@/context/CartContext";
import { type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentCls = {
  expert:    { text: "text-nova-green",  border: "border-nova-green/25",  badge: "bg-nova-green text-nova-dark",   btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",   spec: "border-nova-green/20 bg-nova-green/[0.05] text-nova-green",   section: "border-nova-green/15 bg-nova-green/[0.03]"   },
  explorer:  { text: "text-nova-violet", border: "border-nova-violet/25", badge: "bg-nova-violet text-white",      btn: "bg-nova-violet hover:bg-nova-violet/90 text-white",     spec: "border-nova-violet/20 bg-nova-violet/[0.05] text-nova-violet", section: "border-nova-violet/15 bg-nova-violet/[0.03]" },
  saver:     { text: "text-nova-coral",  border: "border-nova-coral/25",  badge: "bg-nova-coral text-white",       btn: "bg-nova-coral hover:bg-nova-coral/90 text-white",       spec: "border-nova-coral/20 bg-nova-coral/[0.05] text-nova-coral",   section: "border-nova-coral/15 bg-nova-coral/[0.03]"   },
  universal: { text: "text-nova-green",  border: "border-nova-green/25",  badge: "bg-nova-green text-nova-dark",   btn: "bg-nova-green hover:bg-nova-green/90 text-nova-dark",   spec: "border-nova-green/20 bg-nova-green/[0.05] text-nova-green",   section: "border-nova-green/15 bg-nova-green/[0.03]"   },
};

/* Persona-tailored section copy */
const sectionCopy = {
  expert:    { eyebrow: "Device Compatibility",  heading: "Engineered for these devices",      sub: "Verified coil and VG/PG compatibility — optimal performance on both platforms."          },
  explorer:  { eyebrow: "Made for",              heading: "Find your perfect device match",    sub: "This flavour was crafted to shine on these devices. Pick the one that fits your style." },
  saver:     { eyebrow: "Works with",            heading: "Two devices, one great price",      sub: "Compatible with both options below — bundle a device to unlock up to 23% off."          },
  universal: { eyebrow: "Device Compatibility",  heading: "Precision-matched devices",         sub: "Engineered pairing: flavour intensity and coil compatibility verified for both."         },
};

function DeviceCard({ device }: { device: Product }) {
  const { persona } = usePersona();
  const { addItem } = useCart();
  const cls = accentCls[persona];
  const copy = sectionCopy[persona];
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    setAdded(true);
    addItem({
      id:         device.slug,
      name:       device.name,
      sku:        `NVP-${device.slug.toUpperCase().slice(0, 8)}`,
      flavor:     device.tagline,
      price:      device.price,
      quantity:   1,
      image:      device.image,
      vgRatio:    "50/50",
      resistance: device.resistance ?? "0.8 Ω",
    });
    setTimeout(() => setAdded(false), 2500);
  }

  const specs = [
    device.resistance && { label: "Resistance", value: device.resistance },
    device.wattage    && { label: "Wattage",    value: device.wattage    },
    device.battery    && { label: "Battery",    value: device.battery    },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "rounded-2xl border overflow-hidden transition-all duration-300",
        cls.border,
        "bg-white/[0.02] hover:bg-white/[0.04]"
      )}
    >
      {/* Image */}
      <Link href={`/product/${device.slug}`} className="group block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={device.image}
            alt={device.name}
            fill
            className="object-cover transition-transform duration-600 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/70 via-nova-dark/10 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {device.tag && (
              <Badge className={cn("font-bold text-xs", cls.badge)}>
                {device.tag}
              </Badge>
            )}
            {device.deviceKind && (
              <Badge className="bg-white/10 text-nova-light border border-white/15 text-xs font-medium backdrop-blur-sm">
                {device.deviceKind === "pod-device" ? "Pod System" : "Refill System"}
              </Badge>
            )}
          </div>

          {/* Price overlay */}
          <div className="absolute bottom-3 right-3">
            <span className={cn("text-2xl font-black", cls.text)}>
              £{device.price.toFixed(2)}
            </span>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-5 space-y-4">
        <div>
          <Link href={`/product/${device.slug}`}>
            <h3 className={cn("font-bold text-nova-light text-lg hover:opacity-80 transition-opacity")}>
              {device.name}
            </h3>
          </Link>
          <p className="text-nova-light text-sm mt-0.5">{device.tagline}</p>
        </div>

        {/* Spec chips */}
        {specs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {specs.map(({ label, value }) => (
              <div
                key={label}
                className={cn("rounded-lg border px-3 py-1.5 text-center", cls.spec)}
              >
                <p className="text-xs font-mono font-semibold">{value}</p>
                <p className="text-xs text-nova-light mt-0.5 uppercase tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* CTAs */}
        <div className="flex gap-2 pt-1">
          <Button
            onClick={handleAdd}
            className={cn("flex-1 font-semibold rounded-full h-10 gap-2 text-sm", cls.btn)}
          >
            <ShoppingBag className="w-4 h-4" />
            {added ? "Added ✓" : `Add Device — £${device.price.toFixed(2)}`}
          </Button>
          <Link href={`/product/${device.slug}`}>
            <Button
              variant="outline"
              className={cn("rounded-full h-10 px-4 text-sm font-semibold border", cls.border, cls.text, "hover:opacity-80 bg-transparent")}
            >
              View →
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

interface Props {
  devices: Product[];
  productCategory: "pod" | "eliquid";
}

export function CompatibleDevices({ devices, productCategory }: Props) {
  const { persona } = usePersona();
  const cls = accentCls[persona];
  const copy = sectionCopy[persona];

  if (devices.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="space-y-6"
    >
      {/* Section header */}
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Zap className={cn("w-3.5 h-3.5", cls.text)} />
            <p className={cn("text-xs font-semibold uppercase tracking-widest", cls.text)}>
              {copy.eyebrow} {productCategory === "pod" ? "Pod Devices" : "Refill Devices"}
            </p>
          </div>
          <h2 className="text-2xl font-bold text-nova-light">{copy.heading}</h2>
          <p className="text-nova-light text-sm mt-1.5 max-w-lg">{copy.sub}</p>
        </div>
        <Link
          href="/category/devices"
          className={cn("text-sm font-medium transition-colors hover:opacity-75 shrink-0", cls.text)}
        >
          View all devices →
        </Link>
      </div>

      {/* Device cards — 2-column grid (max 2 devices per consumable type) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {devices.map(device => (
          <DeviceCard key={device.slug} device={device} />
        ))}
      </div>

      {/* Saver: bundle nudge callout */}
      {persona === "saver" && (
        <div className={cn("rounded-xl border px-5 py-3.5 text-sm text-nova-light", cls.section)}>
          <span className={cn("font-semibold", cls.text)}>Bundle & Save: </span>
          add this {productCategory === "pod" ? "pod" : "e-liquid"} with a compatible device and save up to{" "}
          <strong className="text-white">23%</strong> vs buying separately.{" "}
          <Link href="/bundles" className={cn("underline underline-offset-2 font-semibold", cls.text)}>
            View bundles →
          </Link>
        </div>
      )}

      {/* Expert: compatibility note */}
      {persona === "expert" && (
        <div className={cn("rounded-xl border px-5 py-3.5 text-xs text-nova-light leading-relaxed", cls.section)}>
          <span className={cn("font-semibold", cls.text)}>Compatibility verified: </span>
          {productCategory === "pod"
            ? "All pods are 50/50 VG/PG salt-nicotine formulation. Optimal coil range: 0.8–1.2Ω at 11–20W."
            : "All e-liquids are 70/30 high-VG formulation. Optimal coil range: 0.3–0.6Ω at 15–80W."}
        </div>
      )}
    </motion.div>
  );
}
