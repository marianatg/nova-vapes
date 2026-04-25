"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { products, type Product } from "@/lib/data";
import { usePersona } from "@/context/PersonaContext";
import { cn } from "@/lib/utils";

const DEVICE_ORDER = ["nova-bar", "nova-cube", "nova-flow", "nova-apex"];

const accentCls = {
  expert:    { col: "border-nova-green bg-nova-green/[0.06]",   text: "text-nova-green",  badge: "bg-nova-green text-nova-dark"  },
  explorer:  { col: "border-nova-violet bg-nova-violet/[0.06]", text: "text-nova-violet", badge: "bg-nova-violet text-nova-light" },
  saver:     { col: "border-nova-coral bg-nova-coral/[0.06]",   text: "text-nova-coral",  badge: "bg-nova-coral text-nova-light"  },
  universal: { col: "border-nova-green bg-nova-green/[0.06]",   text: "text-nova-green",  badge: "bg-nova-green text-nova-dark"  },
};

type Row = {
  label: string;
  render: (d: Product) => React.ReactNode;
};

function Val({ v }: { v: string | number | undefined | null }) {
  if (v == null) return <Minus className="w-3.5 h-3.5 text-nova-light mx-auto opacity-40" />;
  return <span className="font-mono text-sm text-nova-light">{v}</span>;
}

const rows: Row[] = [
  { label: "Price",         render: d => <span className="font-bold text-sm text-nova-light">£{d.price.toFixed(2)}</span> },
  { label: "Type",          render: d => <span className="text-sm text-nova-light">{d.deviceKind === "pod-device" ? "Pod System" : "Refill System"}</span> },
  { label: "Form Factor",   render: d => <span className="text-sm text-nova-light capitalize">{d.deviceShape ?? "Open"}</span> },
  { label: "Battery",       render: d => <Val v={d.battery} /> },
  { label: "Resistance",    render: d => <Val v={d.resistance} /> },
  { label: "Wattage",       render: d => <Val v={d.wattage} /> },
  { label: "Capacity",      render: d => <Val v={d.capacity} /> },
  { label: "Est. Puffs",    render: d => <Val v={d.puffs ? `≈ ${d.puffs.toLocaleString()}` : null} /> },
  {
    label: "Works With",
    render: d => (
      <span className="text-sm text-nova-light">
        {d.consumableType === "pod" ? "Pods" : "E-Liquids"}
      </span>
    ),
  },
  {
    label: "Rechargeable",
    render: () => <Check className="w-4 h-4 text-nova-green mx-auto" />,
  },
];

export function DeviceComparison({ currentSlug }: { currentSlug: string }) {
  const { persona } = usePersona();
  const cls = accentCls[persona];

  const devices = DEVICE_ORDER
    .map(slug => products.find(p => p.slug === slug))
    .filter((d): d is Product => d !== undefined);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div>
        <p className={cn("text-xs font-semibold uppercase tracking-widest mb-1", cls.text)}>
          Compare All Devices
        </p>
        <h2 className="text-2xl font-bold text-nova-light">Which Nova is right for you?</h2>
      </div>

      {/* Scrollable wrapper for mobile */}
      <div className="overflow-x-auto rounded-2xl border border-white/[0.07]">
        <table className="w-full min-w-[600px] border-collapse">

          {/* Device header row */}
          <thead>
            <tr>
              {/* Empty label cell */}
              <th className="w-[140px] bg-white/[0.02] px-5 py-4 text-left border-b border-white/[0.07]" />

              {devices.map(d => {
                const isCurrent = d.slug === currentSlug;
                return (
                  <th
                    key={d.slug}
                    className={cn(
                      "px-4 py-4 text-center border-b border-l",
                      isCurrent
                        ? `${cls.col} border-t-2 border-t-current border-b-white/[0.07] border-l-white/[0.07]`
                        : "bg-white/[0.02] border-white/[0.07]"
                    )}
                    style={isCurrent ? { borderTopColor: "currentColor" } : undefined}
                  >
                    <div className="space-y-1.5">
                      {isCurrent && (
                        <span className={cn("inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-1", cls.badge)}>
                          Viewing
                        </span>
                      )}
                      {isCurrent ? (
                        <p className={cn("font-bold text-sm", cls.text)}>{d.name}</p>
                      ) : (
                        <Link
                          href={`/product/${d.slug}`}
                          className="font-bold text-sm text-nova-light hover:opacity-70 transition-opacity"
                        >
                          {d.name}
                        </Link>
                      )}
                      <p className="text-xs text-nova-light">{d.tagline}</p>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* Spec rows */}
          <tbody>
            {rows.map((row, ri) => (
              <tr
                key={row.label}
                className={cn(ri % 2 === 0 ? "bg-white/[0.01]" : "bg-transparent")}
              >
                {/* Row label */}
                <td className="px-5 py-3 text-xs font-medium text-nova-light border-r border-white/[0.07] whitespace-nowrap">
                  {row.label}
                </td>

                {devices.map(d => {
                  const isCurrent = d.slug === currentSlug;
                  return (
                    <td
                      key={d.slug}
                      className={cn(
                        "px-4 py-3 text-center border-l border-white/[0.07]",
                        isCurrent && "bg-white/[0.02]"
                      )}
                    >
                      {row.render(d)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

          {/* CTA footer row */}
          <tfoot>
            <tr className="border-t border-white/[0.07]">
              <td className="px-5 py-4 bg-white/[0.02]" />
              {devices.map(d => {
                const isCurrent = d.slug === currentSlug;
                return (
                  <td
                    key={d.slug}
                    className={cn(
                      "px-4 py-4 text-center border-l border-white/[0.07]",
                      isCurrent ? cls.col : "bg-white/[0.02]"
                    )}
                  >
                    {isCurrent ? (
                      <span className={cn("text-xs font-semibold", cls.text)}>
                        Selected
                      </span>
                    ) : (
                      <Link
                        href={`/product/${d.slug}`}
                        className="text-xs font-semibold text-nova-light border border-white/[0.12] rounded-full px-3 py-1.5 hover:border-white/25 transition-colors inline-block"
                      >
                        View →
                      </Link>
                    )}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
    </motion.div>
  );
}
