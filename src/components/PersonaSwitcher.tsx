"use client";

import { motion } from "framer-motion";
import { usePersona, type Persona } from "@/context/PersonaContext";
import { cn } from "@/lib/utils";

const personas: { id: Persona; label: string }[] = [
  { id: "expert",    label: "Expert"    },
  { id: "explorer",  label: "Explorer"  },
  { id: "saver",     label: "Saver"     },
  { id: "universal", label: "Universal" },
];

export function PersonaSwitcher({ className }: { className?: string }) {
  const { persona, setPersona } = usePersona();

  return (
    <div
      className={cn(
        "inline-flex gap-0.5 p-1 rounded-full border border-white/10 backdrop-blur-md bg-black/20",
        className
      )}
      role="group"
      aria-label="Select experience type"
    >
      {personas.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => setPersona(id)}
          aria-pressed={persona === id}
          className={cn(
            "relative px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
            persona === id ? "text-nova-dark" : "text-nova-light hover:text-nova-green"
          )}
        >
          {persona === id && (
            <motion.span
              layoutId="persona-pill"
              className="absolute inset-0 rounded-full bg-primary"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10">{label}</span>
        </button>
      ))}
    </div>
  );
}
