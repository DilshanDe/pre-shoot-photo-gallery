/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#f0d583',
          DEFAULT: '#c9a84c',
          dark: '#8a6a20',
        },
        dark: {
          DEFAULT: '#0f0b07',
          mid: '#1a1309',
          card: '#211a0e',
        },
        cream: '#f7f0e8',
        offwhite: {
          DEFAULT: '#FAF8F5',
          dark: '#F3EFE9',
        },
        green: {
          light: '#8da693',
          DEFAULT: '#1e3e26',
          dark: '#132e1a',
        },
        rose: {
          light: '#f2d2d2',
          DEFAULT: '#d49292',
          dark: '#a35858',
        },
      },
      fontFamily: {
        display: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'pulse-soft': 'pulse 3s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'gold': '0 0 40px rgba(201, 168, 76, 0.2)',
        'gold-lg': '0 0 80px rgba(201, 168, 76, 0.3)',
      }
    },
  },
  plugins: [],
}