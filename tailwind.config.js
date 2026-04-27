/** @type {import('tailwindcss').Config} */
export default {
  // Mode sombre activé via la classe CSS
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Palette de couleurs personnalisée
      colors: {
        gold: {
          DEFAULT: '#D4A017',
          light: '#E8B830',
          dark: '#A87C10',
          50: '#fdf8e7',
          100: '#faf0c3',
          200: '#f5e08a',
          300: '#eeca4e',
          400: '#E8B830',
          500: '#D4A017',
          600: '#A87C10',
          700: '#7d5c0c',
          800: '#533d08',
          900: '#2a1f04',
        },
        dark: {
          DEFAULT: '#0a0a0a',
          50: '#1a1a1a',
          100: '#141414',
          200: '#111111',
          300: '#0d0d0d',
          400: '#0a0a0a',
          500: '#080808',
        },
        anthracite: {
          DEFAULT: '#2a2a2a',
          light: '#3a3a3a',
          dark: '#1a1a1a',
        }
      },
      // Typographie personnalisée
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      // Animations personnalisées
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 160, 23, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 160, 23, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      // Ombres personnalisées
      boxShadow: {
        'gold': '0 0 20px rgba(212, 160, 23, 0.4)',
        'gold-lg': '0 0 40px rgba(212, 160, 23, 0.5)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.6)',
      },
      // Backdrop blur pour glassmorphism
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
