/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ffb703',
          dark: '#fb8500',
        },
        secondary: '#023047',
        dark: '#121212',
        light: '#f0f2f5', // Updated to match .bg-light
        gray: '#8d99ae',
        textGray: '#b0c4de', // Added for contact text
        footer: '#0b1d26', // Added for footer
      },
      fontFamily: {
        heading: ['Barlow', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
