/** @type {import('tailwindcss').Config} */
const themeVar = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        hebrew: ['Rubik', 'Arial', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: themeVar('accent'),
          deep: themeVar('accent-deep'),
          soft: themeVar('accent-soft'),
          pair: themeVar('accent-pair'),
        },
        ink: {
          DEFAULT: '#2b2320',
          soft: '#6b5f5a',
          faint: '#a69b95',
        },
        cream: '#fbf6f1',
        line: '#efe6df',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(43,35,32,.04), 0 10px 30px -14px rgba(43,35,32,.16)',
        lift: '0 2px 4px rgba(43,35,32,.05), 0 18px 40px -16px rgba(43,35,32,.22)',
        glow: '0 22px 44px -20px rgb(var(--accent) / .65)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-6px) rotate(3deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .45s cubic-bezier(.2,.7,.3,1) both',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
