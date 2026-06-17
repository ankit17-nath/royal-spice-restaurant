/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FFF0EE',
          100: '#FDDDD9',
          200: '#F9B4AC',
          300: '#F48B7F',
          400: '#EF5F52',
          500: '#C0392B',
          600: '#A93226',
          700: '#8B2020',
          800: '#6E1717',
          900: '#4E0F0F',
        },
        gold: {
          100: '#FDF8E7',
          200: '#F9EDBA',
          300: '#F0D76A',
          400: '#D4AF37',
          500: '#B8960C',
          600: '#9C7C00',
        },
        cream: {
          DEFAULT: '#FAF0E6',
          50:  '#FFFDF9',
          100: '#FFF8F0',
          200: '#FAF0E6',
          300: '#F2E0CC',
          400: '#E8CCAC',
        },
        brown: {
          700: '#4A2710',
          800: '#2C1810',
          900: '#1A0F08',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        350: '350ms',
        400: '400ms',
        600: '600ms',
        700: '700ms',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease forwards',
        'fade-in':    'fadeIn 0.6s ease forwards',
        'scale-in':   'scaleIn 0.4s ease forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'gold-sm': '0 2px 12px rgba(212, 175, 55, 0.2)',
        'gold':    '0 4px 24px rgba(212, 175, 55, 0.3)',
        'gold-lg': '0 8px 48px rgba(212, 175, 55, 0.4)',
      },
    },
  },
  plugins: [],
};
