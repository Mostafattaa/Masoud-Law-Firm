/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");
const rtl = require("tailwindcss-rtl");

module.exports = withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#b29352",
        "primary-dark": "#98772e",
      },
    },
    fontFamily: {
      sans: ['"Noto Kufi Arabic"', "sans-serif"],
      arabic: ["Cairo", "sans-serif"],
    },
  },
  plugins: [rtl],
  darkMode: "class",
});
