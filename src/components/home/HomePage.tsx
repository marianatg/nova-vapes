"use client";

import { AnimatePresence } from "framer-motion";
import { usePersona } from "@/context/PersonaContext";
import { ExpertHome }       from "@/components/home/ExpertHome";
import { ExplorerHome }     from "@/components/home/ExplorerHome";
import { SaverHome }        from "@/components/home/SaverHome";
import { UniversalHomePage } from "@/components/home-universal/UniversalHomePage";

export function HomePage() {
  const { persona } = usePersona();

  return (
    <AnimatePresence mode="wait">
      {persona === "expert"    && <ExpertHome        key="expert"    />}
      {persona === "explorer"  && <ExplorerHome      key="explorer"  />}
      {persona === "saver"     && <SaverHome         key="saver"     />}
      {persona === "universal" && <UniversalHomePage key="universal" />}
    </AnimatePresence>
  );
}
