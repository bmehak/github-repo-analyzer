
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages*.{js,ts,jsx,tsx,mdx}',
    './src/components*.{js,ts,jsx,tsx,mdx}',
    './src/app*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: 'rgb(var(--color-brand-bg) / <alpha-value>)',
          surface: 'rgb(var(--color-brand-surface) / <alpha-value>)',
          border: 'rgb(var(--color-brand-border) / <alpha-value>)',
          text: 'rgb(var(--color-brand-text) / <alpha-value>)',
          muted: 'rgb(var(--color-brand-muted) / <alpha-value>)',
          accent: 'rgb(var(--color-brand-accent) / <alpha-value>)',
          green: 'rgb(var(--color-brand-green) / <alpha-value>)',
          purple: 'rgb(var(--color-brand-purple) / <alpha-value>)',
          orange: 'rgb(var(--color-brand-orange) / <alpha-value>)',
        },
      },
      fontFamily: {

        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Noto Sans',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {

        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.4s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;