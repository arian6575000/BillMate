// Urdu text for every English string the app shows. {item} / {items} become the business's own word (Service, Medicine, Dish...).
export const URDU: Record<string, string> = {
  // navigation / pages
  Home: 'ہوم', Products: '{items}', 'New bill': 'نیا بل', History: 'ہسٹری', Settings: 'سیٹنگز', 'Point of sale': 'بلنگ', Catalogue: 'فہرست',
  Overview: 'خلاصہ', Shop: 'دکان', Today: 'آج', '7 days': '7 دن', Month: 'مہینہ', All: 'سب',
  'Good morning': 'صبح بخیر', 'Good afternoon': 'سہ پہر بخیر', 'Good evening': 'شام بخیر',
  // home
  'Total sales': 'کل فروخت', Bills: 'بل', 'Average bill': 'اوسط بل', Expenses: 'اخراجات', 'Cash sales': 'نقد فروخت', 'Online sales': 'آن لائن فروخت',
  'Net profit': 'خالص منافع', 'After cost and expenses': 'لاگت اور اخراجات کے بعد', 'Top selling': 'سب سے زیادہ بکنے والی', 'No sales yet': 'ابھی کوئی فروخت نہیں',
  'Sales for this period appear here.': 'اس مدت کی فروخت یہاں نظر آئے گی۔', 'Recent bills': 'حالیہ بل', 'See all': 'سب دیکھیں', 'No bills in this period.': 'اس مدت میں کوئی بل نہیں۔',
  // sell
  Cart: 'کارٹ', Checkout: 'چیک آؤٹ', 'View cart': 'کارٹ دیکھیں', Clear: 'صاف کریں', 'Search products': '{items} تلاش کریں', 'Nothing to sell yet': 'ابھی بیچنے کے لیے کچھ نہیں',
  'Add products first, then tap them here.': 'پہلے {items} شامل کریں، پھر یہاں ٹیپ کریں۔', 'Go to products': '{items} پر جائیں', 'Tap a product to add it.': 'شامل کرنے کے لیے {item} پر ٹیپ کریں۔',
  'Customer (optional)': 'گاہک (اختیاری)', 'Phone (optional)': 'فون (اختیاری)', Discount: 'رعایت', 'Payment method': 'ادائیگی کا طریقہ', Cash: 'نقد', Online: 'آن لائن',
  'Cash received (optional)': 'وصول شدہ نقد (اختیاری)', 'Discount is not a valid amount': 'رعایت کی رقم درست نہیں', 'Cash received is less than the total': 'وصول شدہ نقد کل رقم سے کم ہے',
  'Could not save the bill': 'بل محفوظ نہیں ہو سکا', Subtotal: 'ذیلی کل', Total: 'کل', Tax: 'ٹیکس',
  // bill detail / history
  Cancelled: 'منسوخ', 'Cancel bill': 'بل منسوخ کریں', 'Cancel this bill? It will no longer count in sales.': 'یہ بل منسوخ کریں؟ یہ فروخت میں شمار نہیں ہوگا۔', 'Change given': 'واپس کی گئی رقم', Change: 'تبدیلی',
  'Thermal print': 'تھرمل پرنٹ', 'Other printer': 'دوسرا پرنٹر', PDF: 'پی ڈی ایف', WhatsApp: 'واٹس ایپ', 'Something went wrong': 'کچھ غلط ہو گیا',
  'Payment attachment (optional)': 'ادائیگی کا ثبوت (اختیاری)', 'Screenshot or photo of the online payment.': 'آن لائن ادائیگی کا اسکرین شاٹ یا تصویر۔', 'Tap to close': 'بند کرنے کے لیے ٹیپ کریں',
  'Bill number, customer or phone': 'بل نمبر، گاہک یا فون', 'No bills': 'کوئی بل نہیں', 'Saved bills for this period appear here.': 'اس مدت کے محفوظ بل یہاں نظر آئیں گے۔',
  // products
  Product: '{item}', 'Add product': '{item} شامل کریں', 'New product': 'نئی {item}', 'Edit product': '{item} میں ترمیم', 'No products': 'کوئی {item} نہیں',
  'Add your items or services with their prices.': 'اپنی {items} قیمتوں کے ساتھ شامل کریں۔', Categories: 'زمرے', Category: 'زمرہ', 'Add category': 'زمرہ شامل کریں', 'New category': 'نیا زمرہ',
  'Edit category': 'زمرے میں ترمیم', 'No categories': 'کوئی زمرہ نہیں', 'No category': 'زمرہ نہیں', 'Group your items, e.g. Wash, Polish, Parts, Deals.': 'اپنی {items} کو گروپ کریں، مثلاً سروس، پرزے، ڈیلز۔',
  'Photo (optional)': 'تصویر (اختیاری)', Camera: 'کیمرہ', Gallery: 'گیلری', 'Remove photo': 'تصویر ہٹائیں', 'Without a photo the icon below is shown.': 'تصویر نہ ہو تو نیچے والا آئیکن دکھایا جائے گا۔',
  Name: 'نام', 'Sale price': 'فروخت کی قیمت', 'Cost (optional)': 'لاگت (اختیاری)', Icon: 'آئیکن', 'Available for sale': 'فروخت کے لیے دستیاب', Save: 'محفوظ کریں', Delete: 'حذف کریں',
  Unavailable: 'دستیاب نہیں', 'Enter a valid amount, e.g. 450 or 450.50': 'درست رقم لکھیں، مثلاً 450 یا 450.50', 'Delete this product? Old bills keep their history.': 'یہ {item} حذف کریں؟ پرانے بلوں کی ہسٹری رہے گی۔',
  'Delete this category? Its products stay.': 'یہ زمرہ حذف کریں؟ اس کی {items} رہیں گی۔', 'Could not attach the photo': 'تصویر منسلک نہیں ہو سکی', 'Camera permission is needed to take a photo': 'تصویر لینے کے لیے کیمرے کی اجازت چاہیے',
  Reference: 'حوالہ',
  // expenses
  'Add expense': 'خرچہ شامل کریں', Amount: 'رقم', 'What was it for?': 'یہ کس لیے تھا؟', 'e.g. Chicken, gas, salary': 'مثلاً سامان، گیس، تنخواہ', 'No expenses': 'کوئی خرچہ نہیں', 'Money out': 'نکلی ہوئی رقم',
  'Enter a valid amount': 'درست رقم لکھیں', 'Delete this expense?': 'یہ خرچہ حذف کریں؟', 'Expenses are not included in this license.': 'یہ لائسنس اخراجات شامل نہیں کرتا۔',
  // settings
  'Your shop': 'آپ کی دکان', 'Tap a row below to edit it': 'ترمیم کے لیے نیچے کسی قطار پر ٹیپ کریں', 'Shop name': 'دکان کا نام', 'Add shop name': 'دکان کا نام لکھیں', Address: 'پتہ', 'Add address': 'پتہ لکھیں',
  Phone: 'فون', 'Add phone': 'فون لکھیں', 'No tax': 'کوئی ٹیکس نہیں', 'Bill footer': 'بل کا فوٹر', 'Thank you message': 'شکریہ کا پیغام', Printer: 'پرنٹر', 'No thermal printer selected': 'کوئی تھرمل پرنٹر منتخب نہیں',
  'Pair it in Android Bluetooth settings first.': 'پہلے اینڈرائیڈ بلوٹوتھ سیٹنگز میں جوڑیں۔', Choose: 'منتخب کریں', '58 mm paper': '58 ملی میٹر کاغذ', '80 mm paper': '80 ملی میٹر کاغذ', 'Paired devices': 'جڑے ہوئے آلات',
  'No paired Bluetooth devices found.': 'کوئی جڑا ہوا بلوٹوتھ آلہ نہیں ملا۔', 'Bluetooth is not available': 'بلوٹوتھ دستیاب نہیں', 'Choose a thermal printer in Settings first': 'پہلے سیٹنگز میں تھرمل پرنٹر منتخب کریں',
  Security: 'سیکیورٹی', 'App PIN': 'ایپ پن', 'Asked every time the app opens': 'ہر بار ایپ کھلنے پر پوچھا جائے گا', 'Protect the app with a 4-digit PIN': '4 ہندسوں کے پن سے ایپ محفوظ کریں',
  'Fingerprint / face unlock': 'فنگر پرنٹ / چہرے سے کھولیں', 'Choose a 4-digit PIN': '4 ہندسوں کا پن منتخب کریں', 'Repeat the PIN': 'پن دوبارہ لکھیں', 'PINs do not match': 'پن مختلف ہیں', 'PIN enabled': 'پن فعال ہو گیا',
  'PIN removed': 'پن ہٹا دیا گیا', 'Enter your PIN to turn it off': 'بند کرنے کے لیے اپنا پن لکھیں', 'Wrong PIN': 'غلط پن', License: 'لائسنس', 'Licensed to': 'لائسنس یافتہ', 'Days left': 'باقی دن', Lifetime: 'تاحیات',
  'Free demo': 'مفت ڈیمو', Active: 'فعال', 'Enter license key': 'لائسنس کی درج کریں', 'Danger zone': 'خطرناک حصہ', 'Erase all data': 'سارا ڈیٹا مٹائیں', 'Erase everything': 'سب کچھ مٹا دیں',
  'This permanently deletes all products, bills, expenses and attachments on this device.': 'یہ اس آلے سے تمام {items}، بل، اخراجات اور اٹیچمنٹس ہمیشہ کے لیے مٹا دے گا۔', Saved: 'محفوظ ہو گیا',
  'Tax must be between 0 and 100': 'ٹیکس 0 سے 100 کے درمیان ہونا چاہیے', Language: 'زبان', 'Business type': 'کاروبار کی قسم', 'Change business type': 'کاروبار کی قسم بدلیں', 'Reference field': 'حوالہ فیلڈ',
  'Business type changed': 'کاروبار کی قسم بدل گئی', 'Add sample items': 'نمونے کی اشیاء شامل کریں', 'Sample items are only a starting point. Change names and prices any time.': 'نمونے کی اشیاء صرف آغاز کے لیے ہیں۔ نام اور قیمتیں کبھی بھی بدلیں۔',
  // setup
  'Set up your shop': 'اپنی دکان سیٹ اپ کریں', 'What kind of business is it?': 'یہ کس قسم کا کاروبار ہے؟', 'BillMate adjusts its words, bill options and sample items to your business.': 'BillMate آپ کے کاروبار کے مطابق الفاظ، بل کے آپشن اور نمونے کی اشیاء ڈھال لیتی ہے۔',
  Continue: 'جاری رکھیں', Welcome: 'خوش آمدید', Next: 'آگے', Setup: 'سیٹ اپ', 'Pick a business type to continue': 'جاری رکھنے کے لیے کاروبار کی قسم چنیں', 'Shop name (optional)': 'دکان کا نام (اختیاری)',
  // license gate
  'Welcome to BillMate': 'BillMate میں خوش آمدید', 'Fast, simple billing for any shop or service.': 'کسی بھی دکان یا سروس کے لیے تیز اور آسان بلنگ۔', 'Try it free': 'مفت آزمائیں', 'Back to demo': 'ڈیمو پر واپس', 'Paste your license key': 'اپنی لائسنس کی یہاں پیسٹ کریں',
  Trial: 'ٹرائل', 'Free trial': 'مفت ٹرائل', Cancel: 'منسوخ',
};
/** Licence / lock-screen strings (looked up by key through t()). */
export const D_UR: Record<string, string> = {
  cancel: 'منسوخ', confirm: 'تصدیق', areYouSure: 'کیا آپ کو یقین ہے؟', copied: 'کاپی ہو گیا',
  enterPin: 'پن لکھیں', wrongPin: 'غلط پن', pin4: 'پن 4 ہندسوں کا ہونا چاہیے', pinWait: 'بہت زیادہ کوششیں۔ {n} سیکنڈ بعد دوبارہ کوشش کریں',
  forgotPin: 'پن بھول گئے؟', forgotPinMsg: 'ری سیٹ کا واحد طریقہ اس آلے کا سارا ڈیٹا مٹانا ہے۔', eraseEverything: 'سب کچھ مٹا دیں', useBiometric: 'فنگر پرنٹ / چہرہ استعمال کریں',
  licTitle: 'ایکٹیویشن', licDeviceId: 'آپ کی ڈیوائس آئی ڈی', licHint: 'لائسنس کی حاصل کرنے کے لیے یہ ڈیوائس آئی ڈی سافٹ ویئر فراہم کنندہ کو بھیجیں۔',
  licPaste: 'لائسنس کی', licPasteBtn: 'پیسٹ', licCopy: 'کاپی', licShare: 'شیئر', licActivate: 'ایکٹیویٹ کریں', licActivated: 'لائسنس ایکٹیویٹ ہو گیا',
  licExpiring: 'لائسنس {n} دن میں ختم ہو جائے گا۔ تجدید کے لیے فراہم کنندہ سے رابطہ کریں۔', licFormat: 'لائسنس کا فارمیٹ غلط ہے', licSignature: 'غلط لائسنس (دستخط)',
  licProject: 'یہ لائسنس BillMate کے لیے نہیں ہے', licMachine: 'یہ لائسنس کسی اور ڈیوائس کے لیے ہے', licExpired: 'لائسنس ختم ہو چکا ہے', licClock: 'ڈیوائس کی تاریخ/وقت غلط ہے، درست کریں',
  licConfig: 'ایپ بلڈ میں لائسنس کی موجود نہیں۔ ڈویلپر سے رابطہ کریں۔', licBlocked: 'یہ لائسنس بلاک کر دیا گیا ہے۔ فراہم کنندہ سے رابطہ کریں۔',
  trialBanner: 'مفت ڈیمو: {n} دن باقی', trialExpired: 'آپ کا مفت ڈیمو ختم ہو گیا ہے۔ جاری رکھنے کے لیے لائسنس کی درج کریں۔',
  trialHint: '7 دن تک تمام فیچر مفت آزمائیں۔ ڈیمو اس آلے پر صرف ایک بار استعمال ہو سکتا ہے۔', trialStart: '7 دن کا مفت ڈیمو شروع کریں',
};
/** Strings with numbers/names in them: [pattern, Urdu template using $1, $2]. */
export const PATTERNS: [RegExp, string][] = [
  [/^Bill #(.+)$/, 'بل #$1'], [/^(\d+) sold$/, '$1 فروخت'], [/^(\d+) (?:products|items)$/i, '$1 {items}'], [/^Save bill · (.+)$/, 'بل محفوظ کریں · $1'],
  [/^Change: (.+)$/, 'واپسی: $1'], [/^Tax \((.+)\)$/, 'ٹیکس ($1)'], [/^Edit (.+)$/, '$1 میں ترمیم'], [/^Add (.+)$/, '$1 شامل کریں'],
  [/^(.+) · Attachment$/, '$1 · اٹیچمنٹ'], [/^Bill #(.+) · (.+)$/, 'بل #$1 · $2'],
];
