/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aws: {
          orange: '#FF9900',
          dark: '#232F3E',
          darker: '#1a2332',
          darkest: '#0f1923',
          light: '#f2f3f3',
          gray: '#879596',
          blue: '#2074d5',
        }
      }
    },
  },
  plugins: [],
}
