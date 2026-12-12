import type { Profile } from './types';
export const wholesale: Profile = {
  id: 'wholesale', icon: 'cube', name: { en: 'Wholesale / Distributor', ur: 'ہول سیل / ڈسٹری بیوٹر' },
  about: { en: 'Bulk sales, party bills and dispatch', ur: 'تھوک فروخت، پارٹی بل اور ڈسپیچ' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['wholesale', 'Wholesale', 'ہول سیل'], ['retail', 'Retail', 'ریٹیل'], ['delivery', 'Dispatch', 'ڈسپیچ']],
  ref: { en: 'Vehicle / gate pass no.', ur: 'گاڑی / گیٹ پاس نمبر' },
  cats: [],
};
