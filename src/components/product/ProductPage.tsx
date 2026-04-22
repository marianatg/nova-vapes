"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePersona } from "@/context/PersonaContext";
import { ExpertPanel }   from "@/components/product/ExpertPanel";
import { ExplorerPanel } from "@/components/product/ExplorerPanel";
import { SaverPanel }    from "@/components/product/SaverPanel";
import { cn } from "@/lib/utils";

const personaAccent: Record<string, string> = {
  expert:   "text-nova-green",
  explorer: "text-nova-violet",
  saver:    "text-nova-coral",
};

const dotColor: Record<string, string> = {
  expert:   "bg-nova-green",
  explorer: "bg-nova-violet",
  saver:    "bg-nova-coral",
};

export function ProductPage() {
  const { persona } = usePersona();

  return (
    <div className="text-foreground">
      {/* ── Persona label pill ── */}
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={persona}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="inline-flex items-center gap-2"
          >
            <span className={cn("w-2 h-2 rounded-full", dotColor[persona])} />
            <span className={cn("text-xs font-semibold uppercase tracking-widest", personaAccent[persona])}>
              {persona === "expert"   && "Technical Experience"}
              {persona === "explorer" && "Lifestyle Experience"}
              {persona === "saver"    && "Value Experience"}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Persona panels ── */}
      <AnimatePresence mode="wait">
        {persona === "expert"   && <ExpertPanel   key="expert"   />}
        {persona === "explorer" && <ExplorerPanel key="explorer" />}
        {persona === "saver"    && <SaverPanel    key="saver"    />}
      </AnimatePresence>
    </div>
  );
}
