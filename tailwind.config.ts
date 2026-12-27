import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // biru tua untuk bagian gelap
        forest: {
          50: "#F1F4FC",
          100: "#DDE3F3",
          500: "#2A47AB",
          600: "#1D3A94",
          700: "#18317D",
          800: "#13265A",
          900: "#0F1F55",
          950: "#0B1740",
        },
        // primary vivid red — main brand color (buttons, links, headline accent)
        brand: {
          50: "#FFF2F3",
          100: "#FFE1E3",
          200: "#FFC4C9",
          300: "#FF98A1",
          400: "#F9606D",
          500: "#F03A46",
          600: "#D91F2E",
          700: "#B51625",
          800: "#8E1220",
          900: "#640C17",
        },
        // bright vermilion — secondary accent (CTA highlights, badges, price tags)
        sun: {
          50: "#FFF4F1",
          100: "#FFE3DC",
          200: "#FFC3B3",
          300: "#FF9B85",
          400: "#FF5A36",
          500: "#E8441F",
          600: "#C13617",
        },
        // neutral warm grays for body text / borders
        ink: {
          900: "#141B33",
          700: "#333B57",
          500: "#5A6280",
          300: "#A9B0C6",
          100: "#E8ECF7",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-sora)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,20,20,0.05), 0 8px 24px -8px rgba(26,20,20,0.12)",
        "card-hover": "0 4px 10px rgba(26,20,20,0.07), 0 16px 32px -12px rgba(95,11,22,0.22)",
      },
      borderRadius: {
        xl2: "1.125rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
