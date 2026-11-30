/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        panel: '#0D0D0F',
        primary: '#F4F4F1',
        muted: '#8E8E88',
        accent: '#C8FF3D',
        hairline: 'rgba(255, 255, 255, 0.08)',
        'hairline-strong': 'rgba(255, 255, 255, 0.22)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: [
          'clamp(3rem, 8vw, 7rem)',
          {
            lineHeight: '0.96',
            letterSpacing: '-0.02em',
            fontWeight: '600',
          },
        ],
        section: [
          'clamp(2rem, 4vw, 3.25rem)',
          {
            lineHeight: '1.08',
            letterSpacing: '-0.02em',
            fontWeight: '600',
          },
        ],
        body: [
          '1rem',
          {
            lineHeight: '1.65',
          },
        ],
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      boxShadow: {
        'accent-glow': '0 8px 28px -6px rgba(200, 255, 61, 0.35)',
        'panel-lift': '0 20px 50px -20px rgba(0, 0, 0, 0.85)',
      },
      transitionDuration: {
        150: '150ms',
        200: '200ms',
        250: '250ms',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}
