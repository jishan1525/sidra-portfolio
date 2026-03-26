/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#1a1714',
          soft: '#4a4640',
          muted: '#8a837a',
        },
        cream: {
          DEFAULT: '#faf8f4',
          white: '#ffffff',
        },
        accent: {
          DEFAULT: '#c85a2e',
          light: '#f5e8e2',
          mid: '#e8a080',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease both',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
