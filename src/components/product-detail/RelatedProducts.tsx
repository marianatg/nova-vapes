"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Star, ChevronRight } from "lucide-react";

const related = [
  {
    id: "nova-lite",
    name: "Nova Lite",
    tagline: "Everyday elegance",
    price: "£29.99",
    rating: 4.7,
    tag: "Bestseller" as string | null,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&auto=format&fit=crop&q=80",
  },
  {
    id: "nova-slim",
    name: "Nova Slim",
    tagline: "Form meets function",
    price: "£39.99",
    rating: 4.8,
    tag: null,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=500&auto=format&fit=crop&q=80",
  },
  {
    id: "nova-pro-plus",
    name: "Nova Pro+",
    tagline: "Beyond the horizon",
    price: "£64.99",
    rating: 4.9,
    tag: "New",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=500&auto=format&fit=crop&q=80",
  },
  {
    id: "nova-essence",
    name: "Nova Essence",
    tagline: "The purist choice",
    price: "£54.99",
    rating: 4.6,
    tag: null,
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&h=500&auto=format&fit=crop&q=80",
  },
];

export default function RelatedProducts() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-14">

        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] text-nova-green uppercase tracking-[0.3em] mb-2">
              Also worth exploring
            </p>
            <h2
              className="text-[clamp(2rem,4vw,3rem)] font-light text-white leading-tight"            >
              The Nova Range
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1 text-sm text-nova-light/30 hover:text-nova-green transition-colors"
          >
            View all <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {related.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3.5">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nova-dark/65 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-nova-green/[0.08] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {p.tag && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-nova-green text-nova-dark text-[10px] font-semibold">
                      {p.tag}
                    </Badge>
                  </div>
                )}

                {/* Quick add on hover */}
                <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="bg-nova-dark/90 backdrop-blur-sm rounded-xl px-3 py-2 text-center">
                    <span className="text-nova-green text-xs font-semibold tracking-wide">Quick Add</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-1 px-0.5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-white text-sm">{p.name}</p>
                  <p className="text-nova-green font-semibold text-sm">{p.price}</p>
                </div>
                <p className="text-[11px] text-nova-light/35">{p.tagline}</p>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <Star className="w-3 h-3 fill-nova-coral text-nova-coral" />
                  <span className="text-[11px] text-nova-light/35">{p.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
