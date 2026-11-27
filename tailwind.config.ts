import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "espresso-black": "#0B0908",
        "dark-roast": "#12100E",
        "cafe-charcoal": "#1A1715",
        "cafe-card": "#171412",
        "cafe-border": "rgba(212, 163, 115, 0.15)",
        "latte-gold": {
          DEFAULT: "#D4A373",
          light: "#E5B788",
          dark: "#B88452",
        },
        "cream-white": "#F5F0EB",
        foam: "rgba(245, 240, 235, 0.70)",
        "foam-dim": "rgba(245, 240, 235, 0.45)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        widest: "0.25em",
        ultra: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;

