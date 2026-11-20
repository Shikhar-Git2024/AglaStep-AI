/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFFFF',
          100: '#FFFDF9',
          200: '#FFF9F0',
          300: '#FBF2E3',
          400: '#F4E7CE'
        },
        navy: {
          900: '#0F1E2E',
          800: '#18324B',
          700: '#224363',
          600: '#2F577E'
        },
        teal: {
          brand: '#168C83',
          hover: '#12736B',
          light: '#E6F4F2'
        },
        gold: {
          brand: '#F2C14E',
          soft: '#FCEFC7'
        }
      }
    },
  },
  plugins: [],
}
