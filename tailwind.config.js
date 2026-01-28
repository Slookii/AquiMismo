export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#ff6659',
          DEFAULT: '#D32F2F', // Brand Red
          dark: '#9a0007',
        },
        accent: {
          light: '#ffe54c', // Yellowish/Gold accent
          DEFAULT: '#FFA000', // Amber/Orange
          dark: '#c67100',
        },
        surface: '#FFFFFF',
        background: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
