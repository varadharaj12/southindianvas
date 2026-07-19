"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const particles = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  size: 2 + ((i * 7) % 6),
  left: (i * 41) % 100,
  top: (i * 29) % 100,
  duration: 6 + (i % 8),
  delay: (i % 6) * 0.6,
  hue: i % 3,
}));

export default function Hero() {
  const glowColor = ["#D4AF37", "#7C3AED", "#22D3EE"];

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 bg-radial-glow animate-pulse-soft" />
      <div className="absolute inset-0 bg-cyan-glow" />
      <div className="absolute inset-0 bg-gold-glow" />
      <div
        className="absolute -inset-[10%] opacity-40 blur-3xl animate-drift"
        style={{
          backgroundImage:
            "conic-gradient(from 90deg at 50% 50%, #4C1D95, #07050D, #0E7490, #07050D, #9A7B21, #07050D, #4C1D95)",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full animate-float"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: glowColor[p.hue],
              boxShadow: `0 0 ${p.size * 3}px ${glowColor[p.hue]}`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 flex flex-col items-center text-center">
        {/* Lotus logo, prominent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8"
        >
          <div className="absolute inset-0 -m-6 rounded-full bg-violet/30 blur-2xl animate-pulse-soft" />
          <div className="absolute inset-0 -m-10 rounded-full border border-gold/20 animate-spin-slow" />
          <div className="relative h-32 w-32 sm:h-40 sm:w-40 rounded-full overflow-hidden ring-2 ring-gold/50 shadow-glow">
            <Image
              src="/logo.jpeg"
              alt="South Indian VAS lotus logo"
              fill
              sizes="160px"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="eyebrow text-cyanx mb-5"
        >
          South Indian VAS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-white max-w-4xl"
        >
          Virtual Assistance Services for{" "}
          <span className="text-gradient-violet">Modern Businesses</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="mt-6 text-base sm:text-lg text-mist max-w-2xl"
        >
          Helping startups, entrepreneurs and enterprises with reliable remote
          business support.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-ink bg-gradient-to-r from-gold-soft to-gold shadow-glow-gold hover:scale-[1.04] transition-transform duration-300"
          >
            Get Started
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white glass hover:shadow-glow-cyan transition-all duration-300 hover:scale-[1.04]"
          >
            <MessageCircle size={16} />
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
