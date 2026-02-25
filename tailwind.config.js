/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'homefix-primary': '#1E3A8A',
        'homefix-primary-dark': '#0B1E4A',
        'homefix-accent': '#3B82F6',
        'homefix-bg': '#F8F9FA',
        'homefix-secondary': '#FAF9F6',
        'homefix-text': '#111827',
        'homefix-success': '#10B981',
        'homefix-alert': '#EF4444',
        'homefix-warning': '#F59E0B',
        'homefix-border': '#E5E7EB',
        'homefix-light': '#F0F7FF',
      },
      boxShadow: {
        'premium': '0 20px 50px -12px rgba(30, 58, 138, 0.15)',
        'input-focus': '0 0 0 4px rgba(59, 130, 246, 0.1)',
      },
      borderRadius: {
        'homepro': '1.5rem',
      }
    },
  },
  plugins: [],
}
