import type { Profile } from './types';
export const pharmacy: Profile = {
  id: 'pharmacy', icon: 'medkit', name: { en: 'Pharmacy / Medical store', ur: 'فارمیسی / میڈیکل اسٹور' },
  about: { en: 'Medicines and health items', ur: 'ادویات اور صحت کی اشیاء' },
  item: { en: 'Medicine', ur: 'دوا' }, items: { en: 'Medicines', ur: 'ادویات' },
  types: [['counter', 'Counter sale', 'کاؤنٹر سیل'], ['delivery', 'Home delivery', 'ہوم ڈیلیوری']],
  ref: { en: 'Prescription no.', ur: 'نسخہ نمبر' },
  cats: [
    { en: 'Tablets', ur: 'گولیاں', icon: 'medkit', items: [['Pain relief strip', 'درد کی گولی (پتہ)', 60], ['Fever tablet strip', 'بخار کی گولی (پتہ)', 40], ['Vitamin C', 'وٹامن سی', 180]] },
    { en: 'Syrups & drops', ur: 'شربت اور قطرے', icon: 'water', items: [['Cough syrup', 'کھانسی کا شربت', 220], ['Eye drops', 'آنکھوں کے قطرے', 250]] },
    { en: 'Health items', ur: 'صحت کا سامان', icon: 'pulse', items: [['Face mask (box)', 'ماسک (ڈبہ)', 350], ['Thermometer', 'تھرمامیٹر', 600], ['Bandage', 'پٹی', 80]] },
  ],
};
