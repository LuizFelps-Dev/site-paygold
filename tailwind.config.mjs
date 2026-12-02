/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050508',
          900: '#0a0a10',
          800: '#111119',
          700: '#1a1a25',
        },
        gold: {
          300: '#f4dd93',
          400: '#e9c766',
          500: '#d4a93f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(212, 169, 63, 0.45)',
        card: '0 24px 60px -30px rgba(0, 0, 0, 0.9)',
      },
    },
  },
  plugins: [],
};
