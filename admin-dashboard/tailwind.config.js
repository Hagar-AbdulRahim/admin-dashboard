/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette - modern blue theme
        primary: '#1D4ED8', // main blue
        secondary: '#DBEAFE', // soft blue background accents
        dark: '#0F172A', // deep slate for text/headings
      },
    },
  },
  plugins: [],
};
