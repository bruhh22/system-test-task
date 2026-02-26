/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // High-contrast primary colors for NFR-2 sunlight visibility
        primary: {
          DEFAULT: '#2563eb', // Blue 600
          dark: '#1e40af',    // Blue 800
        },
        slate: {
          900: '#0f172a', // Near black for maximum text contrast
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}

