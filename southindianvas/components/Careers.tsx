"use client";

import { ArrowUpRight } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";

const openRoles = [
  { title: "Virtual Assistant — Executive Support", type: "Remote · Full-time" },
  { title: "Customer Support Associate", type: "Remote · Full-time" },
  { title: "AI Workflow Specialist", type: "Remote · Part-time" },
];

export default function Careers() {
  return (
    <section id="careers" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <Eyebrow>Careers</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
              Build your career with{" "}
              <span className="text-gradient-violet">South Indian VAS</span>
            </h2>
            <p className="mt-5 text-mist leading-relaxed max-w-lg">
              We&apos;re always looking for organized, dependable people who take
              pride in getting the details right. If remote, meaningful work
              sounds like you, we&apos;d love to hear from you.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white glass hover:shadow-glow-cyan transition-all duration-300 hover:scale-[1.03]"
            >
              Send Your Resume
              <ArrowUpRight size={16} />
            </a>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="glass rounded-2xl divide-y divide-white/8">
              {openRoles.map((role) => (
                <div
                  key={role.title}
                  className="flex items-center justify-between p-6 hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <div>
                    <p className="text-white font-medium text-sm">
                      {role.title}
                    </p>
                    <p className="text-mist text-xs mt-1">{role.type}</p>
                  </div>
                  <a
                    href="#contact"
                    aria-label={`Apply for ${role.title}`}
                    className="h-9 w-9 shrink-0 rounded-full flex items-center justify-center glass hover:shadow-glow-cyan transition-all duration-300"
                  >
                    <ArrowUpRight size={16} className="text-cyanx" />
                  </a>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
