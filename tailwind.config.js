/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F33',
          50: '#E8EDF3',
          100: '#C9D6E4',
          200: '#9AB0C9',
          300: '#6B8AAE',
          400: '#3D6493',
          500: '#1F4A78',
          600: '#163A60',
          700: '#102A43',
          800: '#0B1F33',
          900: '#071522',
        },
        brand: {
          DEFAULT: '#1F5EFF',
          50: '#EBF0FF',
          100: '#D6E0FF',
          200: '#ADC2FF',
          300: '#84A3FF',
          400: '#5B84FF',
          500: '#1F5EFF',
          600: '#1A4FE0',
          700: '#1540B8',
          800: '#103090',
          900: '#0B2068',
        },
        teal: {
          DEFAULT: '#14B8A6',
          50: '#E6FBF8',
          100: '#C7F5EE',
          200: '#90EBDD',
          300: '#5BE0CC',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0F9B8C',
          700: '#0B7E72',
          800: '#086158',
          900: '#05443E',
        },
        ink: {
          DEFAULT: '#17202A',
          muted: '#667085',
        },
        cloud: {
          DEFAULT: '#F7F9FC',
          50: '#FBFCFE',
          100: '#F7F9FC',
          200: '#EFF3F9',
          300: '#E2E8F2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 42, 67, 0.04), 0 8px 24px -8px rgba(16, 42, 67, 0.08)',
        cardHover: '0 4px 8px rgba(16, 42, 67, 0.06), 0 24px 48px -12px rgba(16, 42, 67, 0.16)',
        glow: '0 0 0 1px rgba(31, 94, 255, 0.12), 0 12px 32px -8px rgba(31, 94, 255, 0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
};
