// "Ember" design tokens: orange-to-red gradient brand on a clean white surface. Light theme only.
export const color = {
  bg: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceAlt: '#FAF7F5',
  line: '#F0E4DD',
  lineStrong: '#E2D2C8',
  ink: '#2A1410',
  soft: '#5E463E',
  faint: '#8F766C',
  placeholder: '#BBA79E',
  primary: '#EA5A1E',
  primaryDark: '#B8340F',
  primaryTint: '#FFEFE6',
  primaryTint2: '#FFD6C0',
  onPrimary: '#FFFFFF',
  hero: '#FF8A1F',
  heroEnd: '#E11D48',
  accent: '#FFD166',
  success: '#12905F', successTint: '#E0F4EA',
  warning: '#B45309', warningTint: '#FFF1D2',
  danger: '#BE123C', dangerTint: '#FDE7EC',
  info: '#2563EB', infoTint: '#E5EDFD',
  violet: '#6D56D6', violetTint: '#ECE8FB',
  scrim: 'rgba(42,20,16,0.5)',
} as const;

/** Brand gradient (orange -> red) used by primary buttons, the centre tab and hero cards. */
export const grad = ['#FF8A1F', '#F03E3E'] as const;

export const shadow = {
  sm: { shadowColor: '#7A2A0C', shadowOpacity: 0.045, shadowRadius: 6, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  md: { shadowColor: '#7A2A0C', shadowOpacity: 0.1, shadowRadius: 16, shadowOffset: { width: 0, height: 5 }, elevation: 6 },
} as const;
export const TONES = ['primary', 'info', 'warning', 'violet', 'success', 'danger'] as const;
export type Tone = (typeof TONES)[number];
/** Stable colour for a category / product so the grid is easy to scan. */
export const toneOf = (key: string | null | undefined): Tone => {
  let h = 0; for (const c of key ?? '') h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
};

export const radius = { xs: 8, sm: 12, md: 16, lg: 24, xl: 32, pill: 999 } as const;
export const space = (n: number) => n * 4;

export const font = {
  regular: 'Inter_400Regular', medium: 'Inter_500Medium', semibold: 'Inter_600SemiBold', bold: 'Inter_700Bold', extrabold: 'Inter_800ExtraBold',
} as const;
export type Weight = keyof typeof font;

export const typeScale = {
  display: { size: 32, weight: 'extrabold' as Weight, line: 38 },
  h1: { size: 24, weight: 'bold' as Weight, line: 30 },
  h2: { size: 20, weight: 'bold' as Weight, line: 26 },
  h3: { size: 17, weight: 'semibold' as Weight, line: 23 },
  body: { size: 15, weight: 'regular' as Weight, line: 21 },
  bodyM: { size: 15, weight: 'medium' as Weight, line: 21 },
  small: { size: 13, weight: 'regular' as Weight, line: 18 },
  smallM: { size: 13, weight: 'semibold' as Weight, line: 18 },
  tiny: { size: 11.5, weight: 'medium' as Weight, line: 15 },
  label: { size: 12, weight: 'semibold' as Weight, line: 16 },
} as const;
export type Variant = keyof typeof typeScale;
