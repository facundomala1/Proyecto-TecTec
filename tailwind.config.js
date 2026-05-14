/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        tectec: {
          dark: '#030712',
          card: '#0f172a',
          primary: '#3b82f6',
          accent: '#8b5cf6',
        }
      }
    },
  },
  plugins: [],
}
