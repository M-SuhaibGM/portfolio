/** @type {import('tailwindcss').Config} */
const allColors = require("tailwindcss/colors");

// tailwindcss/colors exports deprecated aliases as getters that log a warning when read.
// Copy only the live palettes (Object.keys does not trigger the getters).
const DEPRECATED = ["lightBlue", "warmGray", "trueGray", "coolGray", "blueGray"];
const colors = Object.fromEntries(
  Object.keys(allColors)
    .filter((key) => !DEPRECATED.includes(key))
    .map((key) => [key, allColors[key]])
);

module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      ...colors,
      primary: colors.violet,
      secondary: colors.fuchsia,
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // CSS-variable driven tokens — change :root vars in globals.css to retheme the whole site
        'theme-bg':       'rgb(var(--theme-bg) / <alpha-value>)',
        'theme-surface':  'rgb(var(--theme-surface) / <alpha-value>)',
        'theme-muted-bg': 'rgb(var(--theme-muted-bg) / <alpha-value>)',
        'theme-text':     'rgb(var(--theme-text) / <alpha-value>)',
        'theme-subtext':  'rgb(var(--theme-subtext) / <alpha-value>)',
        'theme-muted':    'rgb(var(--theme-muted) / <alpha-value>)',
        'theme-accent':   'rgb(var(--theme-accent) / <alpha-value>)',
        'theme-border':   'rgb(var(--theme-border) / <alpha-value>)',
        'theme-border-h': 'rgb(var(--theme-border-h) / <alpha-value>)',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-warm": "linear-gradient(135deg, rgb(var(--theme-bg)) 0%, rgb(var(--theme-muted-bg)) 100%)",
        "gradient-charcoal": "linear-gradient(135deg, rgb(var(--theme-accent)) 0%, rgb(var(--theme-surface)) 100%)",
      },
      animation: {
        'spin-slow': 'spin-slow 20s linear infinite',
        'spin-slower': 'spin-slower 30s linear infinite',
        'spin-slow-reverse': 'spin-slow-reverse 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'warm-pulse': 'warm-pulse 4s ease-in-out infinite',
        'line-grow': 'line-grow 1s ease-out forwards',
      },
      keyframes: {
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'spin-slower': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'spin-slow-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'warm-pulse': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.7' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)', opacity: '0' },
          '100%': { transform: 'scaleX(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
