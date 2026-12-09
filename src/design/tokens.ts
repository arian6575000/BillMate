// "Aurora" design tokens: deep indigo brand with an amber accent. Light theme only.
export const color = {
  bg: '#F4F5FB',
  surface: '#FFFFFF',
  surfaceAlt: '#F8F9FD',
  line: '#E6E8F2',
  lineStrong: '#D3D6E6',
  ink: '#15172B',
  soft: '#4C506B',
  faint: '#80849E',
  placeholder: '#A9ACC2',
  primary: '#5546E8',
  primaryDark: '#3F31C6',
  primaryTint: '#EEECFD',
  primaryTint2: '#DAD6FB',
  onPrimary: '#FFFFFF',
  hero: '#1B1842',
  accent: '#FFB020',
  success: '#0F9D6B', successTint: '#E1F5EC',
  warning: '#C98200', warningTint: '#FFF3D6',
  danger: '#E0414B', dangerTint: '#FDE8EA',
  info: '#1F7AE0', infoTint: '#E4F0FD',
  violet: '#8B4CF0', violetTint: '#F1E9FE',
  scrim: 'rgba(15,16,40,0.5)',
} as const;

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
