"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";
import { aboutHighlights } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="relative mx-auto lg:mx-0 max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-violet/30 via-transparent to-cyanx/20 blur-2xl" />
            <div className="relative glass-strong rounded-[2rem] p-8 sm:p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative h-14 w-14 rounded-full overflow-hidden ring-1 ring-gold/40">
                  <Image
                    src="/logo.jpeg"
                    alt="South Indian VAS"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display font-semibold text-white">
                    South Indian VAS
                  </p>
                  <p className="text-xs text-mist">Since 2026</p>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {aboutHighlights.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="flex items-start gap-2 text-sm text-mist"
                  >
                    <Check size={15} className="text-cyanx mt-0.5 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <Eyebrow>About Us</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
            Professional virtual assistance,{" "}
            <span className="text-gradient-gold">rooted in reliability</span>
          </h2>
          <p className="mt-6 text-mist leading-relaxed">
            South Indian VAS provides professional virtual assistance
            solutions for businesses across India and globally. We pair
            skilled assistants with clear processes, so the everyday work of
            running a business — the inboxes, the records, the follow-ups —
            gets handled with consistency and care.
          </p>
          <p className="mt-4 text-mist leading-relaxed">
            Whether you&apos;re a solo founder or a growing enterprise, our team
            works as an extension of yours, blending traditional
            administrative discipline with modern, AI-assisted workflows.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
