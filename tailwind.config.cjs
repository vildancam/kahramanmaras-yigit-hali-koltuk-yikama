/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#08304a',
          blue: '#0c5c78',
          aqua: '#12a8b4',
          mint: '#e6fbfb',
          soft: '#f4f8fb',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(8, 48, 74, 0.12)',
        lift: '0 26px 60px rgba(8, 48, 74, 0.18)',
      },
    },
  },
  plugins: [],
}
