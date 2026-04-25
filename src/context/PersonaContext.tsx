"use client";

import { createContext, useContext, useState, useMemo } from "react";

// Types derived from persona.pdf
export type PersonaType = "expert" | "explorer" | "saver" | "universal";
export type Persona = PersonaType;

export interface PersonaMetadata {
  type: PersonaType;
  title: string;
  motivation: string;
  driver: string;
  evaluationCriteria: string[];
  emotionalTrigger: string;
  roleOfPlatform: string;
}

// Data mapping from research
const PERSONA_DATA: Record<PersonaType, PersonaMetadata> = {
  universal: {
    type:     "universal",
    title:    "Precision Explorer",
    motivation: "Performance with purpose, discovery with precision",
    driver:   "Does it perform as well as it feels?",
    evaluationCriteria: [
      "Flavor intensity & coil precision",
      "Vapor quality & wicking efficiency",
      "Visual design & build quality",
      "Wattage range & sensory feel",
    ],
    emotionalTrigger: "I found the setup that performs and inspires",
    roleOfPlatform:   "Lens for informed discovery",
  },
  expert: {
    type: "expert",
    title: "Technical Optimizer",
    motivation: "Control, performance, mastery",
    driver: "Is this the best-performing setup?",
    evaluationCriteria: ["Battery capacity (mAh)", "Coil resistance (ohms)", "Wattage control", "Firmware updates"],
    emotionalTrigger: "I'm choosing the smartest setup",
    roleOfPlatform: "Tool for decision optimization",
  },
  explorer: {
    type: "explorer",
    title: "Sensory Seeker",
    motivation: "Experience, discovery, identity",
    driver: "How does this feel and taste?",
    evaluationCriteria: ["Flavor intensity", "Vapor feel", "Visual design", "Ease of switching flavors"],
    emotionalTrigger: "This fits my vibe",
    roleOfPlatform: "Space for discovery",
  },
  saver: {
    type: "saver",
    title: "Rational Maximizer",
    motivation: "Efficiency, value, justification",
    driver: "Is this worth the money long-term?",
    evaluationCriteria: ["Price per puff", "Bundle savings", "Refill vs disposable cost", "Promotions"],
    emotionalTrigger: "I made a smart purchase",
    roleOfPlatform: "Calculator for value",
  },
};

interface PersonaContextValue {
  persona: PersonaType;
  setPersona: (p: PersonaType) => void;
  metadata: PersonaMetadata;
}

const PersonaContext = createContext<PersonaContextValue | null>(null);

export function PersonaProvider({
  children,
  defaultPersona = "universal",
}: {
  children: React.ReactNode;
  defaultPersona?: PersonaType;
}) {
  const [persona, setPersona] = useState<PersonaType>(defaultPersona);

  // useMemo ensures we don't re-render unless the persona actually changes
  const value = useMemo(() => ({
    persona,
    setPersona,
    metadata: PERSONA_DATA[persona],
  }), [persona]);

  return (
    <PersonaContext.Provider value={value}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const ctx = useContext(PersonaContext);
  if (!ctx) throw new Error("usePersona must be inside PersonaProvider");
  return ctx;
}