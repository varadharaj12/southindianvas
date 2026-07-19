"use client";

import { motion } from "framer-motion";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Services built around{" "}
            <span className="text-gradient-violet">how you work</span>
          </h2>
          <p className="mt-4 text-mist">
            From daily operations to AI-assisted workflows — pick exactly the
            support your business needs.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl glass p-7 overflow-hidden transition-shadow duration-300 hover:shadow-glow"
              >
                <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-violet/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet/25 to-cyanx/15 ring-1 ring-white/10 mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={22} className="text-gold-soft" />
                  </div>
                  <h3 className="font-display font-semibold text-white mb-2 text-[15px]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-mist leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold via-violet to-cyanx transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
