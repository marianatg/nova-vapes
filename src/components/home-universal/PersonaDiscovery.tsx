"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { usePersona, type PersonaType } from "@/context/PersonaContext";
import { PHOTOS } from "@/lib/unsplash";
import { cn } from "@/lib/utils";

const PATHS: {
  persona:  PersonaType;
  eyebrow:  string;
  heading:  string;
  sub:      string;
  cta:      string;
  image:    string;
  gradFrom: string;
  btnCls:   string;
}[] = [
  {
    persona:  "expert",
    eyebrow:  "For the Technician",
    heading:  "Advanced Tech\n& App Control",
    sub:      "Sub-ohm specs. Verified coil compatibility. Wattage precision that reads like a spec sheet.",
    cta:      "Enter Expert",
    image:    PHOTOS.product,
    gradFrom: "from-nova-green/30",
    btnCls:   "bg-nova-green text-nova-dark hover:bg-nova-green/90",
  },
  {
    persona:  "explorer",
    eyebrow:  "For the Discoverer",
    heading:  "Botanical Flavors\n& Atmosphere",
    sub:      "Curated flavour journeys. Atmospheric hardware. Every draw is a new world to inhabit.",
    cta:      "Enter Explorer",
    image:    PHOTOS.explorer[1],
    gradFrom: "from-nova-violet/30",
    btnCls:   "bg-nova-violet text-white hover:bg-nova-violet/90",
  },
  {
    persona:  "saver",
    eyebrow:  "For the Smart Buyer",
    heading:  "Bundles &\nSubscription Value",
    sub:      "Save up to 23% on pre-matched kits. Cost-per-puff maths, done for you.",
    cta:      "Enter Saver",
    image:    PHOTOS.saver,
    gradFrom: "from-nova-coral/30",
    btnCls:   "bg-nova-coral text-white hover:bg-nova-coral/90",
  },
];

export function PersonaDiscovery() {
  const { setPersona } = usePersona();
  const router = useRouter();

  function enter(persona: PersonaType) {
    setPersona(persona);
    router.push("/");
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 space-y-8">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-2"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-green">
          Choose Your Experience
        </p>
        <h2 className="text-4xl font-black tracking-[-0.04em] text-nova-light">
          Every vaper is different.
        </h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          Pick the journey that fits you — your homepage, products, and recommendations change instantly.
        </p>
      </motion.div>

      {/* 3-column persona grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PATHS.map(({ persona, eyebrow, heading, sub, cta, image, gradFrom, btnCls }, i) => (
          <motion.button
            key={persona}
            onClick={() => enter(persona)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative group rounded-2xl overflow-hidden aspect-[3/4] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-nova-green"
          >
            {/* Background image */}
            <Image
              src={image}
              alt={heading.replace("\n", " ")}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark base + persona accent tint + bottom fade */}
            <div className="absolute inset-0 bg-nova-dark/55" />
            <div className={cn("absolute inset-0 bg-gradient-to-t to-transparent via-transparent", gradFrom)} />
            <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/90 via-nova-dark/20 to-transparent" />

            {/* Copy */}
            <div className="absolute inset-0 flex flex-col justify-end p-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/55">
                {eyebrow}
              </p>
              <h3 className="text-3xl font-black tracking-[-0.04em] text-white leading-tight whitespace-pre-line">
                {heading}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">{sub}</p>
              <div className={cn(
                "inline-flex items-center gap-1.5 self-start rounded-full px-5 py-2.5 text-sm font-bold transition-all mt-1",
                btnCls
              )}>
                {cta}
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
