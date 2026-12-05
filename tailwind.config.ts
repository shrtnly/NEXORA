import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/app/**/*.{ts,tsx}', './src/components/**/*.{ts,tsx}', './src/data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071B2B',
        secondary: '#415969',
        canvas: '#EEEEEE',
        surface: '#FFFFFF',
        border: '#D9E1E5',
        accent: {
          DEFAULT: '#167D8D',
          dark: '#0F6270',
          soft: '#B9E4E8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
