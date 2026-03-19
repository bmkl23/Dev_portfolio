/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: '#050508',
        surface: '#0d0d14',
        card: '#111118',
        accent: '#00e5ff',
        accent2: '#7c3aed',
        accent3: '#39ff14',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        float: 'float 2s ease-in-out infinite',
      },
      keyframes: {
        blink: { '50%': { opacity: '0' } },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
