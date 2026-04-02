/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastelBlue: '#E0EFFF',
        pastelPink: '#FFE5EC',
        pastelGreen: '#E0FFEB',
        pastelYellow: '#FFF5CC',
        darkText: '#1A202C',
        lightGray: '#F7FAFC'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='25' height='25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 0H0v25' fill='none' stroke='%23cbd5e1' stroke-width='0.8'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
