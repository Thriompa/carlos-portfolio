import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        onaccent: 'rgb(var(--c-on-accent) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        border: 'rgb(var(--c-border) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['clamp(0.78rem, 0.75rem + 0.13vw, 0.86rem)', { lineHeight: '1.5' }],
        sm: ['clamp(0.88rem, 0.84rem + 0.2vw, 0.98rem)', { lineHeight: '1.55' }],
        base: ['clamp(1.02rem, 0.97rem + 0.32vw, 1.2rem)', { lineHeight: '1.7' }],
        lg: ['clamp(1.16rem, 1.05rem + 0.45vw, 1.42rem)', { lineHeight: '1.6' }],
        xl: ['clamp(1.3rem, 1.14rem + 0.62vw, 1.65rem)', { lineHeight: '1.45' }],
        '2xl': ['clamp(1.55rem, 1.3rem + 0.95vw, 2.1rem)', { lineHeight: '1.25' }],
        '3xl': ['clamp(1.9rem, 1.5rem + 1.55vw, 2.8rem)', { lineHeight: '1.12' }],
        '4xl': ['clamp(2.3rem, 1.7rem + 2.4vw, 3.5rem)', { lineHeight: '1.04' }],
        '5xl': ['clamp(2.8rem, 1.95rem + 3.5vw, 4.8rem)', { lineHeight: '1.0' }],
        '6xl': ['clamp(3.3rem, 2.1rem + 5vw, 6rem)', { lineHeight: '0.98' }],
        '7xl': ['clamp(3.8rem, 2.2rem + 6.6vw, 7.2rem)', { lineHeight: '0.95' }],
      },
      letterSpacing: {
        tightish: '-0.02em',
        tightest: '-0.035em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
}
export default config
