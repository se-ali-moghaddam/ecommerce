/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08080a',
          900: '#0c0c0f',
          800: '#121216',
          700: '#1a1a20',
          600: '#232329',
          500: '#2e2e36',
        },
        gold: {
          50: '#fbf6e9',
          100: '#f6ebc8',
          200: '#eed794',
          300: '#e4c25c',
          400: '#d4af37',
          500: '#c19b2a',
          600: '#a07d20',
          700: '#7d621a',
        },
        sand: {
          50: '#faf7f2',
          100: '#f3ede1',
          200: '#e8dcc6',
          300: '#dcc4a3',
          400: '#cba878',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(212, 175, 55, 0.35)',
        card: '0 20px 60px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'gold-sheen':
          'linear-gradient(135deg, #d4af37 0%, #f6ebc8 40%, #d4af37 60%, #a07d20 100%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.5s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
