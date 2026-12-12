import type { Profile } from './types';
export const carwash: Profile = {
  id: 'carwash', icon: 'car-sport', name: { en: 'Car wash / Service station', ur: 'کار واش / سروس اسٹیشن' },
  about: { en: 'Wash packages with vehicle number', ur: 'واش پیکج اور گاڑی نمبر' },
  item: { en: 'Service', ur: 'سروس' }, items: { en: 'Services', ur: 'سروسز' },
  types: [['walkin', 'Walk-in', 'واک اِن'], ['pickup', 'Pickup & drop', 'پک اینڈ ڈراپ'], ['monthly', 'Monthly package', 'ماہانہ پیکج']],
  ref: { en: 'Vehicle no.', ur: 'گاڑی نمبر' },
  cats: [
    { en: 'Car wash', ur: 'کار واش', icon: 'car-sport', items: [['Basic wash', 'بیسک واش', 500], ['Foam wash', 'فوم واش', 800], ['Full wash + interior', 'فل واش + انٹیریئر', 1500]] },
    { en: 'Bike wash', ur: 'بائیک واش', icon: 'bicycle', items: [['Bike wash', 'بائیک واش', 200], ['Bike polish', 'بائیک پالش', 500]] },
    { en: 'Detailing', ur: 'ڈیٹیلنگ', icon: 'sparkles', items: [['Polish', 'پالش', 3000], ['Engine wash', 'انجن واش', 1000], ['Underbody wash', 'انڈر باڈی واش', 800]] },
  ],
};
