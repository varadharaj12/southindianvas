"use client";

import { Quote } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            What our clients{" "}
            <span className="text-gradient-violet">say about us</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.12}>
              <div className="relative glass rounded-2xl p-8 h-full flex flex-col hover:-translate-y-2 transition-transform duration-500 hover:shadow-glow">
                <Quote size={28} className="text-gold/60 mb-4" />
                <p className="text-mist leading-relaxed flex-1">
                  &quot;{t.quote}&quot;
                </p>
                <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet to-cyanx flex items-center justify-center font-display font-semibold text-white text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      {t.name}
                    </p>
                    <p className="text-xs text-mist">{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
