import type { Config } from 'tailwindcss'

const config: Config = {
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

export default config
