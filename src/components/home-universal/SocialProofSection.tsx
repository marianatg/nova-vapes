"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Truck, RefreshCw, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TRUST = [
  {
    Icon:  ShieldCheck,
    label: "Price Match",
    sub:   "Found it cheaper? We'll match it.",
  },
  {
    Icon:  Truck,
    label: "Free Delivery",
    sub:   "On all orders over £20.",
  },
  {
    Icon:  RefreshCw,
    label: "28-Day Returns",
    sub:   "No questions asked.",
  },
  {
    Icon:  Award,
    label: "ISO 9001 Certified",
    sub:   "Quality assured every batch.",
  },
] as const;

const REVIEWS = [
  {
    name:   "James T.",
    rating: 5,
    text:   "The Nova Apex is the best device I've owned. Coil efficiency is remarkable — no dry hits, no gunk. The spec sheet promises match the real-world performance exactly.",
  },
  {
    name:   "Sophie R.",
    rating: 5,
    text:   "Switched flavours three times this week with the Discovery Set. Mango Sunrise and Arctic Blast are my daily rotation now. The swap is genuinely instant.",
  },
  {
    name:   "Mark L.",
    rating: 4,
    text:   "The Refill Economy Pack saved me about £40 versus buying individually. The cost-per-puff breakdown on the site is actually accurate — refreshing honesty.",
  },
] as const;

export function SocialProofSection() {
  return (
    <section className="bg-nova-light py-20">
      <div className="max-w-6xl mx-auto px-6 space-y-16">

        {/* ── Trust badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {TRUST.map(({ Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-nova-green/20 flex items-center justify-center">
                <Icon className="w-5 h-5 text-nova-dark" />
              </div>
              <div>
                <p className="font-black text-nova-dark text-sm tracking-[-0.02em]">{label}</p>
                <p className="text-nova-dark/55 text-xs mt-0.5 leading-snug">{sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-nova-dark/10" />

        {/* ── Customer reviews ── */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-nova-dark/45">
              Verified Customers
            </p>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-nova-dark">
              Trusted by thousands.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map(({ name, rating, text }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
              >
                <Card className="border-nova-dark/10 bg-white shadow-sm h-full">
                  <CardContent className="p-6 pt-6 space-y-4">
                    {/* Stars */}
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className={
                            j < rating
                              ? "w-4 h-4 fill-nova-green text-nova-green"
                              : "w-4 h-4 text-nova-dark/20"
                          }
                        />
                      ))}
                    </div>

                    <p className="text-nova-dark/75 text-sm leading-relaxed">
                      "{text}"
                    </p>

                    <p className="font-bold text-nova-dark text-sm tracking-[-0.02em]">
                      — {name}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
