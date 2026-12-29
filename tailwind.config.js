/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#143524",
          dark: "#0B2015",
          light: "#1E4D35",
        },
        charcoal: "#222725",
        warmwhite: "#F9F9F6",
        gold: {
          DEFAULT: "#C5A059",
          light: "#D8B979",
          soft: "#F4EFE2",
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};