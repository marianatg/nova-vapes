import type { Metadata } from "next";
import { Sen, Barlow } from "next/font/google";
import "./globals.css";
import PrelineScript from "@/components/PrelineScript";
import MotionProvider from "@/components/MotionProvider";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/nav/Navbar";
import { MiniCart } from "@/components/cart/MiniCart";

const sen = Sen({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nova Vapes",
  description: "Premium apothecary-grade vaping products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      style={{
        "--font-heading": sen.style.fontFamily,
        "--font-sans":    barlow.style.fontFamily,
      } as React.CSSProperties}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <MotionProvider>
          <Providers>
            <Navbar />
            <main className="min-h-screen bg-nova-dark">
              {children}
            </main>
            <MiniCart />
            <footer className="border-t border-white/[0.06] py-10 px-6 bg-nova-dark">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-nova-light/30">
                  <div className="w-5 h-5 rounded-full bg-nova-green/20 flex items-center justify-center">
                    <span className="text-nova-green font-black text-[10px]">N</span>
                  </div>
                  <span>© 2026 Nova Vapes. All rights reserved.</span>
                </div>
                <p className="text-xs text-nova-light/20">
                  For adults 18+ only. Contains nicotine — an addictive substance.
                </p>
              </div>
            </footer>
          </Providers>
        </MotionProvider>
        <PrelineScript />
      </body>
    </html>
  );
}
