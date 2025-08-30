/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'criollo': {
          50: '#fef7ee',
          100: '#fdedd6',
          200: '#fbd7ac',
          300: '#f8bb77',
          400: '#f5953e',
          500: '#f2751a',
          600: '#e35a0f',
          700: '#bc420f',
          800: '#953513',
          900: '#782e13',
        },
        'mate': {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7d0c7',
          300: '#a3b1a3',
          400: '#7a8c7a',
          500: '#5f715f',
          600: '#4a5a4a',
          700: '#3d493d',
          800: '#333c33',
          900: '#2c322c',
        }
      },
      fontFamily: {
        'criollo': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'card-flip': 'card-flip 0.6s ease-in-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        'card-flip': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
