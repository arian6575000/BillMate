// Translation + business vocabulary. Pure (no React Native imports) so it runs under Node tests.
import { D } from './dict';
import { D_UR, PATTERNS, URDU } from './urdu';
import { getProfile } from '../business';

export type Lang = 'en' | 'ur';
type State = { lang: Lang; business: string };
let state: State = { lang: 'en', business: '' };
const listeners = new Set<() => void>();
let version = 0;

export const getLang = (): Lang => state.lang;
export const getBusiness = (): string => state.business;
export function configure(p: Partial<State>) {
  const next = { ...state, ...p };
  if (next.lang === state.lang && next.business === state.business) return;
  state = next; version++;
  listeners.forEach((l) => l());
}
export const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const snapshot = () => version;

const cap = (s: string, like: string) => (like[0] === like[0].toUpperCase() ? s[0].toUpperCase() + s.slice(1) : s[0].toLowerCase() + s.slice(1));
const words = () => {
  const p = getProfile(state.business);
  return { one: p?.item ?? { en: 'Product', ur: 'پروڈکٹ' }, many: p?.items ?? { en: 'Products', ur: 'پروڈکٹس' } };
};
const fill = (s: string, lang: Lang) => { const w = words(); return s.replace(/\{items\}/g, w.many[lang]).replace(/\{item\}/g, w.one[lang]); };

/** Translate one UI string for the current language and business. Unknown text (e.g. names the owner typed) is returned as is. */
export function tr(s: string): string {
  if (!s) return s;
  const { lang } = state;
  if (lang === 'ur') {
    const hit = URDU[s];
    if (hit !== undefined) return fill(hit, 'ur');
    for (const [re, tpl] of PATTERNS) {
      const m = s.match(re);
      if (m) return fill(tpl.replace(/\$(\d)/g, (_, i) => tr(m[+i] ?? '')), 'ur');
    }
    return s;
  }
  if (!/product/i.test(s)) return s;
  const w = words();
  return s.replace(/\bproducts\b/gi, (m) => cap(w.many.en, m)).replace(/\bproduct\b/gi, (m) => cap(w.one.en, m));
}

/** Translate by dictionary key (licence screen, PIN screen). */
export function translate(key: string, lang: Lang = state.lang): string {
  return (lang === 'ur' ? D_UR[key] : undefined) ?? D[key] ?? key;
}
