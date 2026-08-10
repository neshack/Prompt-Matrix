/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        xbox: {
          green: '#107C10',
          bright: '#00D757',
          emerald: '#10B981',
          hover: '#0E9F6E',
          dark: '#084808'
        },
        atom: {
          bg: '#282c34',        // Official Atom One Dark Main Background
          panel: '#21252b',     // Official Atom One Dark Panel / Sidebar
          card: '#1e2227',      // Official Atom One Dark Card Background
          border: '#353b45',    // Official Atom One Dark Border
          darkBorder: '#181a1f',
          text: '#abb2bf',      // Official Atom One Dark Text
          muted: '#5c6370',     // Official Atom Comment Text
          red: '#e06c75',
          green: '#98c379',
          yellow: '#e5c07b',
          blue: '#61afef',
          purple: '#c678dd',
          cyan: '#56b6c2'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    },
  },
  plugins: [],
}
