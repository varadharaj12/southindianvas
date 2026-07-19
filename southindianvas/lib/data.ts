import {
  Briefcase,
  Headset,
  Keyboard,
  Mail,
  Bot,
  Search,
  Users,
  Building2,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: Briefcase,
    title: "Executive Virtual Assistant",
    description:
      "Dedicated support for founders and leadership — inbox triage, travel, briefings and day-to-day operations handled with discretion.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Responsive, on-brand support across chat, email and calls that keeps your customers heard and your response times low.",
  },
  {
    icon: Keyboard,
    title: "Data Entry",
    description:
      "Accurate, structured data entry and record-keeping so your systems stay clean, current and ready to report on.",
  },
  {
    icon: Mail,
    title: "Email & Calendar Management",
    description:
      "Inboxes sorted, meetings scheduled, conflicts resolved — your calendar managed like it's our own.",
  },
  {
    icon: Bot,
    title: "AI Automation Assistance",
    description:
      "AI-assisted workflows that remove repetitive work — from drafting to data pipelines — built around how your team operates.",
  },
  {
    icon: Search,
    title: "Research Assistance",
    description:
      "Market, competitor and vendor research delivered as clear, decision-ready briefs — not raw link dumps.",
  },
  {
    icon: Users,
    title: "HR Support",
    description:
      "Onboarding coordination, documentation and scheduling support that keeps your people operations moving smoothly.",
  },
  {
    icon: Building2,
    title: "Business Operations",
    description:
      "Process documentation, vendor coordination and operational follow-through so nothing falls through the cracks.",
  },
];

export const aboutHighlights = [
  "Administrative Support",
  "Customer Support",
  "Email Management",
  "Calendar Management",
  "Data Entry",
  "Documentation",
  "AI Assisted Workflows",
  "Research",
  "Scheduling",
  "Social Media Assistance",
];

export const stats = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 24, suffix: "/7", label: "Support Availability" },
  { value: 100, suffix: "%", label: "Secure Process" },
  { value: 40, suffix: "%", label: "Average Cost Saved" },
];

export const testimonials = [
  {
    name: "Ariana Mehta",
    role: "Founder, Loomwell Studio",
    quote:
      "South Indian VAS took over our inbox and scheduling in the first week. It felt like adding a full-time hire without the overhead.",
  },
  {
    name: "David Osei",
    role: "Operations Lead, Northbridge Retail",
    quote:
      "Their data entry and documentation team is meticulous. Our reporting turnaround dropped from days to hours.",
  },
  {
    name: "Priya Raman",
    role: "CEO, Verdant Analytics",
    quote:
      "The AI-assisted workflows they set up now handle work three people used to split between them. Genuinely transformative.",
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "₹14,999",
    period: "/month",
    description: "For solo founders who need a reliable hand with the essentials.",
    features: [
      "40 hours / month support",
      "Email & calendar management",
      "Data entry & documentation",
      "Business-hours availability",
      "Dedicated assistant",
    ],
  },
  {
    name: "Professional",
    price: "₹29,999",
    period: "/month",
    description: "For growing teams that need broader, faster coverage.",
    features: [
      "100 hours / month support",
      "Everything in Starter",
      "Customer support coverage",
      "AI-assisted workflows",
      "Research & reporting",
      "Priority response time",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For enterprises that need a fully dedicated remote team.",
    features: [
      "Unlimited hours",
      "Everything in Professional",
      "Multi-assistant pod",
      "24/7 support coverage",
      "Dedicated account manager",
      "Custom SLAs & reporting",
    ],
  },
];
