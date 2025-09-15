/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(215 35% 10%)',
        text: 'hsl(210 30% 90%)',
        accent: 'hsl(170 70% 45%)',
        border: 'hsl(215 35% 30%)',
        primary: 'hsl(210 80% 50%)',
        surface: 'hsl(215 35% 15%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 10px 30px hsla(0, 0%, 0%, 0.2)',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px hsl(170 70% 45%), 0 0 10px hsl(170 70% 45%), 0 0 15px hsl(170 70% 45%)' },
          '100%': { boxShadow: '0 0 10px hsl(170 70% 45%), 0 0 20px hsl(170 70% 45%), 0 0 30px hsl(170 70% 45%)' }
        }
      }
    },
  },
  plugins: [],
}