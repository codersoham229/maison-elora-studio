import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        elora: {
          ivory: "#FAF7F2",
          "ivory-light": "#FDFBF7",
          "ivory-dark": "#F3EDE4",
          cream: "#ECE4D8",
          champagne: "#C5A880",
          "champagne-light": "#E2D4C1",
          "champagne-dark": "#9D7D54",
          gold: "#B9975B",
          taupe: "#7F736C",
          "taupe-light": "#AFA59F",
          brown: "#433832",
          "brown-dark": "#2B231E",
          noir: "#151312",
          "noir-card": "#1E1B19",
          charcoal: "#262321",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        editorial: "0.18em",
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(21, 19, 18, 0.07)",
        "luxury-dark": "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
        "gold-glow": "0 0 25px rgba(197, 168, 128, 0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out forwards",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
