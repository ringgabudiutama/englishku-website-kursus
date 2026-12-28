import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // biru malam untuk tulisan, tombol, dan bagian gelap
        api: "#DB3A18",
        forest: { 50: "#F7F6FA", 100: "#E6E7F1", 500: "#4F5AA0", 600: "#3A4484", 700: "#2F3870", 800: "#252C5C", 900: "#1B2149", 950: "#14193A" },
        // oranye kemerahan, warna utama
        brand: { 50: "#FFF4F0", 100: "#FFE4DC", 200: "#FFCBBD", 300: "#FFA78F", 400: "#FF7F60", 500: "#FF5F3D", 600: "#D23814", 700: "#AC2B0E", 800: "#86220C", 900: "#5C1809" },
        sun: { 50: "#FFF4F0", 100: "#FFE4DC", 200: "#FFCBBD", 300: "#FFA78F", 400: "#FF5F3D", 500: "#D23814", 600: "#AC2B0E" },
        ink: { 900: "#14193A", 700: "#373C5A", 500: "#5B6079", 300: "#A5A8B8", 100: "#ECEAF0" },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-poppins)", "sans-serif"],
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
