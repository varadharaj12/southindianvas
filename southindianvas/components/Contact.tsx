"use client";

import { useState } from "react";
import { Mail, Globe, Send, CheckCircle2 } from "lucide-react";
import FadeIn from "./ui/FadeIn";
import Eyebrow from "./ui/Eyebrow";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-cyan-glow opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center max-w-2xl mx-auto mb-16">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Let&apos;s talk about{" "}
            <span className="text-gradient-gold">your business</span>
          </h2>
          <p className="mt-4 text-mist">
            Tell us what you need support with, and we&apos;ll get back to you
            within one business day.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-8">
          <FadeIn className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-8 sm:p-10 space-y-5"
            >
              {submitted ? (
                <div className="flex flex-col items-center text-center py-10">
                  <CheckCircle2 size={44} className="text-cyanx mb-4" />
                  <p className="text-white font-display font-semibold text-lg">
                    Message sent
                  </p>
                  <p className="text-mist text-sm mt-2">
                    Thanks for reaching out — we&apos;ll be in touch shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="field-input"
                      />
                    </Field>
                    <Field label="Email" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="field-input"
                      />
                    </Field>
                  </div>
                  <Field label="Phone" htmlFor="phone">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="field-input"
                    />
                  </Field>
                  <Field label="Message" htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your business and what support you need..."
                      className="field-input resize-none"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-violet to-cyanx shadow-glow hover:shadow-glow-cyan transition-all duration-300 hover:scale-[1.02]"
                  >
                    Send Message
                    <Send size={16} />
                  </button>
                </>
              )}
            </form>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-2">
            <div className="glass rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-center gap-8">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 shrink-0 rounded-full flex items-center justify-center bg-gradient-to-br from-violet/30 to-cyanx/20 ring-1 ring-white/10">
                  <Mail size={18} className="text-cyanx" />
                </div>
                <div>
                  <p className="text-xs text-mist mb-1">Email</p>
                  <a
                    href="mailto:info@southindianvas.com"
                    className="text-white font-medium hover:text-gold-soft transition-colors"
                  >
                    info@southindianvas.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 shrink-0 rounded-full flex items-center justify-center bg-gradient-to-br from-violet/30 to-cyanx/20 ring-1 ring-white/10">
                  <Globe size={18} className="text-cyanx" />
                </div>
                <div>
                  <p className="text-xs text-mist mb-1">Website</p>
                  <a
                    href="https://www.southindianvas.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium hover:text-gold-soft transition-colors"
                  >
                    www.southindianvas.com
                  </a>
                </div>
              </div>
              <div className="kolam-line" />
              <p className="text-sm text-mist leading-relaxed">
                Prefer to talk it through first? Reach out and we&apos;ll set up a
                short call to understand what your business needs.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <style jsx global>{`
        .field-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.9rem;
          padding: 0.85rem 1rem;
          color: #fff;
          font-size: 0.9rem;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .field-input::placeholder {
          color: #756e8a;
        }
        .field-input:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 0.5);
          box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-medium text-mist mb-2"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
