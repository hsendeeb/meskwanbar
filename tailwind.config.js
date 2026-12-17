/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* ===== Core palette (pinned brand tokens) ===== */
        sand: {
          DEFAULT: '#F9F7F2', // Warm Sand — page canvas
          50: '#FDFCF9',
          100: '#F9F7F2',
          200: '#F1EDE4',
          300: '#E8E4DA', // soft border
          400: '#D8D2C4',
        },
        cream: '#FDFCF9',
        line: '#E8E4DA',
        charcoal: '#2C2E2A', // Charcoal Earth — headings / footer
        stone: {
          DEFAULT: '#6E706A', // Muted Stone — body copy
          600: '#62645E',
          700: '#55574F',
          800: '#44463F',
        },
        primary: '#0F766E', // Botanical teal
        sage: {
          DEFAULT: '#359269',
          50: '#F0F9F4',
          100: '#DCF1E5',
          200: '#BBE2CC',
          300: '#8DC9A8',
          400: '#57AD86',
          500: '#359269',
          600: '#257654',
          700: '#1E5E46',
          800: '#194C3A',
          900: '#153F31',
          950: '#0A231B',
        },
        terracotta: {
          DEFAULT: '#C28B6B',
          50: '#FBF3EC',
          100: '#F5E5D9',
          200: '#EACBB7',
          300: '#DBAA8D',
          400: '#C28B6B',
          500: '#B37656',
          600: '#9B6145',
          700: '#7E4E38',
          800: '#5F3C2C',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'Segoe UI', 'system-ui', 'sans-serif'],
        display: ['Amiri', 'Cairo', 'serif'],
        product: ['Tajawal', 'Cairo', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '1.5rem',
          lg: '2.5rem',
          xl: '3rem',
        },
        screens: {
          '2xl': '1360px',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 2px 6px -2px rgba(44, 46, 42, 0.06), 0 18px 40px -24px rgba(44, 46, 42, 0.22)',
        lift: '0 4px 10px -4px rgba(44, 46, 42, 0.08), 0 28px 50px -26px rgba(44, 46, 42, 0.3)',
        drawer: '-28px 0 70px -30px rgba(44, 46, 42, 0.35)',
        header: '0 10px 30px -18px rgba(44, 46, 42, 0.25)',
        inset: 'inset 0 1px 0 0 rgba(253, 252, 249, 0.6)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.32)' },
          '100%': { transform: 'scale(1)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'progress-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'scale-in': 'scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'toast-in': 'toast-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pop': 'pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'spin-slow': 'spin-slow 26s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 1.6s linear infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-soft': 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
