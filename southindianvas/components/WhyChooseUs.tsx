"use client";

import { ShieldCheck, Clock, Lock, PiggyBank } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";
import AnimatedCounter from "./ui/AnimatedCounter";
import { stats } from "@/lib/data";

const icons = [ShieldCheck, Clock, Lock, PiggyBank];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gold-glow opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>Why Choose Us</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Trusted by businesses that{" "}
            <span className="text-gradient-gold">can&apos;t afford delays</span>
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="glass-strong rounded-2xl p-8 text-center h-full hover:shadow-glow-cyan transition-shadow duration-500">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full flex items-center justify-center bg-gradient-to-br from-violet/30 to-cyanx/20 ring-1 ring-white/10">
                    <Icon size={22} className="text-cyanx" />
                  </div>
                  <p className="font-display font-bold text-3xl sm:text-4xl text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-mist">{stat.label}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
