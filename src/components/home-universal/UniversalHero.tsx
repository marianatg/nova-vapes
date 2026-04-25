"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePersona } from "@/context/PersonaContext";
import { PHOTOS } from "@/lib/unsplash";

const TRUST_BADGES = ["ISO 9001", "TPD Compliant", "Lab Verified"] as const;

/* Staggered entry — y:20 as specified */
function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 20 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  };
}

export function UniversalHero() {
  const { metadata } = usePersona();

  return (
    <section className="relative h-[90vh] min-h-[560px] overflow-hidden bg-nova-dark">

      {/* Ken Burns — scale 1 → 1.05 over 10 s */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 10, ease: "linear" }}
        className="absolute inset-0"
      >
        <Image
          src={PHOTOS.explorer[0]}
          alt="Nova Vapes — engineered for sensation"
          fill
          className="object-cover object-center"
          priority
        />
      </motion.div>

      {/* Spotlight overlays — deep dark base + violet atmosphere at top */}
      <div className="absolute inset-0 bg-nova-dark/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-nova-violet/20 via-transparent to-nova-dark/90" />

      {/* Authority badges — top right */}
      <div className="absolute top-6 right-6 flex gap-2 z-10">
        {TRUST_BADGES.map(t => (
          <Badge
            key={t}
            className="bg-nova-green/90 text-nova-dark font-semibold text-xs backdrop-blur-sm"
          >
            {t}
          </Badge>
        ))}
      </div>

      {/* Centered Spotlight copy block */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

        <motion.p
          {...fadeUp(0)}
          className="text-xs font-semibold uppercase tracking-[0.35em] text-nova-green mb-6"
        >
          {metadata.title} · Nova Vapes 2026
        </motion.p>

        <motion.h1
          {...fadeUp(0.15)}
          className="text-5xl sm:text-7xl font-black tracking-[-0.04em] text-white leading-[1.0] mb-4 max-w-4xl"
        >
          Precision.{" "}
          <span className="bg-gradient-to-r from-nova-green via-white to-nova-violet bg-clip-text text-transparent">
            Atmosphere.
          </span>{" "}
          One perfect draw.
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="mt-2 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md italic"
        >
          "{metadata.driver}"
        </motion.p>

        <motion.div
          {...fadeUp(0.45)}
          className="mt-10 flex gap-4 flex-wrap items-center justify-center"
        >
          <Link href="/category/devices">
            <Button
              className="bg-nova-green hover:bg-nova-green/90 text-nova-dark font-black rounded-full px-10 py-4 h-auto text-base"
            >
              Shop Devices
            </Button>
          </Link>
          <Link href="/bundles">
            <Button
              className="bg-white/15 hover:bg-white/25 text-white font-bold rounded-full px-10 py-4 h-auto text-base border-0 backdrop-blur-sm"
            >
              View Bundles
            </Button>
          </Link>
        </motion.div>

        {/* Motivation pill — staggered last */}
        <motion.span
          {...fadeUp(0.6)}
          className="mt-6 hidden sm:inline-flex items-center gap-1.5 text-xs text-muted-foreground border border-white/10 rounded-full px-4 py-2 backdrop-blur-sm"
        >
          {metadata.motivation}
        </motion.span>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-nova-light/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
