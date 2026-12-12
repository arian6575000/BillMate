import type { Profile } from './types';
export const bakery: Profile = {
  id: 'bakery', icon: 'cafe', name: { en: 'Bakery / Sweets', ur: 'بیکری / مٹھائی' },
  about: { en: 'Cakes, bread, sweets and snacks', ur: 'کیک، ڈبل روٹی، مٹھائی اور سنیکس' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['order', 'Advance order', 'ایڈوانس آرڈر'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  ref: { en: 'Order / token no.', ur: 'آرڈر / ٹوکن نمبر' },
  cats: [
    { en: 'Bakery', ur: 'بیکری', icon: 'cafe', items: [['Bread', 'ڈبل روٹی', 150], ['Cake 1 lb', 'کیک 1 پاؤنڈ', 1400], ['Patties', 'پیٹیز', 100]] },
    { en: 'Sweets', ur: 'مٹھائی', icon: 'ice-cream', items: [['Gulab jamun (kg)', 'گلاب جامن (کلو)', 1200], ['Barfi (kg)', 'برفی (کلو)', 1400], ['Jalebi (kg)', 'جلیبی (کلو)', 600]] },
  ],
};
