import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f9ff",
          100: "#e0f2ff",
          200: "#b9e3ff",
          300: "#7ccfff",
          400: "#36b4ff",
          500: "#0594f7",
          600: "#0177d4",
          700: "#005ea9",
          800: "#054f89",
          900: "#0a3d66"
        }
      }
    }
  },
  plugins: []
};

export default config;
