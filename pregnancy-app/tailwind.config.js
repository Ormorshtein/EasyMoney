/** @type {import('tailwindcss').Config} */
const themeVar = (name) => `rgb(var(--${name}) / <alpha-value>)`
const systemFont = ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Segoe UI"', 'Roboto', 'system-ui', 'sans-serif']

// Visual language follows Apple's Human Interface Guidelines: system font, Dynamic Type sizes,
// grouped backgrounds, hairline separators and continuous-corner-like radii.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: systemFont,
        display: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', ...systemFont.slice(2)],
        rounded: ['ui-rounded', '"SF Pro Rounded"', ...systemFont],
        hebrew: systemFont,
      },
      // iOS text styles: footnote 13, subheadline 15, body 17, title3 20, title2 22, title1 28, large title 34.
      fontSize: {
        xs: ['13px', '18px'],
        sm: ['15px', '20px'],
        base: ['17px', '22px'],
        lg: ['20px', '25px'],
        xl: ['22px', '28px'],
        '2xl': ['28px', '34px'],
        '3xl': ['34px', '41px'],
      },
      colors: {
        accent: {
          DEFAULT: themeVar('accent'),
          deep: themeVar('accent-deep'),
          soft: themeVar('accent-soft'),
        },
        ink: {
          DEFAULT: '#000000',      // label
          soft: '#3c3c4399',       // secondaryLabel
          faint: '#8e8e93',        // systemGray
        },
        cream: '#f2f2f7',          // systemGroupedBackground / systemGray6
        line: '#d1d1d6',           // systemGray4 (separators, tracks)
        fill: '#7676801f',         // tertiarySystemFill
      },
      borderRadius: {
        '2xl': '12px',
        '3xl': '14px',
      },
      boxShadow: {
        soft: 'none',
        lift: '0 8px 28px rgba(0,0,0,.12), 0 1px 3px rgba(0,0,0,.06)',
        glow: 'none',
        thumb: '0 3px 8px rgba(0,0,0,.12), 0 3px 1px rgba(0,0,0,.04)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: 0, transform: 'translateY(6px)' },
          // `none` (not translateY(0)) so the finished animation doesn't trap position:fixed children.
          to: { opacity: 1, transform: 'none' },
        },
        'sheet-up': { from: { transform: 'translateY(100%)' }, to: { transform: 'none' } },
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
      },
      animation: {
        'fade-up': 'fade-up .3s cubic-bezier(.2,.7,.3,1) both',
        'sheet-up': 'sheet-up .32s cubic-bezier(.2,.8,.2,1) both',
        'fade-in': 'fade-in .2s ease-out both',
      },
    },
  },
  plugins: [],
}
