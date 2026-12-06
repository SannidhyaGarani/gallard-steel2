/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: '#090B0E',
        titanium: '#11161C',
        steel: '#A8B0B8',
        precision: '#4A9DCE',
        silver: '#D7DDE2',
        offwhite: '#F1F2F3',
        muted: '#8C969F',
      },
      fontFamily: {
        display: ['Sora', 'Manrope', 'sans-serif'],
        sans: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        technical: '0.22em',
        editorial: '-0.03em',
      },
      backgroundImage: {
        'radial-titanium':
          'radial-gradient(ellipse at 50% 0%, rgba(74, 157, 206, 0.12) 0%, rgba(17, 22, 28, 0.4) 45%, rgba(9, 11, 14, 1) 80%)',
      },
    },
  },
  plugins: [],
};
