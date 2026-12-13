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
          DEFAULT: '#FAF8F3',
          50: '#FDFCF9',
          100: '#FAF8F3',
          200: '#F3EFE7',
          300: '#EAE4D8',
        },
        beige: '#EAE4D8',
        gold: {
          50: '#FAF6EE',
          100: '#F4EEDB',
          200: '#E8DAB7',
          300: '#DAC28E',
          400: '#C5A059',
          500: '#A98240', // Champagne Gold specified
          600: '#947033',
          700: '#7E5F28',
          800: '#644A1D',
          900: '#4A3513',
        },
        burgundy: {
          DEFAULT: '#4B172B',
          50: '#FAF0F3',
          100: '#F4DEE5',
          200: '#E6BAC9',
          300: '#D28CA3',
          400: '#B85979',
          500: '#963456',
          600: '#7A2242',
          700: '#631B35',
          800: '#4B172B',
          900: '#340E1D',
          950: '#240813',
        },
        charcoal: {
          DEFAULT: '#000000', // Pure black for maximum readability
          50: '#F5F4F2',
          100: '#E5E3DF',
          200: '#C7C4BE',
          300: '#9E9A92',
          400: '#555555', // Placeholder / secondary subtle
          500: '#000000',
          600: '#000000',
          700: '#000000',
          800: '#000000',
          900: '#000000',
        },
        // Direct named text helpers for convenience
        heading: '#000000',
        body: '#000000',
        secondary: '#000000',
        muted: '#555555',
        borderCream: '#EAE4D8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 8px 30px -6px rgba(41, 39, 32, 0.08), 0 2px 8px -2px rgba(41, 39, 32, 0.04)',
        'luxury-hover': '0 16px 40px -10px rgba(169, 130, 64, 0.20), 0 6px 16px -4px rgba(41, 39, 32, 0.08)',
        'glow-gold': '0 0 20px rgba(169, 130, 64, 0.35)',
      }
    },
  },
  plugins: [],
}
