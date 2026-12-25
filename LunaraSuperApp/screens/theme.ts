/**
 * Lunara monochrome visual language: Deep Sea Blue, silver and white.
 * Legacy token names (teal/gold/etc.) are kept so existing screens stay
 * aligned, but their values have been remapped to the new palette.
 */
export const COLORS = {
  navy: '#0A2342',
  navyDeep: '#0A2342',
  navySoft: '#333333',
  white: '#FFFFFF',
  silver: '#E8EAF0',
  silverMid: '#C0C0C0',
  body: '#333333',
  teal: '#C0C0C0',
  tealDark: '#333333',
  tealSoft: '#E8EAF0',
  ink: '#0A2342',
  muted: '#333333',
  border: '#C0C0C0',
  surface: '#E8EAF0',
  amber: '#0A2342',
  amberSoft: '#E8EAF0',
  red: '#0A2342',
  redSoft: '#E8EAF0',
  green: '#0A2342',
  greenSoft: '#E8EAF0',
  onNavy: '#FFFFFF',
  onNavyMuted: '#E8EAF0',
  hairlineOnNavy: 'rgba(232, 234, 240, 0.25)',
} as const;

export const CARD_SHADOW = {
  shadowColor: '#000000',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
} as const;

/** Deep Sea Blue, silver and white brand palette. */
export const BRAND = {
  navy: '#0A2342',
  page: '#FFFFFF',
  backdrop: '#E8EAF0',
  white: '#FFFFFF',
  silver: '#E8EAF0',
  silverMid: '#C0C0C0',
  body: '#333333',
  // Legacy names: remapped to the new brand palette.
  gold: '#0A2342',
  goldSoft: '#E8EAF0',
  ink: '#0A2342',
  muted: '#333333',
  onNavyMuted: '#E8EAF0',
  orange: '#0A2342',
  red: '#E8EAF0',
  border: '#C0C0C0',
} as const;

export const LIGHT_CARD_SHADOW = {
  shadowColor: '#000000',
  shadowOpacity: 0.05,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
} as const;
