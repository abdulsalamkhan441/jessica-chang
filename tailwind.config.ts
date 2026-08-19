import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base Palette
        "deep-forest": {
          DEFAULT: "var(--deep-forest)",
          hover: "var(--deep-forest-hover)",
          muted: "var(--deep-forest-muted)",
        },
        "warm-ivory": {
          DEFAULT: "var(--warm-ivory)",
          light: "var(--warm-ivory-light)",
          dark: "var(--warm-ivory-dark)",
        },
        "forest-mist": {
          DEFAULT: "var(--forest-mist)",
          light: "var(--forest-mist-light)",
          subtle: "var(--forest-mist-subtle)",
        },
        sage: {
          DEFAULT: "var(--sage)",
          light: "var(--sage-light)",
          subtle: "var(--sage-subtle)",
        },
        terracotta: {
          DEFAULT: "var(--terracotta)",
          hover: "var(--terracotta-hover)",
          subtle: "var(--terracotta-subtle)",
        },
        stone: {
          DEFAULT: "var(--stone)",
          light: "var(--stone-light)",
          dark: "var(--stone-dark)",
        },
        // Zappia Theme
        "zappia-dark": "var(--zappia-dark)",
        "zappia-ice": "var(--zappia-ice)",
        "zappia-gold": "var(--zappia-gold)",
        "zappia-status-accent": "var(--zappia-status-accent)",
        "zappia-text-bright": "var(--zappia-text-bright)",
        "zappia-text-muted": "var(--zappia-text-muted)",
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        heading: ["var(--font-dm-serif)", "serif"],
      },
      borderRadius: {
        brand: "12px",
      },
    },
  },
  plugins: [],
};

export default config;