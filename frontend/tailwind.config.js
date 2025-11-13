/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'apollo-blue': '#1e40af',
        'apollo-light': '#3b82f6',
      }
    },
  },
  plugins: [],
}
