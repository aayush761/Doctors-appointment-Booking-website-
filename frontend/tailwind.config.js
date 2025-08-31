/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Adjust based on your project structure
  ],
  theme: {
    extend: {

      colors:{
        'primary': "#5f6fff"
    },
    gridTemplateColumns:{
      'auto': 'repeat(auto-fill, minmax(200px, 1fr))'
    }
    },
  },
  plugins: [],
};