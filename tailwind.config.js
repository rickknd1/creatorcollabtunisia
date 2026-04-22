/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef0ff",
          100: "#e0e3ff",
          200: "#c6cbff",
          300: "#a4a9ff",
          400: "#8082ff",
          500: "#4F46E5",
          600: "#4338CA",
          700: "#3730A3",
          800: "#312E81",
          900: "#252468",
          DEFAULT: "#4F46E5",
        },
        accent: {
          50: "#fff1f0",
          100: "#ffe0dd",
          200: "#ffc5c0",
          300: "#ff9d95",
          400: "#fb7268",
          500: "#F75C5C",
          600: "#e53e3e",
          700: "#c03030",
          DEFAULT: "#F75C5C",
        },
        surface: {
          cream: "#FBF9F6",
          pink: "#FCE7E4",
          lavender: "#EEF0FF",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 4px 20px -6px rgba(79, 70, 229, 0.12)",
        card: "0 8px 24px -8px rgba(17, 24, 39, 0.08), 0 2px 6px -2px rgba(17,24,39,0.04)",
        pop: "0 20px 40px -12px rgba(79, 70, 229, 0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fade-in 0.4s ease-out",
        "scale-in": "scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
