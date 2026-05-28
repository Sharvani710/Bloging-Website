/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 80px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(14, 165, 233, 0.18), transparent 35%), linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(30, 41, 59, 0.9))",
      },
    },
  },
  plugins: [],
};