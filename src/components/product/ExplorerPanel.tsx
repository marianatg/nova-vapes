"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PHOTOS } from "@/lib/unsplash";

const gallery = PHOTOS.explorer;

/* ── Flavor story data ── */
const flavors = [
  {
    id: "cedar-mint",
    name: "Cedarwood Mint",
    headline: "Grounding forest clarity",
    story: "Ancient cedar resin meets arctic mint. A draw that opens the lungs and settles the mind.",
    tags: ["Cool", "Resinous", "Grounding"],
    gradient: "linear-gradient(145deg, #1a3a35 0%, #0a1a18 100%)",
    accent: "#A6C8C5",
  },
  {
    id: "plum-berg",
    name: "Plum Bergamot",
    headline: "Dark citrus mystique",
    story: "Sun-ripened plum bruised with bergamot oil. Complex, dark, and impossible to put down.",
    tags: ["Dark", "Citrus", "Intoxicating"],
    gradient: "linear-gradient(145deg, #3a1a35 0%, #180a1a 100%)",
    accent: "#7A2B67",
  },
  {
    id: "amber-citrus",
    name: "Amber Citrus",
    headline: "Sunrise warmth",
    story: "Valencia orange peel preserved in warm amber resin. Every exhale glows.",
    tags: ["Warm", "Vibrant", "Bright"],
    gradient: "linear-gradient(145deg, #3a2010 0%, #1a0e06 100%)",
    accent: "#F3A340",
  },
  {
    id: "crisp-alpine",
    name: "Crisp Alpine",
    headline: "Snow-pure air",
    story: "Clean glacial air drawn through a field of white flowers at 2,000 metres. Effortless.",
    tags: ["Clean", "Airy", "Mineral"],
    gradient: "linear-gradient(145deg, #1a2a3a 0%, #0a1220 100%)",
    accent: "#A6C8C5",
  },
  {
    id: "dark-tobacco",
    name: "Dark Tobacco",
    headline: "Complex legacy",
    story: "Cured Virginia leaf aged in oak. The ritual of old-world tobacco — without the compromise.",
    tags: ["Rich", "Woody", "Complex"],
    gradient: "linear-gradient(145deg, #2a1a0e 0%, #120b06 100%)",
    accent: "#C4821A",
  },
];

function fadeIn(delay: number) {
  return {
    initial:    { opacity: 0, y: 28 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.55, ease: "easeOut" as const },
  };
}

export function ExplorerPanel() {
  return (
    <motion.section
      key="explorer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* ── Full-bleed hero ── */}
      <motion.div
        layoutId="product-image-frame"
        className="relative w-full h-[70vh] overflow-hidden"
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
      >
        <Image
          src={gallery[0]}
          alt="Nova Apex Pro — lifestyle"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#7A2B67]/50 via-transparent to-nova-dark/85" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-10 pb-10 sm:pb-14 max-w-3xl">
          <motion.p {...fadeIn(0)} className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Discover your ritual
          </motion.p>
          <motion.h2 {...fadeIn(0.1)} className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Every exhale,
            <br />
            <span className="bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent">
              a new horizon.
            </span>
          </motion.h2>
          <motion.p {...fadeIn(0.2)} className="mt-5 text-nova-light text-base leading-relaxed max-w-lg">
            Nova Apex Pro is crafted for those who pursue the extraordinary.
            Botanical extracts, precision engineering, and flavours that transport
            you somewhere new with every draw.
          </motion.p>
          <motion.div {...fadeIn(0.3)} className="mt-8 flex gap-4">
            <Button size="lg" className="bg-white text-nova-dark font-semibold hover:bg-white/90 rounded-full px-8">
              Discover Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 rounded-full px-8">
              View Story
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 py-14 space-y-16">

        {/* ── Gallery strip ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gallery.slice(1).map((src, i) => (
            <motion.div
              key={src}
              {...fadeIn(0.4 + i * 0.1)}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group"
            >
              <Image
                src={src}
                alt={`Nova lifestyle ${i + 2}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7A2B67]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* ── Flavour profile carousel ── */}
        <motion.div {...fadeIn(0.5)}>
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
                Flavour Profiles
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Find your flavour story.
              </h3>
            </div>
          </div>

          <Carousel opts={{ loop: true, align: "start" }} className="w-full">
            <CarouselContent className="-ml-4">
              {flavors.map((flavor) => (
                <CarouselItem key={flavor.id} className="pl-4 basis-full sm:basis-[340px]">
                  <div
                    className="relative rounded-2xl overflow-hidden h-[420px] flex flex-col justify-end p-7 cursor-default select-none"
                    style={{ background: flavor.gradient }}
                  >
                    {/* Subtle noise texture overlay */}
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
                        backgroundSize: "150px",
                      }}
                    />

                    {/* Accent glow */}
                    <div
                      className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-3xl opacity-30"
                      style={{ backgroundColor: flavor.accent }}
                    />

                    {/* Content */}
                    <div className="relative z-10 space-y-4">
                      {/* Tags */}
                      <div className="flex gap-1.5 flex-wrap">
                        {flavor.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-xs border border-white/20 rounded-full px-2.5 py-1 text-nova-light backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Name + headline */}
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: flavor.accent }}>
                          {flavor.headline}
                        </h4>
                        <p className="text-2xl font-bold text-white leading-tight">{flavor.name}</p>
                      </div>

                      {/* Story */}
                      <p className="text-nova-light text-sm leading-relaxed">{flavor.story}</p>

                      <Button
                        size="sm"
                        className="rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs backdrop-blur-sm w-full"
                      >
                        Explore This Flavour
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex left-[-16px] border-white/10 bg-nova-dark/80 text-white hover:bg-nova-dark hover:text-nova-violet" />
            <CarouselNext className="hidden sm:flex right-[-16px] border-white/10 bg-nova-dark/80 text-white hover:bg-nova-dark hover:text-nova-violet" />
          </Carousel>
        </motion.div>

        {/* ── Story pillars ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-4 border-t border-white/[0.06]">
          {[
            {
              title: "Botanical Blends",
              body:  "Terpene-rich formulations inspired by rare botanicals. Each flavour profile is a curated sensory journey.",
            },
            {
              title: "Zero Compromise",
              body:  "Ultra-clean ingredients, lab-verified purity, and a draw that feels as effortless as breathing mountain air.",
            },
            {
              title: "Limited Editions",
              body:  "Each season brings new explorations. Collect them, savour them, share them.",
            },
          ].map(({ title, body }, i) => (
            <motion.div key={title} {...fadeIn(0.6 + i * 0.1)}>
              <div className="w-8 h-0.5 bg-accent mb-4" />
              <h3 className="font-semibold text-lg text-white mb-2">{title}</h3>
              <p className="text-nova-light text-sm leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
