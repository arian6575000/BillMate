import type { Profile } from './types';
export const repair: Profile = {
  id: 'repair', icon: 'construct', name: { en: 'Mobile / Electronics repair', ur: 'موبائل / الیکٹرانکس مرمت' },
  about: { en: 'Repair charges and parts with IMEI / job no.', ur: 'مرمت کی فیس اور پرزے، IMEI / جاب نمبر' },
  item: { en: 'Service', ur: 'سروس' }, items: { en: 'Services', ur: 'سروسز' },
  types: [['repair', 'Repair', 'مرمت'], ['parts', 'Parts / accessories', 'پرزے / لوازمات']],
  ref: { en: 'IMEI / job no.', ur: 'IMEI / جاب نمبر' },
  cats: [
    { en: 'Repair', ur: 'مرمت', icon: 'construct', items: [['Screen replacement', 'اسکرین تبدیلی', 6000], ['Battery replacement', 'بیٹری تبدیلی', 2500], ['Charging port', 'چارجنگ پورٹ', 1500], ['Software / flashing', 'سافٹ ویئر / فلیشنگ', 800]] },
    { en: 'Parts', ur: 'پرزے', icon: 'hardware-chip', items: [['Charger', 'چارجر', 900], ['Back cover', 'بیک کور', 500]] },
  ],
};
