import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clinical: {
          50: "#f0f4ff",
          100: "#e0e9ff",
          200: "#c7d7fe",
          300: "#a4bcfc",
          400: "#7c9bf8",
          500: "#5b7bf2",
          600: "#3f5ae6",
          700: "#3347d3",
          800: "#2c3bab",
          900: "#293587",
        },
        lavender: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
        },
      },
    },
  },
  plugins: [],
};

export default config;
