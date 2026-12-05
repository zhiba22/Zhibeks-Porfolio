/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#6096fa',
          500: '#3b76d6',
          600: '#2557b0',
          700: '#1d4589',
          800: '#1a3a6e',
          900: '#172f57',
        },
      },
    },
  },
  plugins: [],
};
