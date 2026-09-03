/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary:   '#0a0a0a',
          secondary: '#111111',
          tertiary:  '#1a1a1a',
          elevated:  '#222222',
        },
        text: {
          primary:   '#fafafa',
          secondary: '#a1a1aa',
          muted:     '#71717a',
        },
        accent: {
          DEFAULT:  '#3b82f6',
          subtle:   'rgba(59,130,246,0.12)',
        },
        border: {
          DEFAULT:  '#27272a',
          subtle:   'rgba(255,255,255,0.06)',
        },
        glass: {
          DEFAULT:  'rgba(255,255,255,0.04)',
          border:   'rgba(255,255,255,0.08)',
        },
        // Light mode — only used when [data-theme="light"]
        'l-bg': {
          primary:   '#fafafa',
          secondary: '#f4f4f5',
          tertiary:  '#e4e4e7',
          elevated:  '#d4d4d8',
        },
        'l-text': {
          primary:   '#09090b',
          secondary: '#3f3f46',
          muted:     '#71717a',
        },
        'l-accent': {
          DEFAULT:  '#2563eb',
          subtle:   'rgba(37,99,235,0.08)',
        },
        'l-border': {
          DEFAULT:  '#e4e4e7',
          subtle:   'rgba(0,0,0,0.06)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'heading': ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'subheading': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        content: '1120px',
        prose:   '720px',
      },
      borderRadius: {
        card:  '8px',
        pill:  '100px',
      },
    },
  },
  plugins: [],
};
