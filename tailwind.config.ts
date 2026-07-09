import type { Config } from "tailwindcss";

/**
 * Siri Tax Consultancy — Design System.
 *
 * A "Dark Premium" SaaS theme built on black / deep navy / royal blue with
 * glassmorphism and soft glow. All design tokens (color, radius, shadow,
 * typography, motion) are defined here so components never hardcode raw values.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Core surfaces
        ink: {
          DEFAULT: "#05060a",
          900: "#05060a",
          800: "#080a12",
          700: "#0b0e1a",
          600: "#101426",
        },
        navy: {
          DEFAULT: "#0a1024",
          50: "#e7eaf3",
          100: "#c2c9de",
          200: "#98a3c4",
          300: "#6d7caa",
          400: "#4c5d92",
          500: "#2f3f76",
          600: "#1f2c58",
          700: "#141d3e",
          800: "#0d1430",
          900: "#0a1024",
        },
        royal: {
          DEFAULT: "#3b6cff",
          50: "#eef3ff",
          100: "#dbe5ff",
          200: "#b9ccff",
          300: "#8faaff",
          400: "#6486ff",
          500: "#3b6cff",
          600: "#2451e6",
          700: "#1b3db4",
          800: "#173390",
          900: "#152c74",
        },
        accent: {
          // Cyan-teal used sparingly for highlights & gradients.
          DEFAULT: "#22d3ee",
          400: "#38dcf3",
          500: "#22d3ee",
          600: "#0bb8d4",
        },
        // Semantic text tokens on dark surfaces
        foreground: {
          DEFAULT: "#f5f7ff",
          muted: "#aab2cc",
          subtle: "#7b849e",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(2.75rem, 6vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(1.875rem, 4vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,108,255,0.15), 0 20px 60px -20px rgba(59,108,255,0.45)",
        "glow-sm": "0 0 30px -8px rgba(59,108,255,0.5)",
        "glow-accent": "0 0 40px -10px rgba(34,211,238,0.55)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -24px rgba(0,0,0,0.8)",
        "card-hover": "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 30px 70px -28px rgba(59,108,255,0.55)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-royal":
          "radial-gradient(60% 60% at 50% 0%, rgba(59,108,255,0.22) 0%, rgba(5,6,10,0) 70%)",
        "hero-glow":
          "radial-gradient(40% 50% at 20% 20%, rgba(59,108,255,0.28) 0%, transparent 60%), radial-gradient(40% 50% at 80% 30%, rgba(34,211,238,0.16) 0%, transparent 55%)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
