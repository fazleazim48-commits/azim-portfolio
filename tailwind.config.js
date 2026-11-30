/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        panel: '#08080A',
        surface: '#0E0E11',
        primary: '#F5F5F7',
        muted: '#8E8E93',
        accent: '#C8FF3D',
        hairline: 'rgba(255, 255, 255, 0.08)',
        'hairline-strong': 'rgba(255, 255, 255, 0.2)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        hero: [
          'clamp(2.1rem, 3.7vw, 3.45rem)',
          {
            lineHeight: '1.08',
            letterSpacing: '-0.025em',
            fontWeight: '600',
          },
        ],
        section: [
          'clamp(1.75rem, 3vw, 2.5rem)',
          {
            lineHeight: '1.12',
            letterSpacing: '-0.02em',
            fontWeight: '600',
          },
        ],
        body: [
          '0.975rem',
          {
            lineHeight: '1.65',
          },
        ],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        'accent-glow': '0 8px 24px -6px rgba(200, 255, 61, 0.32)',
        'panel-lift': '0 18px 44px -18px rgba(0, 0, 0, 0.9)',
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
        marquee: 'marquee 34s linear infinite',
      },
    },
  },
  plugins: [],
}
