import type { Profile } from './types';
export const workshop: Profile = {
  id: 'workshop', icon: 'build', name: { en: 'Auto workshop / Tyre / Mechanic', ur: 'آٹو ورکشاپ / ٹائر / مکینک' },
  about: { en: 'Repairs, oil change and parts per vehicle', ur: 'مرمت، آئل چینج اور پرزے گاڑی کے حساب سے' },
  item: { en: 'Service', ur: 'سروس' }, items: { en: 'Services', ur: 'سروسز' },
  types: [['service', 'Service', 'سروس'], ['parts', 'Parts sale', 'پرزوں کی فروخت']],
  ref: { en: 'Vehicle no.', ur: 'گاڑی نمبر' },
  cats: [
    { en: 'Service', ur: 'سروس', icon: 'build', items: [['Oil change', 'آئل چینج', 3500], ['Tuning', 'ٹیوننگ', 2500], ['Brake service', 'بریک سروس', 2000]] },
    { en: 'Tyres', ur: 'ٹائر', icon: 'disc', items: [['Puncture', 'پنکچر', 300], ['Wheel balancing', 'وہیل بیلنسنگ', 1200], ['Tyre fitting', 'ٹائر فٹنگ', 500]] },
  ],
};
