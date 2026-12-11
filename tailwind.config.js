/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      // Single restrained accent (indigo) on warm-neutral surfaces.
      // Light/dark surfaces are driven by CSS variables in index.css.
      colors: {
        accent: {
          primary: '#6366f1',
          hover: '#4f46e5',
        },
        primary: { text: '#0f172a' },
        secondary: { text: '#475569' },
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Instrument Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      // No glow shadows, no gradient/orbit/float animations anywhere.
      boxShadow: {
        none: 'none',
      },
    },
  },
  plugins: [],
};
