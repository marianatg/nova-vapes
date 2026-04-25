"use client";

import { useEffect } from "react";
import { usePersona } from "@/context/PersonaContext";
import { UniversalHero }        from "./UniversalHero";
import { OfferStrip }           from "./OfferStrip";
import { TechTrustStrip }       from "./TechTrustStrip";
import { PersonaDiscovery }     from "./PersonaDiscovery";
import { MaximizerGrid }        from "./MaximizerGrid";
import { SocialProofSection }   from "./SocialProofSection";

/*
 * Seeds the shared PersonaContext to "universal" the moment this route mounts.
 * The global layout's <Navbar> and <MiniCart> pick it up automatically —
 * no duplicate shell elements needed.
 */
function UniversalPersonaInit() {
  const { setPersona } = usePersona();
  useEffect(() => {
    setPersona("universal");
  }, [setPersona]);
  return null;
}

export function UniversalHomePage() {
  return (
    <>
      <UniversalPersonaInit />

      {/* 1. Hero — cinematic Ken Burns + centered Spotlight copy */}
      <UniversalHero />

      {/* 2. Offer Strip — high-contrast promo bar immediately below hero */}
      <OfferStrip />

      {/* 3. Tech-Trust Strip — Expert lab metrics + compliance columns */}
      <TechTrustStrip />

      {/* 4. Persona Discovery — 3-column funnel grid, sets persona on click */}
      <PersonaDiscovery />

      {/* 5. Maximizer Grid — Saver product logic + floating card motion */}
      <MaximizerGrid />

      {/* 6. Social Proof — light-mode break with trust badges + reviews */}
      <SocialProofSection />
    </>
  );
}
