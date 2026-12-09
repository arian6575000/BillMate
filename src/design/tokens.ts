// "Aurora" design tokens: deep indigo brand with an amber accent. Light theme only.
export const color = {
  bg: '#F1F5F7',
  surface: '#FFFFFF',
  surfaceAlt: '#F6F9FA',
  line: '#E2E8EC',
  lineStrong: '#CAD5DB',
  ink: '#0B1F2A',
  soft: '#44596A',
  faint: '#74889A',
  placeholder: '#A2B1BC',
  primary: '#0F766E',
  primaryDark: '#0B5A54',
  primaryTint: '#E2F3F0',
  primaryTint2: '#C3E4DF',
  onPrimary: '#FFFFFF',
  hero: '#0A2B33',
  heroEnd: '#0F766E',
  accent: '#F5A524',
  success: '#12905F', successTint: '#E0F4EA',
  warning: '#B97500', warningTint: '#FFF1D2',
  danger: '#D6404A', dangerTint: '#FCE8EA',
  info: '#2563EB', infoTint: '#E5EDFD',
  violet: '#6D56D6', violetTint: '#ECE8FB',
  scrim: 'rgba(8,24,32,0.5)',
} as const;

export const shadow = {
  sm: { shadowColor: '#0B1F2A', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  md: { shadowColor: '#0B1F2A', shadowOpacity: 0.12, shadowRadius: 18, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
} as const;
export const TONES = ['primary', 'info', 'warning', 'violet', 'success', 'danger'] as const;
export type Tone = (typeof TONES)[number];
/** Stable colour for a category / product so the grid is easy to scan. */
export const toneOf = (key: string | null | undefined): Tone => {
  let h = 0; for (const c of key ?? '') h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
};

export const radius = { xs: 8, sm: 12, md: 16, lg: 22, xl: 30, pill: 999 } as const;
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
