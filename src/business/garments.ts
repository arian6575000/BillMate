import type { Profile } from './types';
export const garments: Profile = {
  id: 'garments', icon: 'shirt', name: { en: 'Garments / Cloth shop', ur: 'کپڑے / گارمنٹس' },
  about: { en: 'Clothes, shoes and accessories', ur: 'کپڑے، جوتے اور لوازمات' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  cats: [
    { en: 'Men', ur: 'مردانہ', icon: 'shirt', items: [['Shalwar kameez', 'شلوار قمیض', 3500], ['Shirt', 'شرٹ', 2200], ['Trouser', 'ٹراؤزر', 2800]] },
    { en: 'Women', ur: 'زنانہ', icon: 'shirt', items: [['Stitched suit', 'سلا ہوا سوٹ', 4500], ['Dupatta', 'دوپٹہ', 1200]] },
    { en: 'Kids', ur: 'بچوں کے', icon: 'happy', items: [['Kids suit', 'بچوں کا سوٹ', 1800], ['Kids shoes', 'بچوں کے جوتے', 1500]] },
  ],
};
