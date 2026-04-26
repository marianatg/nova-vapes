"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PHOTOS } from "@/lib/unsplash";
import { usePersona } from "@/context/PersonaContext";
import { FlavorMatrix } from "@/components/explore/FlavorMatrix";

const categories = [
  { name: "Ice & Mint",         desc: "Arctic Blast · Polar Mint · Spearmint", color: "#0a1e1c", accent: "#5abfb0", img: "/menthol.jpg" },
  { name: "Fruits & Tropics",   desc: "Mango · Strawberry · Peach · Berry",    color: "#1a0a10", accent: "#FF7B7D", img: "/fruits.jpg" },
  { name: "Tobacco Heritage",   desc: "Virginia Gold · Dark Reserve · Cuban",  color: "#1a0e00", accent: "#c4934a", img: "/tobacco.jpg" },
];

const editorial = [
  {
    label: "Flavour Story",
    title: "Cedarwood Mint: the forest at dusk",
    body: "We spent three months sourcing Himalayan cedarwood oil for a single flavour. The result is a draw that feels ancient — and completely new.",
    img: "/explorer2.jpg",
  },
  {
    label: "Behind the Blend",
    title: "How we create a flavour profile",
    body: "From botanical sourcing to lab testing: a look inside the Nova apothecary process.",
    img: "/explorer3.jpg",
  },
];

function fadeIn(delay = 0) {
  return {
    initial:    { opacity: 0, y: 26 },
    animate:    { opacity: 1, y: 0  },
    transition: { delay, duration: 0.6, ease: "easeOut" as const },
  };
}

export function ExplorerHome() {
  const { metadata } = usePersona(); // Hook initialized

  return (
    <div className="w-full">

      {/* ── Full-bleed hero ── */}
      <div className="relative h-[85vh] min-h-[520px] overflow-hidden">
        <Image
          src="/explorer-hero.jpg"
          alt="Nova Vapes lifestyle"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nova-violet/40 via-nova-dark/30 to-nova-dark" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 pb-14 max-w-3xl">
          <motion.p {...fadeIn(0)} className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-white mb-4">
            {metadata.title} · 2026 Collection
          </motion.p>
          <motion.h1 {...fadeIn(0.1)} className="text-4xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.0]">
            Every exhale,
            <br />
            <span className="bg-gradient-to-r from-nova-violet via-white to-nova-green bg-clip-text text-transparent">
              {metadata.emotionalTrigger.toLowerCase()}.
            </span>
          </motion.h1>
          <motion.p {...fadeIn(0.2)} className="mt-6 text-nova-light text-base leading-relaxed max-w-xl italic">
            "{metadata.driver}"
          </motion.p>
          <motion.div {...fadeIn(0.3)} className="mt-8 flex gap-4 flex-wrap">
            <Button size="lg" className="bg-white text-nova-dark font-semibold hover:bg-white/90 rounded-full px-8">
              Explore Flavours
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
              Our Story
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* ── Sensory categories ── */}
        <div className="space-y-6">
          <motion.div {...fadeIn(0.1)}>
            <p className="text-xs font-semibold uppercase tracking-widest text-nova-violet mb-2">
              Sensory Profiles
            </p>
            <h2 className="text-3xl font-bold text-white">Find your flavour world.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {categories.map((c, i) => (
              <motion.div
                key={c.name}
                {...fadeIn(0.15 + i * 0.1)}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
              >
                <Image
                  src={c.img}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, ${c.color}ee 0%, transparent 60%)` }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: c.accent }}>
                    {c.desc}
                  </p>
                  <h3 className="text-xl font-bold text-white">{c.name}</h3>
                  <p className="text-nova-light opacity-0 group-hover:opacity-100 text-sm mt-1.5 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Explore this profile →
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Flavour Matrix ── */}
        <motion.div {...fadeIn(0.2)}>
          <FlavorMatrix />
        </motion.div>

        {/* ── Flavour of the month spotlight ── */}
        <motion.div {...fadeIn(0.2)}>
          <div className="rounded-2xl border border-nova-violet/25 bg-nova-violet/[0.06] overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] overflow-hidden">
                <Image src="/fresa2.png" alt="Strawberry Fields — Flavour of the Month" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-nova-dark/40 hidden md:block" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-violet mb-3">
                    Flavour of the Month
                  </p>
                  <h3 className="text-3xl font-bold text-white leading-tight">
                    Strawberry Fields
                  </h3>
                  <p className="text-nova-violet font-medium mt-1">Fresh, sun-ripened berry</p>
                </div>
                <p className="text-nova-light leading-relaxed">
                  Picked at peak ripeness, captured in every draw. Bright, natural strawberry
                  with a clean finish — no candy, no artifice. This month's obsession, hand-selected by our master blender.
                </p>
                <div className="flex gap-2 flex-wrap">
                  {/* We can use research criteria as badges here */}
                  {metadata.evaluationCriteria.slice(0, 4).map(t => (
                    <span key={t} className="text-xs border border-nova-violet/30 rounded-full px-3 py-1 text-nova-light">
                      {t}
                    </span>
                  ))}
                </div>
                <Link href="/product/strawberry-fields-pod">
                  <Button className="bg-nova-violet hover:bg-nova-violet/90 text-white font-semibold rounded-full w-fit px-8">
                    Shop This Flavour
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Editorial grid ── */}
        <div className="space-y-6">
          <motion.div {...fadeIn(0.25)}>
            <p className="text-xs font-semibold uppercase tracking-widest text-nova-light mb-2">
              From the Journal
            </p>
            <h2 className="text-3xl font-bold text-white">{metadata.roleOfPlatform}</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {editorial.map((e, i) => (
              <motion.div
                key={e.title}
                {...fadeIn(0.3 + i * 0.1)}
                className="group rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02] cursor-pointer hover:border-nova-violet/30 transition-colors"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={e.img}
                    alt={e.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-nova-violet bg-nova-dark/80 px-3 py-1 rounded-full">
                      {e.label}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-white text-lg leading-tight group-hover:text-nova-violet transition-colors">
                    {e.title}
                  </h3>
                  <p className="text-nova-light text-sm leading-relaxed">{e.body}</p>
                  <p className="text-nova-violet text-sm font-semibold">Read more →</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
