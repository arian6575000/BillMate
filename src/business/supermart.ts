import type { Profile } from './types';
export const supermart: Profile = {
  id: 'supermart', icon: 'cart', name: { en: 'Super mart / Mini mart', ur: 'سپر مارٹ / مِنی مارٹ' },
  about: { en: 'Barcode-style fast checkout, many items', ur: 'تیز چیک آؤٹ، بہت سی اشیاء' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  cats: [
    { en: 'Grocery', ur: 'راشن', icon: 'basket', items: [['Rice 5 kg', 'چاول 5 کلو', 1500], ['Pulses 1 kg', 'دالیں 1 کلو', 320], ['Cooking oil 5 L', 'کوکنگ آئل 5 لیٹر', 2600]] },
    { en: 'Household', ur: 'گھریلو سامان', icon: 'home', items: [['Detergent 1 kg', 'سرف 1 کلو', 450], ['Dishwash liquid', 'ڈش واش', 280], ['Tissue box', 'ٹشو باکس', 150]] },
    { en: 'Personal care', ur: 'پرسنل کیئر', icon: 'water', items: [['Shampoo', 'شیمپو', 420], ['Soap', 'صابن', 110], ['Toothpaste', 'ٹوتھ پیسٹ', 250]] },
  ],
};
