/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'homefix-primary': '#1E293B', // Deep Navy
        'homefix-accent': '#3B82F6',  // Bright Blue
        'homefix-bg': '#F8FAFC',      // Soft Grey-Blue
        'homefix-secondary': '#F1F5F9', // Light Base
        'homefix-text': '#0F172A',    // Dark Navy Text
        'homefix-success': '#10B981',
        'homefix-alert': '#EF4444',
        'homefix-bright': '#FFFFFF',  // For "Brightness"
        // Compatibility
        primary: '#1E293B',
        secondary: '#F1F5F9',
        dark: '#0F172A',
      },
      boxShadow: {
        'premium': '0 20px 50px -12px rgba(30, 41, 59, 0.1)',
        'shining': '0 10px 15px -3px rgba(59, 130, 246, 0.2), 0 4px 6px -2px rgba(59, 130, 246, 0.1)',
      },
      borderRadius: {
        'homepro': '1.5rem',
      }
    },
  },
  plugins: [],
}
