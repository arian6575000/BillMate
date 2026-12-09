export type Period = 'today' | 'week' | 'month' | 'all';
export const PERIODS: [Period, string][] = [['today', 'Today'], ['week', '7 days'], ['month', 'Month'], ['all', 'All']];
export function range(p: Period, now = Date.now()): [number, number] {
  const d = new Date(now); d.setHours(0, 0, 0, 0);
  const end = new Date(d); end.setDate(end.getDate() + 1);
  if (p === 'week') d.setDate(d.getDate() - 6);
  if (p === 'month') d.setDate(1);
  return [p === 'all' ? 0 : d.getTime(), end.getTime()];
}
export const dateTime = (ms: number) => {
  const d = new Date(ms), p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};
