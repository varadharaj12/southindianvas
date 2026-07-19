import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { navLinks } from "@/lib/data";
import KolamDivider from "./KolamDivider";

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="relative pt-4 pb-10 overflow-hidden">
      <KolamDivider />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-10">
        <div className="grid sm:grid-cols-3 gap-10 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-11 w-11 rounded-full overflow-hidden ring-1 ring-gold/40">
                <Image
                  src="/logo.jpeg"
                  alt="South Indian VAS logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <span className="font-display font-semibold text-white text-sm">
                SOUTH INDIAN <span className="text-gradient-gold">VAS</span>
              </span>
            </div>
            <p className="text-sm text-mist leading-relaxed max-w-xs">
              Reliable remote business support for startups, entrepreneurs
              and enterprises — everywhere you are.
            </p>
          </div>

          <div className="sm:justify-self-center">
            <p className="eyebrow text-gold-soft mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:justify-self-end">
            <p className="eyebrow text-gold-soft mb-4">Follow Us</p>
            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="h-10 w-10 rounded-full flex items-center justify-center glass hover:shadow-glow-cyan hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon size={16} className="text-mist" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-mist">
            © 2026 South Indian VAS. All rights reserved.
          </p>
          <p className="text-xs text-mist">
            Crafted with care for businesses everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
