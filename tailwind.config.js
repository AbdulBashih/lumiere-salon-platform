/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0f0c08',
        espresso: '#211811',
        champagne: '#f6eadb',
        pearl: '#fffaf3',
        gold: '#c9a15d',
        rose: '#b98576',
        clay: '#8a6a5a'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        luxury: '0 28px 80px rgba(15, 12, 8, 0.2)',
        glow: '0 0 60px rgba(201, 161, 93, 0.22)'
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f8e5bd 0%, #c9a15d 45%, #8f6330 100%)',
        'dark-radial': 'radial-gradient(circle at top left, rgba(201,161,93,0.18), transparent 32%), linear-gradient(135deg, #0f0c08, #211811)'
      }
    }
  },
  plugins: []
};
