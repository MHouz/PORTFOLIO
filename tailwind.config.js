/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00d4ff',
        secondary: '#7c3aed',
        accent: '#c0c0c0',
        dark: '#0a0a0f',
        light: '#f8fafc'
      }
    }
  },
  plugins: [],
}
