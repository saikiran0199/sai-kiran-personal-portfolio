/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        charcoal: {
          950: '#0a0a0c',
          900: '#101014',
          850: '#16161c',
          800: '#1c1c24',
          700: '#26262f',
          600: '#34343f',
        },
        electric: {
          300: '#7db4ff',
          400: '#5a97ff',
          500: '#3b7dff',
          600: '#2563eb',
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
        },
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #3b7dff 0%, #8b5cf6 100%)',
      },
      animation: {
        'float-slow': 'floatY 7s ease-in-out infinite',
        'float-slower': 'floatY 11s ease-in-out infinite',
        'spin-slower': 'spin 22s linear infinite',
        marquee: 'marquee 34s linear infinite',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
