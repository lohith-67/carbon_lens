/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0D1F1A',
        surface: '#132D24',
        primary: '#3BDD8C',
        mint: '#A8F0C6',
        warning: '#F5A623',
        danger: '#E05C5C',
        text: '#F0FFF8',
        muted: '#7AA68E',
        border: '#1F4035'
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(59, 221, 140, 0.25)'
      }
    }
  },
  plugins: []
};
