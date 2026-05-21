import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: "#B8973E",
        "gold-light": "#D4AF6A",
        champagne: "#F5F0E8",
        cream: "#EDE8DC",
        charcoal: "#1C1C1C",
        slate: "#4A4A4A"
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"]
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 6vw, 5.5rem)", { lineHeight: "1.1", letterSpacing: "0.02em" }],
        "display-lg": ["clamp(2.25rem, 4vw, 3.75rem)", { lineHeight: "1.15", letterSpacing: "0.02em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "0.01em" }]
      },
      spacing: {
        section: "6rem",
        "section-sm": "4rem"
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "gold-line": "goldLine 0.8s ease forwards"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.08)", opacity: "0.85" }
        },
        goldLine: {
          "0%": { width: "0%" },
          "100%": { width: "100%" }
        }
      },
      boxShadow: {
        "gold-sm": "0 2px 12px rgba(184, 151, 62, 0.15)",
        "gold-md": "0 4px 24px rgba(184, 151, 62, 0.25)",
        card: "0 2px 20px rgba(28, 28, 28, 0.06)",
        "card-hover": "0 8px 40px rgba(28, 28, 28, 0.12)"
      }
    }
  },
  plugins: [typography]
};

export default config;
