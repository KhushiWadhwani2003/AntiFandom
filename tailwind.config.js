/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          400: '#B266FF',
          500: '#8A2BE2', // Electric Purple
          700: '#6A0DAD', // Royal Purple
          900: '#2E004F', // Deep Background
          950: '#1A0526', // Very Dark
        },
        neutral: {
          900: '#1A1A1A', // Canvas Base
        },
        gold: {
          400: '#FFD700',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}