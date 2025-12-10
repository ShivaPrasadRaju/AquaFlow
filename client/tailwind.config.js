/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aqua: {
          500: '#007BFF', // Primary Blue
          600: '#0056b3', // Darker Blue
          700: '#004080', // Deep Navy
          50: '#F0F8FF', // Alice Blue
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      animation: {
        'bounce-short': 'bounce-short 0.3s ease-in-out 1',
        'fade-in': 'fadeIn 0.5s ease-out',
        'fill-water': 'fillWater 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'bounce-short': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.95)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fillWater: {
            '0%': { transform: 'translateY(0)' },
            '100%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
