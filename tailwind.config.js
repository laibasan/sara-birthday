/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: { glow: '#34d399', DEFAULT: '#10b981', dark: '#047857' },
        teal: { glow: '#2dd4bf', DEFAULT: '#14b8a6', dark: '#0d9488' },
        crimson: { glow: '#f87171', DEFAULT: '#dc2626', dark: '#991b1b' },
        gold: { glow: '#fde68a', DEFAULT: '#fbbf24', dark: '#b45309' },
        purple: { glow: '#c084fc', DEFAULT: '#a855f7', dark: '#7c3aed' },
        orange: { glow: '#fdba74', DEFAULT: '#f97316', dark: '#c2410c' },
        night: { DEFAULT: '#0a0f1a', mid: '#111827', light: '#1e293b' },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        noto: ['Noto Sans JP', 'sans-serif'],
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'sakura': 'sakura 12s linear infinite',
        'slash': 'slash 0.5s ease-out forwards',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.03)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(45,212,191,0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(251,191,36,0.6)' },
        },
        sakura: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.3' },
        },
        slash: {
          '0%': { transform: 'scale(0) rotate(-45deg)', opacity: '1' },
          '100%': { transform: 'scale(2.5) rotate(45deg)', opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
