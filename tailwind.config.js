/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E31E24',
        secondary: '#F5F5F0',
        accent: '#E31E24',
        dark: '#0A0A0A',
        'dark-lighter': '#141414',
        light: '#F5F5F0'
      }
    }
  },
  plugins: [],
}
