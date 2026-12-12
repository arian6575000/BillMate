import type { Profile } from './types';
export const mobile: Profile = {
  id: 'mobile', icon: 'phone-portrait', name: { en: 'Mobile / Electronics shop', ur: 'موبائل / الیکٹرانکس شاپ' },
  about: { en: 'Phones and accessories, IMEI on the bill', ur: 'موبائل اور لوازمات، بل پر IMEI' },
  item: { en: 'Product', ur: 'پروڈکٹ' }, items: { en: 'Products', ur: 'پروڈکٹس' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  ref: { en: 'IMEI / serial no.', ur: 'IMEI / سیریل نمبر' },
  cats: [
    { en: 'Accessories', ur: 'لوازمات', icon: 'phone-portrait', items: [['Charger', 'چارجر', 900], ['Data cable', 'ڈیٹا کیبل', 400], ['Back cover', 'بیک کور', 500], ['Screen protector', 'اسکرین پروٹیکٹر', 300]] },
    { en: 'Audio', ur: 'آڈیو', icon: 'headset', items: [['Handsfree', 'ہینڈز فری', 600], ['Bluetooth earbuds', 'بلوٹوتھ ایئر بڈز', 2500]] },
    { en: 'Load & cards', ur: 'لوڈ اور کارڈ', icon: 'card', items: [['Mobile load', 'موبائل لوڈ', 100], ['Data package', 'ڈیٹا پیکج', 500]] },
  ],
};
