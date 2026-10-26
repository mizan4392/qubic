// import type { Config } from 'tailwindcss'

// const config: Config = {
//   content: [
//     './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/components/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/app/**/*.{js,ts,jsx,tsx,mdx}',
//   ],
//   theme: {
//     extend: {
//       colors: {
//         // Travel brand colors - premium travel brand
//         brand: {
//           50: '#f0f9ff',
//           100: '#e0f2fe',
//           200: '#bae6fd',
//           300: '#7dd3fc',
//           400: '#38bdf8',
//           500: '#0ea5e9',
//           600: '#0284c7',
//           700: '#0369a1',
//           800: '#075985',
//           900: '#0c4a6e',
//           950: '#082f49',
//         },
//         accent: {
//           50: '#fdf4ed',
//           100: '#fae8d5',
//           200: '#f5d0ab',
//           300: '#eeb577',
//           400: '#e79041',
//           500: '#e07019',
//           600: '#dc5c0e',
//           700: '#c1420c',
//           800: '#9b3510',
//           900: '#7c2e11',
//           950: '#421506',
//         },
//         surface: {
//           50: '#fafafa',
//           100: '#f5f5f5',
//           200: '#e5e5e5',
//           300: '#d4d4d4',
//           400: '#a3a3a3',
//           500: '#737373',
//           600: '#525252',
//           700: '#404040',
//           800: '#262626',
//           900: '#171717',
//           950: '#0a0a0a',
//         },
//       },
//       fontFamily: {
//         sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
//         display: ['var(--font-display)', 'system-ui', 'sans-serif'],
//       },
//       fontSize: {
//         'display-xl': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
//         'display-lg': [
//           'clamp(2.5rem, 6vw, 4rem)',
//           { lineHeight: '1.15', letterSpacing: '-0.01em' },
//         ],
//         'display-md': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
//         'display-sm': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.25' }],
//         'heading-xl': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.3' }],
//         'heading-lg': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.3' }],
//         'heading-md': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.35' }],
//         'heading-sm': ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.4' }],
//         'body-lg': ['1.125rem', { lineHeight: '1.7' }],
//         body: ['1rem', { lineHeight: '1.7' }],
//         'body-sm': ['0.875rem', { lineHeight: '1.6' }],
//         caption: ['0.75rem', { lineHeight: '1.5' }],
//       },
//       spacing: {
//         'space-3xs': '0.125rem', // 2px
//         'space-2xs': '0.25rem', // 4px
//         'space-xs': '0.375rem', // 6px
//         'space-sm': '0.5rem', // 8px
//         'space-md': '0.75rem', // 12px
//         'space-lg': '1rem', // 16px
//         'space-xl': '1.5rem', // 24px
//         'space-2xl': '2rem', // 32px
//         'space-3xl': '3rem', // 48px
//         'space-4xl': '4rem', // 64px
//         'space-5xl': '6rem', // 96px
//         'space-6xl': '8rem', // 128px
//       },
//       borderRadius: {
//         'radius-sm': '0.375rem', // 6px
//         'radius-md': '0.5rem', // 8px
//         'radius-lg': '0.75rem', // 12px
//         'radius-xl': '1rem', // 16px
//         'radius-2xl': '1.5rem', // 24px
//         'radius-full': '9999px',
//       },
//       boxShadow: {
//         'shadow-sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
//         'shadow-md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
//         'shadow-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
//         'shadow-xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
//         'shadow-inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
//         'shadow-brand': '0 10px 40px -10px rgb(14 165 233 / 0.4)',
//         'shadow-accent': '0 10px 40px -10px rgb(224 112 25 / 0.4)',
//       },
//       transitionDuration: {
//         'duration-fast': '150ms',
//         'duration-normal': '250ms',
//         'duration-slow': '350ms',
//         'duration-slower': '500ms',
//       },
//       transitionTimingFunction: {
//         'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
//         'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
//       },
//       zIndex: {
//         'z-dropdown': '100',
//         'z-sticky': '200',
//         'z-modal-backdrop': '300',
//         'z-modal': '400',
//         'z-toast': '500',
//         'z-tooltip': '600',
//       },
//     },
//   },
//   plugins: [],
// }
// export default config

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
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        accent: {
          50: '#fdf4ed',
          100: '#fae8d5',
          200: '#f5d0ab',
          300: '#eeb577',
          400: '#e79041',
          500: '#e07019',
          600: '#dc5c0e',
          700: '#c1420c',
          800: '#9b3510',
          900: '#7c2e11',
          950: '#421506',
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
        brand: '0 10px 40px -10px rgb(14 165 233 / 0.4)',
        accent: '0 10px 40px -10px rgb(224 112 25 / 0.4)',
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
