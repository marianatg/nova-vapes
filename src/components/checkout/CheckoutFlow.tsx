"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check, Lock, Truck, CreditCard, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { usePersona } from "@/context/PersonaContext";
import { cn } from "@/lib/utils";

type Step = "shipping" | "payment" | "review";
const STEPS: Step[] = ["shipping", "payment", "review"];

const stepMeta: Record<Step, { label: string; icon: React.ReactNode }> = {
  shipping: { label: "Shipping",  icon: <Truck className="w-4 h-4" />       },
  payment:  { label: "Payment",   icon: <CreditCard className="w-4 h-4" />  },
  review:   { label: "Review",    icon: <ShoppingBag className="w-4 h-4" /> },
};

const accentCls = {
  expert:    "bg-nova-green hover:bg-nova-green/80 text-nova-dark border-nova-green",
  explorer:  "bg-nova-violet hover:bg-nova-violet/80 text-nova-light border-nova-violet",
  saver:     "bg-nova-coral hover:bg-nova-coral/80 text-nova-light border-nova-coral",
  universal: "bg-nova-green hover:bg-nova-green/80 text-nova-dark border-nova-green",
};

const textCls = {
  expert:    "text-nova-green",
  explorer:  "text-nova-violet",
  saver:     "text-nova-coral",
  universal: "text-nova-green",
};

interface ShippingData {
  name: string; email: string; address: string; city: string; postcode: string;
}
interface PaymentData {
  card: string; expiry: string; cvv: string; name: string;
}

function InputField({ label, placeholder, value, onChange, type = "text" }: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-nova-light font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/[0.04] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-nova-light placeholder:text-nova-light/40 focus:outline-none focus:border-white/25 transition-colors"
      />
    </div>
  );
}

