/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        petal: {
          50: '#FFF7FA',
          100: '#FDEAF1',
          200: '#FAD3E1',
          300: '#F3AFC9',
          400: '#E884AC',
          500: '#D8618F',
          600: '#C14A78',
          700: '#9F3861',
          800: '#7A2A4A',
          900: '#4E1B30',
        },
        ink: {
          DEFAULT: '#241419',
          800: '#2E1920',
          700: '#3A2029',
          600: '#4A2C36',
        },
        gold: {
          400: '#E6C79C',
          500: '#C9A063',
        },
        cream: '#FFFBF8',
        blush: '#FBE7EE',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 50px -12px rgba(216, 97, 143, 0.5)',
        card: '0 10px 34px -14px rgba(78, 27, 48, 0.22)',
        soft: '0 2px 14px rgba(78, 27, 48, 0.07)',
      },
      backgroundImage: {
        'petal-gradient': 'linear-gradient(135deg, #F3AFC9 0%, #D8618F 55%, #9F3861 100%)',
        'petal-gradient-soft': 'linear-gradient(135deg, #FDEAF1 0%, #FAD3E1 100%)',
        'ink-gradient': 'linear-gradient(180deg, #2E1920 0%, #4E1B30 100%)',
        'shimmer': 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 100%)',
      },
      borderRadius: {
        xl2: '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
