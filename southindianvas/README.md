# South Indian VAS — Landing Page

A premium, responsive landing page for South Indian VAS (Virtual Assistance Service), built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Lucide Icons

## Design
- Purple / Gold / Cyan / Black palette with soft glows and glassmorphism
- Signature "kolam" (South Indian ritual dot-pattern) SVG divider used between sections
- Lotus logo featured prominently in the hero, navbar, and footer
- Poppins for display type, Inter for body text
- Animated gradient hero background with floating glowing particles
- Scroll-triggered fade-ins, animated stat counters, hover-animated service cards
- Respects `prefers-reduced-motion` and has visible keyboard focus states

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Assembles all sections
  globals.css        Design tokens, glassmorphism utilities
components/
  Navbar.tsx          Sticky transparent navbar
  Hero.tsx            Hero with lotus logo + animated background
  About.tsx           About section + service highlights
  Services.tsx         8 animated service cards
  WhyChooseUs.tsx      Animated stat counters
  Testimonials.tsx     3 testimonial cards
  Pricing.tsx           Starter / Professional / Enterprise plans
  Careers.tsx           Open roles
  Contact.tsx           Contact form + details
  Footer.tsx             Logo, links, socials, copyright
  KolamDivider.tsx       Signature section divider
  ui/
    AnimatedCounter.tsx
    FadeIn.tsx
    Eyebrow.tsx
lib/
  data.ts             All content: nav links, services, stats, testimonials, pricing
public/
  logo.jpeg           Brand lotus logo
```

## Notes
- The contact form is front-end only — wire `handleSubmit` in `components/Contact.tsx` to your email/API backend of choice (e.g. Resend, Formspree, or a custom API route) to make it functional.
- Replace the placeholder social links in `components/Footer.tsx` with your real profile URLs.
- `public/logo.jpeg` is the uploaded brand logo; swap in a transparent PNG if you have one for cleaner edges in the circular frames.
