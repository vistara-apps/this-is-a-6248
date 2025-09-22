/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 10%)',
        surface: 'hsl(220, 20%, 15%)',
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(30, 80%, 50%)',
        muted: 'hsl(220, 20%, 40%)',
        'text-primary': 'hsl(220, 20%, 90%)',
        'text-muted': 'hsl(220, 20%, 70%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 10px hsla(220, 20%, 10%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}