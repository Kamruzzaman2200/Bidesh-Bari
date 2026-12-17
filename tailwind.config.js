/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";
import daisyuiThemes from "daisyui/src/theming/themes.js";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#071F59",
          50: "#EEF2FB",
          100: "#D9E2F7",
          200: "#B3C5EF",
          600: "#0F3180",
          700: "#0A2567",
          800: "#071F59",
          900: "#05153D",
          950: "#030E29",
        },
        gold: {
          DEFAULT: "#C9922A",
          light: "#E5B45B",
          dark: "#A37218",
          soft: "#FBF5E8",
        },
        study: {
          DEFAULT: "#0D7A6F",
          light: "#129C8E",
          soft: "#ECF8F6",
        },
        work: {
          DEFAULT: "#1E40AF",
          light: "#2563EB",
          soft: "#EFF6FF",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
      boxShadow: {
        editorial: "0 18px 45px -18px rgba(7, 31, 89, 0.14)",
        card: "0 8px 30px -10px rgba(7, 31, 89, 0.08)",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        light: {
          ...daisyuiThemes.light,
          primary: "#071F59",
          "primary-content": "#FFFFFF",
          secondary: "#C9922A",
          "secondary-content": "#FFFFFF",
          accent: "#0D7A6F",
          neutral: "#0F172A",
          "base-100": "#FFFFFF",
          "base-200": "#F7F9FC",
          "base-300": "#E2E8F0",
        },
      },
    ],
  },
};
