/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Core Mindmint Palette */
        'deep-library-green': {
          DEFAULT: '#213C37',
          dark: '#182C28',
          light: '#2B4E47',
        },
        'espresso-brown': {
          DEFAULT: '#3F2317',
          dark: '#2D1810',
          light: '#523022',
        },
        'warm-parchment': {
          DEFAULT: '#EFE5CA',
          dark: '#E4D6B2',
          light: '#F6EEDC',
        },
        'surface-container': {
          DEFAULT: '#FAF0D5',
          warm: '#FBF4E2',
          muted: '#F3E7C6',
        },
        'antique-brass-gold': {
          DEFAULT: '#C69B4B',
          hover: '#B4893B',
          light: '#D9B670',
        },
        'muted-burgundy': {
          DEFAULT: '#7A2638',
          dark: '#611C2B',
          light: '#963549',
        },
        'ink-charcoal': {
          DEFAULT: '#161817',
          muted: '#4A4D48',
          subtle: '#6E7068',
        },
        /* Supporting Warm Borders & Dividers */
        'parchment-border': '#DFD2B0',
        'brass-border': 'rgba(198, 155, 75, 0.4)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"Source Code Pro"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'library-card': '0 2px 10px -2px rgba(22, 24, 23, 0.06), 0 1px 3px 0 rgba(63, 35, 23, 0.05)',
        'library-elevated': '0 10px 28px -6px rgba(22, 24, 23, 0.14), 0 4px 10px -4px rgba(63, 35, 23, 0.08)',
        'library-dark': '0 14px 32px -8px rgba(14, 26, 24, 0.38)',
        'brass-ring': '0 0 0 3px rgba(198, 155, 75, 0.35)',
      },
      borderRadius: {
        library: '0.625rem',
        folio: '0.875rem',
      },
    },
  },
  plugins: [],
};

