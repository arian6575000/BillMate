// Language state for the app (English / Urdu). The choice is kept in SecureStore so it is known before the shop database opens.
import { useSyncExternalStore } from 'react';
import * as SecureStore from 'expo-secure-store';
import { configure, getLang, snapshot, subscribe, tr, type Lang } from './tr';

const KEY = 'billmate.lang';
export { tr };
export type { Lang };
/** Urdu text uses Alvi Nastaleeq (assets/fonts/AlviNastaleeq.ttf, loaded in the root layout). */
export const URDU_FONT = 'AlviNastaleeq';

export async function loadLang(): Promise<void> {
  try { const v = await SecureStore.getItemAsync(KEY); if (v === 'ur' || v === 'en') configure({ lang: v }); } catch { /* keep English */ }
}
export function setLang(l: Lang) {
  configure({ lang: l });
  SecureStore.setItemAsync(KEY, l).catch(() => {});
}
/** Re-renders the component when the language or business changes. */
export function useLang() {
  useSyncExternalStore(subscribe, snapshot, snapshot);
  const lang = getLang();
  return { lang, ur: lang === 'ur' };
}
