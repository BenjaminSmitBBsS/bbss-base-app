/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07090c',
          900: '#0b0e12',
          850: '#0f131a',
          800: '#141922',
          700: '#1b2230',
          600: '#28303f',
        },
        brand: {
          50: '#e8fff4',
          100: '#c3ffe1',
          300: '#5bf0a5',
          400: '#34e08a',
          500: '#1fc873',
          600: '#12a75d',
          700: '#0d8149',
        },
        grape: {
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowpulse: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 0.5s cubic-bezier(0.22,1,0.36,1) both',
        pop: 'pop 0.25s ease-out both',
        glowpulse: 'glowpulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
