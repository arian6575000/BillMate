/** Money is stored as integer minor units (paisa). */
export function moneyMinor(minor: number | null | undefined): string {
  const n = Math.round(Number(minor) || 0);
  const abs = Math.abs(n);
  const whole = Math.floor(abs / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${n < 0 ? '-' : ''}Rs ${whole}.${String(abs % 100).padStart(2, '0')}`;
}
/** Parses a user-typed amount like "450" or "450.5" into minor units; null when invalid. */
export function parseMinor(s: string): number | null {
  const t = s.trim().replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(t)) return null;
  return Math.round(parseFloat(t) * 100);
}
