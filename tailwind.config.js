/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F8F4EC',
          50: '#FDFBF7',
          100: '#F8F4EC',
          200: '#F1E9DB',
          300: '#E9DFD0',
        },
        gold: {
          50: '#FAF6EE',
          100: '#F4EEDB',
          200: '#E8DAB7',
          300: '#DAC28E',
          400: '#CEB06F',
          500: '#C6A15B', // Champagne Gold
          600: '#B89248',
          700: '#9B7835',
          800: '#7B5E28',
          900: '#5A431A',
        },
        burgundy: {
          DEFAULT: '#4B172B', // Deep Burgundy
          50: '#FAF0F3',
          100: '#F4DEE5',
          200: '#E6BAC9',
          300: '#D28CA3',
          400: '#B85979',
          500: '#963456',
          600: '#7A2242',
          700: '#631B35',
          800: '#4B172B', // Main Deep Burgundy
          900: '#340E1D',
          950: '#220812',
        },
        charcoal: {
          DEFAULT: '#252222', // Charcoal
          50: '#756D6D',
          100: '#5E5757',
          200: '#484343',
          300: '#353131',
          400: '#252222',
          800: '#1C1919',
          900: '#121010',
        },
        beige: {
          DEFAULT: '#E9DFD0',
          100: '#FAF7F2',
          200: '#F4ECE1',
          300: '#E9DFD0',
          400: '#D8C7B0',
        },
        dark: {
          DEFAULT: '#252222',
          50: '#756D6D',
          100: '#5E5757',
          200: '#484343',
          300: '#353131',
          400: '#252222',
          800: '#1C1919',
          900: '#121010',
        },
        muted: '#6E6664',
        borderCream: '#E9DFD0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 12px 36px -8px rgba(75, 23, 43, 0.12), 0 4px 12px -2px rgba(37, 34, 34, 0.05)',
        'luxury-hover': '0 24px 50px -12px rgba(75, 23, 43, 0.22), 0 8px 20px -4px rgba(198, 161, 91, 0.25)',
        'glow-gold': '0 0 25px rgba(198, 161, 91, 0.35)',
        'glow-burgundy': '0 0 30px rgba(75, 23, 43, 0.45)',
      }
    },
  },
  plugins: [],
}
