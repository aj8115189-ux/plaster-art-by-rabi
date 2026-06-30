/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens — these flip automatically between light/dark
        // because they read CSS variables defined in index.css (:root / .dark)
        plaster: {
          DEFAULT: "rgb(var(--c-plaster) / <alpha-value>)",
          deep: "rgb(var(--c-plaster-deep) / <alpha-value>)",
        },
        mold: {
          DEFAULT: "rgb(var(--c-mold) / <alpha-value>)",
          soft: "rgb(var(--c-mold-soft) / <alpha-value>)",
        },
        clay: {
          text: "rgb(var(--c-clay-text) / <alpha-value>)",
          muted: "rgb(var(--c-clay-muted) / <alpha-value>)",
        },
        // Static brand tokens — these NEVER flip, used for permanently-dark
        // surfaces (footer, CTA bands, buttons, badges) so brand identity
        // stays consistent in both themes
        ebony: {
          DEFAULT: "#211F1C",
          soft: "#33312C",
        },
        bone: "#F3EEE6",
        bronze: {
          DEFAULT: "#9C7A4D",
          light: "#C2A06C",
          dark: "#7A5E37",
        },
        sage: {
          DEFAULT: "#6B7259",
          light: "#8B9173",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        organic: "28px 10px 28px 10px",
        "organic-sm": "18px 6px 18px 6px",
        "organic-rev": "10px 28px 10px 28px",
      },
      boxShadow: {
        relief:
          "0 1px 0 rgba(255,255,255,0.6) inset, 0 -1px 0 rgba(0,0,0,0.04) inset, 0 18px 40px -16px rgba(33,31,28,0.25), 0 6px 14px -8px rgba(33,31,28,0.18)",
        "relief-lg":
          "0 1px 0 rgba(255,255,255,0.65) inset, 0 28px 60px -20px rgba(33,31,28,0.32), 0 10px 20px -10px rgba(33,31,28,0.22)",
        "relief-sm":
          "0 1px 0 rgba(255,255,255,0.5) inset, 0 8px 20px -10px rgba(33,31,28,0.22)",
        glass: "0 8px 32px rgba(33,31,28,0.12)",
      },
      backdropBlur: {
        glass: "16px",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "pour-in": "pourIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pourIn: {
          "0%": { opacity: 0, transform: "scale(0.92) translateY(18px)" },
          "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
