import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F7F2",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#174C3C",
          soft: "#EAF3EE",
          dark: "#0F362A",
        },
        sandstone: "#E8D8BE",
        terracotta: "#B85F42",
        muted: {
          DEFAULT: "#667169",
          foreground: "#849088",
        },
        border: "#DFE5DD",
        warning: {
          DEFAULT: "#9A650B",
          soft: "#FFF2DE",
        },
        danger: {
          DEFAULT: "#B43C35",
          soft: "#FCEBE8",
        },
      },
      borderRadius: {
        sm: "10px",
        md: "14px",
        lg: "18px",
        pill: "9999px",
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", "system-ui", "-apple-system", "sans-serif"],
        devanagari: ["var(--font-noto-sans)", "system-ui", "sans-serif"],
        numeric: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      width: {
        mobile: "390px",
        desktop: "1440px",
      },
    },
  },
  plugins: [],
};

export default config;

