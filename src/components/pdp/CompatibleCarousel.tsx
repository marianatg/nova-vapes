"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePersona } from "@/context/PersonaContext";
import { type Product } from "@/lib/data";
import { cn } from "@/lib/utils";

const accentCls = {
  expert:    { text: "text-nova-green",  border: "border-nova-green/30",  btn: "border-nova-green/30 text-nova-green hover:bg-nova-green/10 disabled:text-nova-green/25 disabled:border-nova-green/15"   },
  explorer:  { text: "text-nova-violet", border: "border-nova-violet/30", btn: "border-nova-violet/30 text-nova-violet hover:bg-nova-violet/10 disabled:text-nova-violet/25 disabled:border-nova-violet/15" },
  saver:     { text: "text-nova-coral",  border: "border-nova-coral/30",  btn: "border-nova-coral/30 text-nova-coral hover:bg-nova-coral/10 disabled:text-nova-coral/25 disabled:border-nova-coral/15"     },
  universal: { text: "text-nova-green",  border: "border-nova-green/30",  btn: "border-nova-green/30 text-nova-green hover:bg-nova-green/10 disabled:text-nova-green/25 disabled:border-nova-green/15"   },
};

interface Props {
  compatibles: Product[];
  consumableType: "pod" | "eliquid" | undefined;
}

export function CompatibleCarousel({ compatibles, consumableType }: Props) {
  const { persona } = usePersona();
  const cls = accentCls[persona];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align:       "start",
    slidesToScroll: 4,
    loop:        false,
    dragFree:    false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    return () => { emblaApi.off("select", updateButtons); emblaApi.off("reInit", updateButtons); };
  }, [emblaApi, updateButtons]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const categoryHref = consumableType === "eliquid" ? "eliquids" : "pods";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className={cn("text-xs font-semibold uppercase tracking-widest mb-1", cls.text)}>
            Compatible Consumables
          </p>
          <h2 className="text-2xl font-bold text-nova-light">Works with this device</h2>
        </div>
        <div className="flex items-center gap-3">
          {/* Prev / Next */}
          <div className="flex gap-1.5">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Previous"
              className={cn(
                "w-8 h-8 rounded-full border flex items-center justify-center transition-all",
                cls.btn
              )}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Next"
              className={cn(
                "w-8 h-8 rounded-full border flex items-center justify-center transition-all",
                cls.btn
              )}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <Link
            href={`/category/${categoryHref}`}
            className={cn("text-sm transition-colors hover:opacity-75", cls.text)}
          >
            View all →
          </Link>
        </div>
      </div>

      {/* Embla viewport */}
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-4">
          {compatibles.map((c) => (
            <div
              key={c.slug}
              /* Each slide = exactly 25% of the viewport minus shared gap */
              className="flex-[0_0_calc(25%-12px)] min-w-0"
            >
              <Link href={`/product/${c.slug}`} className="group block">
                <div className={cn(
                  "rounded-xl border overflow-hidden transition-all",
                  cls.border,
                  "hover:bg-white/[0.03]"
                )}>
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-nova-light text-xs leading-tight">{c.name}</p>
                    <div className="flex justify-between items-center mt-1.5">
                      <span className={cn("text-xs font-bold", cls.text)}>
                        £{c.price.toFixed(2)}
                      </span>
                      {c.nicotine && (
                        <span className="text-xs text-nova-light font-mono">{c.nicotine}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
