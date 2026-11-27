/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: 'var(--primary, #0B4F8A)',
          navyHover: 'var(--primary-hover, #083B66)',
          accent: 'var(--primary, #1B9AAA)',
          softTint: 'var(--primary-soft, #E8F1FB)',
          sidebarInactive: '#5D6B82',
          bannerChipBg: 'var(--primary-soft, #E8F1FB)',
          bannerChipText: 'var(--primary, #0B4F8A)',
          bannerLabel: 'var(--text-muted, #5D6B82)',
          soft: 'var(--bg-page, #F4F6FA)',
          border: 'var(--border-color, #E3E8F0)',
          text: 'var(--text-main, #0E1B2E)',
          muted: 'var(--text-muted, #5D6B82)',
          focus: 'var(--primary, #0B4F8A)',
          error: '#C0392B',
          success: '#0F7A4D',
          warning: '#9A5B00',
          badgeRed: '#C0392B',
          // Dark mode tokens
          darkBg: 'var(--bg-page, #0A1220)',
          darkSoft: 'var(--bg-surface, #111C2E)',
          darkBorder: '#22314A',
          darkText: 'var(--text-main, #E8EEF8)',
          darkButton: 'var(--primary, #4DA3FF)',
        },
      },
      fontFamily: {
        poppins: ['var(--app-font)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--app-font)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      screens: {
        split: '860px',
        xs: '420px',
      },
    },
  },
  plugins: [],
};
