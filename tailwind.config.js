/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        paper:    '#FFF4DA',  /* warm cream notebook paper */
        ink:      '#0A0A0A',  /* true black for borders + text */
        orange:   '#FF6B1A',  /* primary stamp */
        yellow:   '#FFD93D',  /* tape / highlight */
        blue:     '#3D5AFE',  /* sticker accent */
        pink:     '#FF5CA7',  /* sticker accent */
        mint:     '#4DD6A6',  /* sticker accent */
        muted:    '#6B6757',  /* secondary copy */
        rule:     '#0A0A0A',  /* borders */
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans:    ['"Bricolage Grotesque"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        widish:   '0.04em',
      },
      fontSize: {
        'mega':   ['clamp(3.5rem, 9vw, 9rem)',  { lineHeight: '0.85' }],
        'chunky': ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1' }],
      },
      boxShadow: {
        'brutal':      '6px 6px 0 0 #0A0A0A',
        'brutal-lg':   '10px 10px 0 0 #0A0A0A',
        'brutal-sm':   '3px 3px 0 0 #0A0A0A',
        'brutal-press':'2px 2px 0 0 #0A0A0A',
      },
    },
  },
  plugins: [],
};
