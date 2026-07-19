import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#07050D",
          soft: "#0F0A1E",
          card: "#130D24",
        },
        violet: {
          DEFAULT: "#7C3AED",
          deep: "#4C1D95",
          bright: "#A78BFA",
        },
        gold: {
          DEFAULT: "#D4AF37",
          soft: "#F1D97A",
          deep: "#9A7B21",
        },
        cyanx: {
          DEFAULT: "#22D3EE",
          soft: "#67E8F9",
          deep: "#0E7490",
        },
        mist: "#C9C3DA",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 30%, rgba(124,58,237,0.35), transparent 60%)",
        "cyan-glow":
          "radial-gradient(circle at 80% 20%, rgba(34,211,238,0.25), transparent 55%)",
        "gold-glow":
          "radial-gradient(circle at 20% 80%, rgba(212,175,55,0.20), transparent 55%)",
        "grain": "url('/noise.png')",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-slow": "float 14s ease-in-out infinite",
        "spin-slow": "spin 22s linear infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        drift: "drift 30s linear infinite",
        shimmer: "shimmer 2.6s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-22px) translateX(10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        drift: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(124,58,237,0.55)",
        "glow-gold": "0 0 40px -8px rgba(212,175,55,0.45)",
        "glow-cyan": "0 0 40px -8px rgba(34,211,238,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
