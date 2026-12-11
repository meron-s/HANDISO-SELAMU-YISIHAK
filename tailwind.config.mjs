/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        navy: {
          800: 'var(--navy-800)',
          900: 'var(--navy-900)',
        },
        royal: {
          700: 'var(--royal-700)',
        },
        teal: {
          700: 'var(--teal-700)',
        },
        blue: {
          400: 'var(--blue-400)',
          600: 'var(--blue-600)',
        },
        sky: {
          50: 'var(--sky-50)',
          100: 'var(--sky-100)',
          200: 'var(--sky-200)',
        },
        gold: {
          100: 'var(--gold-100)',
          400: 'var(--gold-400)',
          500: 'var(--gold-500)',
          600: 'var(--gold-600)',
        },
        ink: {
          500: 'var(--ink-500)',
          700: 'var(--ink-700)',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
      borderRadius: {
        card: '16px',
        'card-lg': '18px',
        gallery: '12px',
        frame: '24px',
        pill: '999px',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
        gold: 'var(--shadow-gold)',
        tile: 'var(--shadow-tile)',
      },
      maxWidth: {
        canvas: '1440px',
        content: '1316px',
      },
    },
  },
  plugins: [],
};
