/**
 * Duplicate config in CommonJS for the Tailwind CLI to consume
 */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './pages/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#65c3c7',
          secondary: '#2d1155',
          accent: '#ed9dbb',
        },
      },
    },
  },
  plugins: [],
}
