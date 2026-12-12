import type { Profile } from './types';
export const restaurant: Profile = {
  id: 'restaurant', icon: 'restaurant', name: { en: 'Restaurant / Cafe / Fast food', ur: 'ریسٹورنٹ / کیفے / فاسٹ فوڈ' },
  about: { en: 'Dine in, takeaway and delivery with table no.', ur: 'ڈائن اِن، ٹیک اوے، ڈیلیوری اور ٹیبل نمبر' },
  item: { en: 'Dish', ur: 'ڈش' }, items: { en: 'Dishes', ur: 'ڈشز' },
  types: [['dinein', 'Dine in', 'ڈائن اِن'], ['takeaway', 'Takeaway', 'ٹیک اوے'], ['delivery', 'Delivery', 'ڈیلیوری']],
  ref: { en: 'Table no.', ur: 'ٹیبل نمبر' },
  cats: [
    { en: 'Burgers', ur: 'برگر', icon: 'fast-food', items: [['Zinger burger', 'زنگر برگر', 550], ['Beef burger', 'بیف برگر', 650], ['Fries', 'فرائز', 250]] },
    { en: 'Pizza', ur: 'پیزا', icon: 'pizza', items: [['Pizza small', 'پیزا چھوٹا', 700], ['Pizza large', 'پیزا بڑا', 1800]] },
    { en: 'Drinks', ur: 'مشروبات', icon: 'cafe', items: [['Tea', 'چائے', 80], ['Cold drink', 'کولڈ ڈرنک', 120], ['Water bottle', 'پانی کی بوتل', 70]] },
  ],
};
