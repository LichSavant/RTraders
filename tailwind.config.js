/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.{html,js}",
    "./assets/js/**/*.{js}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#0F172A",
        accent: "#38BDF8",
        card: "rgba(255,255,255,0.05)"
      },
      boxShadow: {
        glow: "0 0 30px rgba(59,130,246,0.25)"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}