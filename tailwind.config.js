module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {50: '#faf8f3', 100: '#f5f0e6', 500: '#b89550', 600: '#a67c3a'},
        copper: {50: '#faf7f4', 500: '#c97d3d', 600: '#b86d30'}
      },
      boxShadow: {
        gold: '0 4px 20px rgba(184, 149, 80, 0.25)'
      },
      fontFamily: {sans: ['var(--font-sans)'], serif: ['var(--font-serif)'], mono: ['var(--font-mono)']}
    }
  }
}
