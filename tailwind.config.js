/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8dcc8',
          300: '#d4c0a0',
          400: '#c0a478',
          500: '#a88860',
          600: '#8b6f4d',
          700: '#6d5640',
          800: '#5a4736',
          900: '#4a3b2e',
        },
        accent: {
          50: '#f9f7f4',
          100: '#f0ebe3',
          200: '#e0d5c7',
          300: '#d0bfab',
          400: '#c0a98f',
          500: '#b09373',
          600: '#8d7659',
          700: '#6a5943',
          800: '#473c2d',
          900: '#241f17',
        }
      }
    },
  },
  plugins: [],
}
