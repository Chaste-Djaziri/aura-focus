/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8b5cf6", // Violet 500
        background: "#09090b", // Zinc 950
        card: "#18181b", // Zinc 900
        accent: "#a78bfa", // Violet 400
      },
    },
  },
  plugins: [],
}
