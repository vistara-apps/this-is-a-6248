/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220, 20%, 10%)',
        surface: 'hsl(220, 20%, 15%)',
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(30, 80%, 50%)',
        muted: 'hsl(220, 20%, 40%)',
        'muted-foreground': 'hsl(220, 20%, 60%)',
        foreground: 'hsl(220, 20%, 90%)',
        border: 'hsl(220, 20%, 20%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 10px hsla(220, 20%, 10%, 0.2)',
      },
    },
  },
  plugins: [],
}