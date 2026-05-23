/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#000000",
          dark: "#0a0a0c",
          darkGray: "#1d1d1f",
          gray: "#86868b",
          silver: "#f5f5f7",
          silverAccent: "#e8e8ed",
          glowBlue: "#0071e3",
          electricBlue: "#2997ff",
        }
      },
      fontFamily: {
        sans: [
          "SF Pro Display",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "sans-serif"
        ],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'blue-glow': '0 0 25px rgba(0, 113, 227, 0.15)',
        'blue-glow-intense': '0 0 40px rgba(41, 151, 255, 0.35)',
      }
    },
  },
  plugins: [],
}
