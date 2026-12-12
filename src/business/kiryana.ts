import type { Profile } from './types';
export const kiryana: Profile = {
  id: 'kiryana', icon: 'basket', name: { en: 'Grocery / Kiryana', ur: 'کریانہ / گروسری' },
  about: { en: 'Daily items, quick counter billing', ur: 'روزمرہ اشیاء، تیز کاؤنٹر بلنگ' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  cats: [
    { en: 'Grocery', ur: 'راشن', icon: 'basket', items: [['Rice 1 kg', 'چاول 1 کلو', 300], ['Sugar 1 kg', 'چینی 1 کلو', 150], ['Flour 5 kg', 'آٹا 5 کلو', 900], ['Cooking oil 1 L', 'کوکنگ آئل 1 لیٹر', 520]] },
    { en: 'Dairy & eggs', ur: 'ڈیری اور انڈے', icon: 'egg', items: [['Milk 1 L', 'دودھ 1 لیٹر', 230], ['Eggs (dozen)', 'انڈے (درجن)', 380], ['Yogurt 1 kg', 'دہی 1 کلو', 260]] },
    { en: 'Drinks & snacks', ur: 'مشروبات اور سنیکس', icon: 'cafe', items: [['Tea 190 g', 'چائے 190 گرام', 300], ['Biscuits', 'بسکٹ', 60], ['Cold drink 1.5 L', 'کولڈ ڈرنک 1.5 لیٹر', 190]] },
  ],
};
