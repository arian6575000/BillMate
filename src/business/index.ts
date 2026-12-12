import type { Profile } from './types';
import { kiryana } from './kiryana'; import { supermart } from './supermart'; import { garments } from './garments';
import { mobile } from './mobile'; import { pharmacy } from './pharmacy'; import { restaurant } from './restaurant';
import { bakery } from './bakery'; import { wholesale } from './wholesale'; import { hardware } from './hardware';
import { stationery } from './stationery'; import { carwash } from './carwash'; import { salon } from './salon';
import { repair } from './repair'; import { workshop } from './workshop'; import { general } from './general';
export type { Profile, Bi, Item, Cat } from './types';

export const PROFILES: Profile[] = [kiryana, supermart, garments, mobile, pharmacy, restaurant, bakery, wholesale, hardware, stationery, carwash, salon, repair, workshop, general];
export const getProfile = (id: string | null | undefined): Profile | undefined => PROFILES.find((p) => p.id === id);
/** Words for bills saved before business profiles existed. */
const LEGACY: Record<string, [string, string]> = { takeaway: ['Takeaway', 'ٹیک اوے'], dinein: ['Dine in', 'ڈائن اِن'], delivery: ['Delivery', 'ڈیلیوری'] };
/** Label of a stored order-type key for the given business, falling back to the legacy names, then the raw key. */
export function typeLabel(profile: Profile | undefined, key: string, lang: 'en' | 'ur' = 'en'): string {
  const t = profile?.types.find((x) => x[0] === key);
  const i = lang === 'ur' ? 2 : 1;
  return t ? t[i] : LEGACY[key]?.[i - 1] ?? key;
}
