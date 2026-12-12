import type { Profile } from './types';
export const salon: Profile = {
  id: 'salon', icon: 'cut', name: { en: 'Salon / Beauty parlour', ur: 'سیلون / بیوٹی پارلر' },
  about: { en: 'Haircut, beauty and grooming services', ur: 'ہیئر کٹ، بیوٹی اور گرومنگ' },
  item: { en: 'Service', ur: 'سروس' }, items: { en: 'Services', ur: 'سروسز' },
  types: [['walkin', 'Walk-in', 'واک اِن'], ['appointment', 'Appointment', 'اپائنٹمنٹ'], ['home', 'Home service', 'ہوم سروس']],
  ref: { en: 'Token no.', ur: 'ٹوکن نمبر' },
  cats: [
    { en: 'Hair', ur: 'بال', icon: 'cut', items: [['Haircut', 'ہیئر کٹ', 500], ['Hair colour', 'ہیئر کلر', 2500], ['Hair wash & set', 'ہیئر واش اور سیٹ', 700]] },
    { en: 'Beard & grooming', ur: 'شیو اور گرومنگ', icon: 'man', items: [['Shave', 'شیو', 200], ['Beard trim', 'ڈاڑھی ٹرم', 300], ['Facial', 'فیشل', 1500]] },
    { en: 'Beauty', ur: 'بیوٹی', icon: 'sparkles', items: [['Threading', 'تھریڈنگ', 150], ['Manicure', 'مینیکیور', 1500], ['Bridal makeup', 'برائیڈل میک اپ', 25000]] },
  ],
};
