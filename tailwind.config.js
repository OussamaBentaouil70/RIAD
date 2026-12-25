/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // The handira: blush wool, rose-madder bands, berry ink, silver sequins
        wool: '#F2C9CF',
        woollight: '#FAE6E9',
        card: '#FFF7F8',
        band: '#C96A80',
        madder: '#B04E68',
        berry: '#6A2139',
        plum: '#7A2E45',
        muted: '#8A3A54',
        sequin: '#E9E4E6',
      },
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
        sans: ['Figtree', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
