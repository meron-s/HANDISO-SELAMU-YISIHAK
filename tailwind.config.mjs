/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      canvas: 'var(--bg)',
      surface: {
        1: 'var(--surface-1)',
        2: 'var(--surface-2)',
        3: 'var(--surface-3)',
      },
      border: {
        subtle: 'var(--border-subtle)',
        strong: 'var(--border-strong)',
        control: 'var(--border-control)',
      },
      ink: {
        1: 'var(--text-1)',
        2: 'var(--text-2)',
        3: 'var(--text-3)',
      },
      brand: {
        DEFAULT: 'var(--brand)',
        hover: 'var(--brand-hover)',
        on: 'var(--on-brand)',
      },
      brass: {
        DEFAULT: 'var(--brass)',
        hover: 'var(--brass-hover)',
        on: 'var(--on-brass)',
        ink: 'var(--brass-ink)',
      },
      selected: 'var(--selected)',
      danger: 'var(--danger)',
      warning: 'var(--warning)',
      scrim: 'var(--scrim)',
    },
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        subtle: 'var(--shadow-1)',
        elevated: 'var(--shadow-2)',
      },
      maxWidth: {
        canvas: '1360px',
      },
      transitionTimingFunction: {
        editorial: 'var(--ease)',
      },
    },
  },
  plugins: [],
};
