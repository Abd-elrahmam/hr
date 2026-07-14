/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#DEE0FF",
          100: "#BBC3FF",
          200: "#96A3F5",
          300: "#6A7DE6",
          400: "#4C58A5",
          500: "#33408B",
          600: "#293681",
          700: "#1D2966",
          800: "#0F1E6B",
          900: "#000F5D",
        },
        surface: "#FFFFFF",
        canvas: "#E7FEFD",
        success: { light: "#DCFCE7", DEFAULT: "#16A34A", dark: "#166534" },
        warning: { light: "#FFEDD5", DEFAULT: "#EA580C", dark: "#9A3412" },
        danger: { light: "#FEE2E2", DEFAULT: "#DC2626", dark: "#991B1B" },
        ink: {
          900: "#1A1A1A",
          700: "#4A5568",
          500: "#6B7280",
          300: "#C6C5D3",
          200: "#D0E7E6",
          100: "#E7FEFD",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.05)",
        popover: "0 8px 24px rgba(15, 23, 42, 0.12)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
