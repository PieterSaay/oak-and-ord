/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        oak: {
          50:  '#FAF8F5',
          100: '#F0EBE3',
          200: '#DDD4C5',
          300: '#C5B49E',
          400: '#A8906F',
          500: '#8B7355',
          600: '#6E5940',
          700: '#52412E',
          800: '#3D2F20',
          900: '#2A1F14',
        },
        amber: {
          accent: '#C8872E',
        },
      },
    },
  },
  plugins: [],
}
