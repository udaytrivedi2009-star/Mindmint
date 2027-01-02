/**
 * Mindmint Visual Design System Tokens
 *
 * Centralized design tokens mirroring `tailwind.config.js` and `src/index.css`.
 * Use these constants when programmatic access to theme colors or typography is required
 * (e.g., charts, canvas rendering, PDF/certificate generation, or inline SVG styling).
 */

export const MINDMINT_COLORS = {
  deepLibraryGreen: '#213C37',
  deepLibraryGreenDark: '#182C28',
  deepLibraryGreenLight: '#2B4E47',

  espressoBrown: '#3F2317',
  espressoBrownDark: '#2D1810',
  espressoBrownLight: '#523022',

  warmParchment: '#EFE5CA',
  warmParchmentDark: '#E4D6B2',
  warmParchmentLight: '#F6EEDC',

  surfaceContainer: '#FAF0D5',
  surfaceContainerWarm: '#FBF4E2',
  surfaceContainerMuted: '#F3E7C6',

  antiqueBrassGold: '#C69B4B',
  antiqueBrassGoldHover: '#B4893B',
  antiqueBrassGoldLight: '#D9B670',

  mutedBurgundy: '#7A2638',
  mutedBurgundyDark: '#611C2B',
  mutedBurgundyLight: '#963549',

  inkCharcoal: '#161817',
  inkCharcoalMuted: '#4A4D48',
  inkCharcoalSubtle: '#6E7068',

  parchmentBorder: '#DFD2B0',
  inputBorder: '#D8CCB0',
} as const;

export const MINDMINT_FONTS = {
  display: "'Playfair Display', Georgia, Cambria, 'Times New Roman', serif",
  sans: "'DM Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
} as const;

export const MINDMINT_SHADOWS = {
  card: '0 2px 10px -2px rgba(22, 24, 23, 0.06), 0 1px 3px 0 rgba(63, 35, 23, 0.05)',
  elevated: '0 10px 28px -6px rgba(22, 24, 23, 0.14), 0 4px 10px -4px rgba(63, 35, 23, 0.08)',
  darkPanel: '0 14px 32px -8px rgba(14, 26, 24, 0.38)',
  focusBrass: '0 0 0 3px rgba(198, 155, 75, 0.35)',
} as const;

export const MINDMINT_RADII = {
  sm: '0.375rem',
  md: '0.5rem',
  library: '0.625rem',
  folio: '0.875rem',
  full: '9999px',
} as const;

export const mindmintTheme = {
  colors: MINDMINT_COLORS,
  fonts: MINDMINT_FONTS,
  shadows: MINDMINT_SHADOWS,
  radii: MINDMINT_RADII,
} as const;

export type MindmintColorKey = keyof typeof MINDMINT_COLORS;
export type MindmintTheme = typeof mindmintTheme;

