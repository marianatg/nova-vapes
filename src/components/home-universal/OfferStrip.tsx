"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Tag, ArrowRight } from "lucide-react";

export function OfferStrip() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-nova-green"
    >
      <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-center gap-3 flex-wrap text-center">
        <Tag className="w-4 h-4 text-nova-dark shrink-0" />

        <p className="text-nova-dark font-medium text-sm">
          <strong className="font-black">5 for £35</strong> Ultra Pods —{" "}
          Mix &amp; Match any flavour
        </p>

        <span className="hidden sm:block w-px h-3.5 bg-nova-dark/25" />

        <Link
          href="/category/pods"
          className="inline-flex items-center gap-1 text-nova-dark font-black text-sm underline underline-offset-2 decoration-nova-dark/40 hover:decoration-nova-dark transition-all"
        >
          Shop Now
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}
