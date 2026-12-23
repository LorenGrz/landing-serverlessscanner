import type { Config } from 'tailwindcss';

// The app's own light palette and type (ServerlessScanner frontend/tailwind.config.ts and index.html):
// pale grey ground, black ink and buttons, brown-orange accent, Inter. Kept in sync by hand, since
// this is a separate Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f7f9fb',
        'surface-low': '#f2f4f6',
        'surface-lowest': '#ffffff',
        primary: '#000000',
        'on-primary': '#ffffff',
        secondary: '#8a5100',
        'on-surface': '#191c1e',
        'on-surface-variant': '#45464d',
        'outline-variant': '#c6c6cd',
      },
      fontFamily: {
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '0.25rem',
        xl: '0.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
