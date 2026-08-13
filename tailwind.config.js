/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: ['Sora', 'Noto Sans SC', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50: '#E8F1FF',
          100: '#D1E3FF',
          200: '#A3C7FF',
          300: '#75ABFF',
          400: '#478FFF',
          500: '#0B5FFF',
          600: '#0A4FD9',
          700: '#083FB3',
          800: '#062F8D',
          900: '#041F66',
        },
        ink: {
          900: '#0A0E1A',
          800: '#121829',
          700: '#1A2138',
          600: '#232D4A',
        },
        electric: '#00D4FF',
        ember: '#FF6B35',
      },
      boxShadow: {
        'glow': '0 0 0 2px rgba(0, 212, 255, 0.55), 0 0 24px rgba(0, 212, 255, 0.25)',
        'glow-soft': '0 0 0 1px rgba(0, 212, 255, 0.4), 0 0 16px rgba(0, 212, 255, 0.15)',
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
