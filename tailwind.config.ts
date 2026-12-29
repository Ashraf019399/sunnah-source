import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        xs: "480px"
      },
      colors: {
        brand: {
          50: "#F0F6F2",
          100: "#E3EDE5",
          200: "#C4DBC8",
          300: "#9BC1A2",
          400: "#6AA175",
          500: "#3E804C",
          600: "#22633B",
          700: "#1B4D2E",
          800: "#143C23",
          900: "#0D2A18",
          950: "#071A0F"
        },
        surface: { canvas: "#FBF9F5", muted: "#F4EFE6", border: "#E5DEC9" },
        charcoal: {
          50: "#F8F9F8",
          100: "#F1F3F1",
          200: "#E2E5E2",
          300: "#C6CCC6",
          400: "#9BA39B",
          500: "#767D76",
          600: "#616761",
          700: "#4E544E",
          800: "#313531",
          900: "#181A18"
        },
        accent: { amber: "#D48B28", dark: "#B2711C" }
      },
      boxShadow: {
        "2xs": "0 1px 2px 0 rgba(0, 0, 0, 0.04)",
        xs: "0 1px 2px 0 rgba(24, 26, 24, 0.06)",
        subtle: "0 1px 3px 0 rgba(24, 26, 24, 0.06), 0 1px 2px -1px rgba(24, 26, 24, 0.04)",
        card: "0 6px 20px -4px rgba(13, 42, 24, 0.08), 0 2px 6px -2px rgba(13, 42, 24, 0.04)",
        drawer: "-8px 0 32px rgba(13, 42, 24, 0.16)"
      },
      backdropBlur: {
        xs: "2px"
      },
      scale: {
        102: "1.02"
      },
      zIndex: {
        45: "45"
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "var(--font-hind-siliguri)", "system-ui", "sans-serif"],
        bengali: ["var(--font-hind-siliguri)", "system-ui", "sans-serif"],
        hind: ["var(--font-hind-siliguri)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
export default config;
