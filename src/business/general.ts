import type { Profile } from './types';
export const general: Profile = {
  id: 'general', icon: 'storefront', name: { en: 'Other business', ur: 'کوئی اور کاروبار' },
  about: { en: 'Start empty and add your own items', ur: 'خالی شروع کریں اور اپنی اشیاء خود شامل کریں' },
  item: { en: 'Item', ur: 'آئٹم' }, items: { en: 'Items', ur: 'آئٹمز' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['service', 'Service / on site', 'سروس / آن سائٹ'], ['delivery', 'Delivery', 'ڈیلیوری']],
  cats: [],
};
