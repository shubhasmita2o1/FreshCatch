/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'deep-ocean': '#073B5C',
        ocean: '#126A91',
        aqua: '#20A6A6',
        'fresh-green': '#4E9F70',
        'light-bg': '#F6F9FB',
        ink: '#1D2935',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px -8px rgba(7, 59, 92, 0.08)',
        'card-hover': '0 18px 40px -12px rgba(7, 59, 92, 0.16)',
        header: '0 4px 24px -4px rgba(7, 59, 92, 0.08)',
      },
    },
  },
  plugins: [],
};
