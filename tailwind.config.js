/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#E85D26',   // primary terracotta-orange
          600: '#d04e1f',
          700: '#b03f18',
          800: '#8b3012',
          900: '#6b220d',
        },
        forest: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#2A4D3E',   // deep forest green
          600: '#1f3d30',
          700: '#182f24',
          800: '#112219',
          900: '#0a160f',
        },
        warm: {
          50:  '#FFFBF5',   // page bg
          100: '#FDF0E0',   // card bg
          200: '#F5E6CC',
          300: '#E8D4B0',
          400: '#D4BA8A',
          500: '#B89A68',
          600: '#8C7048',
          700: '#6B4F2E',
          800: '#4A3318',
          900: '#2E1E09',
          950: '#1A1208',   // text
        },
        sun: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F5C842',   // bright yellow accent
          600: '#D4A017',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'fluid-hero':  'clamp(3.5rem, 10vw, 9rem)',
        'fluid-title': 'clamp(2.5rem, 6vw, 5rem)',
        'fluid-sub':   'clamp(1.25rem, 3vw, 2rem)',
      },
      animation: {
        'marquee':     'marquee 28s linear infinite',
        'marquee2':    'marquee2 28s linear infinite',
        'float':       'float 5s ease-in-out infinite',
        'blob':        'blob 8s ease-in-out infinite',
        'spin-slow':   'spin 12s linear infinite',
      },
      keyframes: {
        marquee:  { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        marquee2: { '0%': { transform: 'translateX(50%)' }, '100%': { transform: 'translateX(0%)' } },
        float:    { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-16px) rotate(2deg)' } },
        blob:     { '0%,100%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' }, '50%': { borderRadius: '30% 60% 70% 40%/50% 60% 30% 60%' } },
      },
      boxShadow: {
        'brand': '0 8px 32px rgba(232,93,38,0.25)',
        'card':  '0 2px 16px rgba(26,18,8,0.08)',
        'card-hover': '0 12px 40px rgba(26,18,8,0.15)',
      },
    },
  },
  plugins: [],
};
