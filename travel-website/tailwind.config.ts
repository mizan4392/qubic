import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Travel brand colors - premium travel brand
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fdba74',
          300: '#fb923c',
          400: '#f97316',
          500: '#ea580c',
          600: '#c2410c',
          700: '#9a3412',
          800: '#7c2d12',
          900: '#7c2d12',
          950: '#431407',
        },
        surface: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': [
          'clamp(2.5rem, 6vw, 4rem)',
          { lineHeight: '1.15', letterSpacing: '-0.01em' },
        ],
        'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25' }],
        'heading-xl': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.3' }],
        'heading-lg': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.3' }],
        'heading-md': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.35' }],
        'heading-sm': ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        body: ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        caption: ['0.75rem', { lineHeight: '1.5' }],
      },
      // Used as: py-space-5xl, mb-space-6xl, gap-space-lg, etc.
      spacing: {
        'space-3xs': '0.125rem', // 2px
        'space-2xs': '0.25rem', // 4px
        'space-xs': '0.375rem', // 6px
        'space-sm': '0.5rem', // 8px
        'space-md': '0.75rem', // 12px
        'space-lg': '1rem', // 16px
        'space-xl': '1.5rem', // 24px
        'space-2xl': '2rem', // 32px
        'space-3xl': '3rem', // 48px
        'space-4xl': '4rem', // 64px
        'space-5xl': '6rem', // 96px
        'space-6xl': '8rem', // 128px
        'space-7xl': '10rem', // 160px
      },
      // Used as: rounded-radius-lg, etc. (prefixed so built-in rounded-* is untouched)
      borderRadius: {
        'radius-sm': '0.375rem', // 6px
        'radius-md': '0.5rem', // 8px
        'radius-lg': '0.75rem', // 12px
        'radius-xl': '1rem', // 16px
        'radius-2xl': '1.5rem', // 24px
        'radius-full': '9999px',
      },
      // Used as: shadow-brand, shadow-accent
      boxShadow: {
        brand: '0 20px 40px -10px rgb(37 99 235 / 0.25)',
        accent: '0 20px 40px -10px rgb(234 88 12 / 0.2)',
        glow: '0 0 60px -15px rgb(37 99 235 / 0.35)',
        'travel-sm': '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
        'travel-md': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
        'travel-lg': '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.06)',
        'travel-xl': '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.06)',
      },
      // Used as: duration-fast, duration-normal, duration-slow, duration-slower
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '350ms',
        slower: '500ms',
      },
      // Used as: ease-spring, ease-out-expo
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      // Used as: z-dropdown, z-modal, etc.
      zIndex: {
        dropdown: '100',
        sticky: '200',
        'modal-backdrop': '300',
        modal: '400',
        toast: '500',
        tooltip: '600',
      },
    },
  },
  plugins: [],
}

export default config
