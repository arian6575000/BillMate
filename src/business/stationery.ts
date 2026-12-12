import type { Profile } from './types';
export const stationery: Profile = {
  id: 'stationery', icon: 'book', name: { en: 'Stationery / Books / Photocopy', ur: 'اسٹیشنری / کتابیں / فوٹو کاپی' },
  about: { en: 'Books, stationery and printing', ur: 'کتابیں، اسٹیشنری اور پرنٹنگ' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['order', 'Print order', 'پرنٹ آرڈر']],
  cats: [
    { en: 'Stationery', ur: 'اسٹیشنری', icon: 'pencil', items: [['Pen', 'قلم', 30], ['Notebook', 'کاپی', 120], ['Marker', 'مارکر', 80]] },
    { en: 'Printing', ur: 'پرنٹنگ', icon: 'print', items: [['Photocopy (page)', 'فوٹو کاپی (صفحہ)', 5], ['Colour print (page)', 'رنگین پرنٹ (صفحہ)', 30], ['Lamination', 'لیمینیشن', 80]] },
  ],
};
