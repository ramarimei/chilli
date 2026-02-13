import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./contexts/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warmth: {
          50: "#fdf8f0",
          100: "#f9eddb",
          200: "#f3d9b5",
          300: "#ecc08a",
          400: "#e4a55e",
          500: "#dc8b3c",
          600: "#cd7232",
          700: "#aa582b",
          800: "#884729",
          900: "#6e3b24",
        },
        calm: {
          50: "#f0fafa",
          100: "#d6f1f1",
          200: "#b0e3e4",
          300: "#7ccdd0",
          400: "#4fb3b8",
          500: "#35979d",
          600: "#2e7a82",
          700: "#2b636a",
          800: "#2a5157",
          900: "#27444a",
        },
        trust: {
          50: "#f4f7f7",
          100: "#e2ebea",
          200: "#c5d7d5",
          300: "#a0bbb8",
          400: "#7a9d99",
          500: "#5f827f",
          600: "#4b6966",
          700: "#3f5654",
          800: "#354745",
          900: "#2e3d3b",
        },
        severity: {
          none: "#6b9e6b",
          low: "#b8a040",
          medium: "#d4883a",
          high: "#c45a3c",
          critical: "#a83232",
        },
      },
      animation: {
        "slide-up": "slideUp 0.4s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
        "pulse-gentle": "pulseGentle 2s ease-in-out infinite",
      },
      keyframes: {
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseGentle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
