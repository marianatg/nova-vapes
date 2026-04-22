"use client";

import { PersonaProvider } from "@/context/PersonaContext";
import { CartProvider } from "@/context/CartContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PersonaProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </PersonaProvider>
  );
}
