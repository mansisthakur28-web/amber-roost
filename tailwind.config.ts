import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "420px",
      },
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#F7F4EE",
          200: "#EDE7DC",
          300: "#DFD5C3",
          400: "#CCBEA6",
        },
        espresso: {
          950: "#140F0C",
          900: "#231B15",
          850: "#2B211B",
          800: "#362B23",
          700: "#4D3E33",
          600: "#695648",
          400: "#9C8573",
          200: "#D3C7BD",
        },
        sage: {
          50: "#F4F6F2",
          100: "#E6ECE3",
          200: "#CDD9C7",
          600: "#5D6B52",
          700: "#4A5641",
          800: "#374130",
        },
        terracotta: {
          400: "#CD7E55",
          500: "#B8734D",
          600: "#9C5E3B",
        },
        amberGold: {
          300: "#E5D7B7",
          400: "#D8C6A5",
          500: "#C4AD84",
          600: "#A89167",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(35, 27, 21, 0.04)",
        card: "0 6px 24px rgba(35, 27, 21, 0.06)",
        float: "0 14px 40px rgba(35, 27, 21, 0.12)",
        book: "0 20px 50px rgba(20, 15, 12, 0.22), 0 4px 12px rgba(20, 15, 12, 0.1)",
        page: "inset -8px 0 20px rgba(0, 0, 0, 0.05), 0 4px 15px rgba(0,0,0,0.06)",
      },
      transitionTimingFunction: {
        book: "cubic-bezier(0.25, 1, 0.5, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
