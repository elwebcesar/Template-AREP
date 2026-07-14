/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html"],
  safelist: [
    "-translate-x-full",
    "active",
  ],
  theme: {
    extend: {
      screens: {
        xs: "480px",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        light: "#f9f9f9",
        black: "#212121",
        error: "#ff0000",
        accuracy: "#0fa609",
        secondary: "#f7f3f2",
        primary: {
          50: "#b588ff",
          100: "#a179ff",
          200: "#8d6aff",
          300: "#654cd4",
          400: "#503ca9",
          500: "#3c2d7f",
          600: "#2d225f",
          700: "#231a4a",
        },
        dark: {
          50: "#21426f",
          100: "#1d3b64",
          200: "#1a3458",
          300: "#172E4D",
          400: "#12243d",
          500: "#0e1d31",
          600: "#0b1727",
          700: "#09121f",
        },
        grey: {
          50: "#e8ebed",
          100: "#f0f2f5",
          200: "#dce0e4",
          300: "#c8cdd2",
          400: "#b4b9be",
          500: "#a0a5aa",
          600: "#808387",
          700: "#606367",
          800: "#404347",
          900: "#3a3c40",
        },
      },
    },
  },
  plugins: [],
}
