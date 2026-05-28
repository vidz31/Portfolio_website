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
        background: '#010208',
        foreground: '#f8fafc',
        primary: {
          DEFAULT: '#6366f1', // Indigo
          glow: '#6366f133',
        },
        accent: {
          DEFAULT: '#a855f7', // Violet
          emerald: '#10b981',
          blue: '#3b82f6',
          violet: '#8b5cf6',
          indigo: '#6366f1',
        },
        navy: {
          900: '#030514',
          950: '#01020a',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s infinite alternate',
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'float-medium': 'float-medium 7s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { boxShadow: '0 0 15px rgba(99, 102, 241, 0.1), 0 0 25px rgba(139, 92, 246, 0.05)' },
          '100%': { boxShadow: '0 0 35px rgba(99, 102, 241, 0.35), 0 0 55px rgba(139, 92, 246, 0.25)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        'float-medium': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(-1.5deg)' },
        }
      }
    },
  },
  plugins: [],
}
