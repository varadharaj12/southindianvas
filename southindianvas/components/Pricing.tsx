"use client";

import { Check, Sparkles } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";
import { pricingPlans } from "@/lib/data";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Simple plans that{" "}
            <span className="text-gradient-gold">scale with you</span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {pricingPlans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 0.1}>
              <div
                className={`relative rounded-3xl p-8 h-full flex flex-col transition-all duration-500 hover:-translate-y-2 ${
                  plan.featured
                    ? "glass-strong ring-2 ring-gold/50 shadow-glow-gold lg:scale-105"
                    : "glass hover:shadow-glow"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-gold-soft to-gold px-4 py-1.5 text-xs font-semibold text-ink">
                    <Sparkles size={12} /> Most Popular
                  </span>
                )}
                <h3 className="font-display font-semibold text-xl text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-mist">{plan.description}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display font-bold text-4xl text-white">
                    {plan.price}
                  </span>
                  <span className="text-mist text-sm mb-1">
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-8 space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-mist"
                    >
                      <Check size={16} className="text-cyanx mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 text-center rounded-full py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03] ${
                    plan.featured
                      ? "text-ink bg-gradient-to-r from-gold-soft to-gold shadow-glow-gold"
                      : "text-white glass hover:shadow-glow-cyan"
                  }`}
                >
                  Choose {plan.name}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
