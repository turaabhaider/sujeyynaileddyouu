/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F6",
        cherry: "#B51F3C",
        burgundy: "#541426",
        blush: "#F5DDE3",
        pinklight: "#FCECEF",
        ink: "#21191C",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', '"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};