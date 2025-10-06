
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#2ee6a6",
        cyan: "#35e0ff",
        glow: "#94f9c1",
      },
      boxShadow: {
        neon: "0 0 40px rgba(46,230,166,.15)",
      },
      borderRadius: {
        '2xl': '1rem',
      }
    },
  },
  plugins: [],
}
export default config
