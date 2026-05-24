/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#00838f',
          light: '#4fb3bf',
          dark: '#005662',
          muted: '#6b7b8d',
          accent: '#e91e63',
          surface: '#f0fbfc',
          blue: '#0277bd',
        }
      },
      boxShadow: {
        'soft': '0 20px 40px -15px rgba(0,0,0,0.05)',
        'glow': '0 0 60px rgba(0, 131, 143, 0.15)',
        'glow-teal': '0 0 60px rgba(0, 131, 143, 0.2)',
      },
      animation: {
        'bounce-slow': 'bounce-slow 3s infinite',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-5%)', animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)' },
          '50%': { transform: 'translateY(0)', animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 40px rgba(0, 131, 143, 0.2)' },
          '50%': { boxShadow: '0 0 80px rgba(0, 131, 143, 0.4)' },
        },
      }
    },
  },
  plugins: [],
}
