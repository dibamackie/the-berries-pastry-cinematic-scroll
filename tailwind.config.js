/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f5eadb',
        blush: '#d7aaa0',
        berry: '#7d2035',
        cocoa: '#38221b',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