export function CheckoutFlow() {
  const { persona } = usePersona();
  const { items, total, subtotal, discountPct, savingsAmount } = useCart();
  const cls = accentCls[persona];
  const txt = textCls[persona];

  const [step, setStep] = useState<Step>("shipping");
  const [completed, setCompleted] = useState(false);

  const [shipping, setShipping] = useState<ShippingData>({
    name: "", email: "", address: "", city: "", postcode: "",
  });
  const [payment, setPayment] = useState<PaymentData>({
    card: "", expiry: "", cvv: "", name: "",
  });

  const currentIdx = STEPS.indexOf(step);

  function advance() {
    if (step === "review") { setCompleted(true); return; }
    setStep(STEPS[currentIdx + 1]);
  }

  if (completed) {
    return (
      <div className="max-w-lg mx-auto px-6 py-20 text-center space-y-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
          className={cn("w-20 h-20 rounded-full flex items-center justify-center mx-auto", cls.split(" ").find((c: string) => c.startsWith("bg-")))}
        >
          <Check className="w-9 h-9 text-inherit" />
        </motion.div>
        <h1 className="text-3xl font-bold text-nova-light">Order confirmed!</h1>
        <p className="text-nova-light">
          Thanks {shipping.name || "for your order"}. We'll send a confirmation to{" "}
          <span className={txt}>{shipping.email || "your email"}</span>.
          Expected delivery: <strong className={txt}>2–3 business days</strong>.
        </p>
        <p className={cn("text-2xl font-black", txt)}>£{total.toFixed(2)} paid</p>
        <Link href="/">
          <Button className={cn("rounded-full px-8 font-semibold", cls)}>
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      {/* ── Steps bar ── */}
      <div className="flex items-center justify-center gap-0 mb-12">
        {STEPS.map((s, i) => {
          const done = STEPS.indexOf(step) > i;
          const active = step === s;
          return (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className={cn(
                  "w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                  done    ? cls : "",
                  active  ? `border-current ${txt}` : "",
                  !done && !active ? "border-white/15 text-nova-light" : ""
                )}>
                  {done ? <Check className="w-4 h-4" /> : stepMeta[s].icon}
                </div>
                <span className={cn("text-xs uppercase tracking-wider", active ? txt : "text-nova-light")}>
                  {stepMeta[s].label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn("w-16 sm:w-24 h-px mx-3 mb-5 transition-colors", done ? txt.replace("text-", "bg-") : "bg-white/10")} />
              )}
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 items-start">

        {/* ── Form panel ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {step === "shipping" && (
              <>
                <h2 className="text-2xl font-bold text-nova-light">Shipping details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="Full name" placeholder="Jane Smith" value={shipping.name} onChange={v => setShipping(s => ({ ...s, name: v }))} />
                  <InputField label="Email address" placeholder="jane@example.com" value={shipping.email} onChange={v => setShipping(s => ({ ...s, email: v }))} type="email" />
                </div>
                <InputField label="Address" placeholder="123 High Street" value={shipping.address} onChange={v => setShipping(s => ({ ...s, address: v }))} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="City" placeholder="London" value={shipping.city} onChange={v => setShipping(s => ({ ...s, city: v }))} />
                  <InputField label="Postcode" placeholder="SW1A 1AA" value={shipping.postcode} onChange={v => setShipping(s => ({ ...s, postcode: v }))} />
                </div>

                {/* Shipping options */}
                <div className="space-y-2">
                  <p className="text-xs text-nova-light font-medium">Delivery method</p>
                  {[
                    { id: "std",  label: "Standard — 3–5 days", price: total >= 40 ? "Free" : "£3.99" },
                    { id: "exp",  label: "Express — Next day",   price: "£6.99"                        },
                    { id: "same", label: "Same day (order < 2pm)", price: "£9.99"                      },
                  ].map(opt => (
                    <label key={opt.id} className="flex items-center justify-between p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] cursor-pointer hover:border-white/15 transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked={opt.id === "std"} className="accent-current" />
                        <span className="text-sm text-nova-light">{opt.label}</span>
                      </div>
                      <span className={cn("text-sm font-semibold", opt.price === "Free" ? txt : "text-nova-light")}>{opt.price}</span>
                    </label>
                  ))}
                </div>
              </>
            )}

            {step === "payment" && (
              <>
                <h2 className="text-2xl font-bold text-nova-light">Payment</h2>
                <div className="flex items-center gap-2 text-xs text-nova-light mb-2">
                  <Lock className="w-3 h-3" /> SSL encrypted · 256-bit
                </div>
                <InputField label="Cardholder name" placeholder="Jane Smith" value={payment.name} onChange={v => setPayment(p => ({ ...p, name: v }))} />
                <InputField label="Card number" placeholder="4242 4242 4242 4242" value={payment.card} onChange={v => setPayment(p => ({ ...p, card: v }))} />
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="Expiry" placeholder="MM / YY" value={payment.expiry} onChange={v => setPayment(p => ({ ...p, expiry: v }))} />
                  <InputField label="CVV" placeholder="123" value={payment.cvv} onChange={v => setPayment(p => ({ ...p, cvv: v }))} type="password" />
                </div>
                <div className="flex gap-3 flex-wrap pt-2">
                  {["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"].map(m => (
                    <span key={m} className="text-xs border border-white/10 rounded-lg px-3 py-1.5 text-nova-light">{m}</span>
                  ))}
                </div>
              </>
            )}

            {step === "review" && (
              <>
                <h2 className="text-2xl font-bold text-nova-light">Review your order</h2>
                <div className="rounded-xl border border-white/[0.07] divide-y divide-white/[0.05] overflow-hidden">
                  <div className="px-5 py-3 bg-white/[0.025]">
                    <p className="text-xs text-nova-light font-semibold uppercase tracking-wider">Shipping to</p>
                    <p className="text-sm text-nova-light mt-1">{shipping.name || "—"} · {shipping.address}, {shipping.city} {shipping.postcode}</p>
                  </div>
                  <div className="px-5 py-3">
                    <p className="text-xs text-nova-light font-semibold uppercase tracking-wider mb-2">Items</p>
                    {items.map(item => (
                      <div key={item.id} className="flex items-center gap-3 py-2">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-nova-light truncate">{item.name}</p>
                          <p className="text-xs text-nova-light">Qty {item.quantity}</p>
                        </div>
                        <p className="text-xs font-semibold text-nova-light">£{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Button
              onClick={advance}
              className={cn("w-full h-12 font-semibold rounded-full gap-2 mt-2", cls)}
            >
              {step === "review" ? (
                <><Lock className="w-4 h-4" /> Place Order — £{total.toFixed(2)}</>
              ) : (
                <>Continue <ChevronRight className="w-4 h-4" /></>
              )}
            </Button>
          </motion.div>
        </AnimatePresence>

        {/* ── Order summary ── */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 space-y-5 lg:sticky lg:top-24">
          <h3 className="font-bold text-nova-light">Order summary</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/10">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                  <span className="absolute -top-1.5 -right-1.5 min-w-[1.25rem] h-5 px-1 rounded-full bg-nova-green text-nova-dark text-xs font-bold flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <p className="flex-1 text-xs text-nova-light leading-tight">{item.name}</p>
                <p className="text-xs font-semibold text-nova-light">£{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.07] pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-nova-light">
              <span>Subtotal</span><span>£{subtotal.toFixed(2)}</span>
            </div>
            {savingsAmount > 0 && (
              <div className={cn("flex justify-between font-semibold", txt)}>
                <span>Bundle discount ({(discountPct * 100).toFixed(0)}%)</span>
                <span>-£{savingsAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-nova-light">
              <span>Shipping</span>
              <span className={total >= 40 ? txt : "text-nova-light"}>
                {total >= 40 ? "Free" : "£3.99"}
              </span>
            </div>
            <div className="flex justify-between font-bold text-nova-light text-base border-t border-white/[0.07] pt-2 mt-1">
              <span>Total</span><span>£{total.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-xs text-nova-light text-center">
            🔒 Secure checkout · Free returns · 18+ only
          </p>
        </div>
      </div>
    </div>
  );
}
