import type { Profile } from './types';
export const hardware: Profile = {
  id: 'hardware', icon: 'hammer', name: { en: 'Hardware / Paint / Building', ur: 'ہارڈویئر / رنگ / تعمیراتی سامان' },
  about: { en: 'Tools, pipes, paint and fittings', ur: 'اوزار، پائپ، رنگ اور فٹنگ' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Site delivery', 'سائٹ ڈیلیوری']],
  ref: { en: 'Site / vehicle no.', ur: 'سائٹ / گاڑی نمبر' },
  cats: [
    { en: 'Tools', ur: 'اوزار', icon: 'hammer', items: [['Hammer', 'ہتھوڑی', 600], ['Screwdriver set', 'پیچ کس سیٹ', 900], ['Measuring tape', 'ناپنے کا فیتہ', 350]] },
    { en: 'Paint', ur: 'رنگ', icon: 'color-fill', items: [['Paint 4 L', 'رنگ 4 لیٹر', 3800], ['Paint brush', 'برش', 200]] },
    { en: 'Electrical & plumbing', ur: 'بجلی اور پلمبنگ', icon: 'flash', items: [['Wire (coil)', 'تار (کوائل)', 4500], ['PVC pipe', 'پی وی سی پائپ', 900], ['Switch', 'سوئچ', 120]] },
  ],
};
