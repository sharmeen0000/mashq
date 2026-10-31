import { Localised } from '../types/mission';

export interface GlossaryTerm {
  id: string;
  term: Localised;
  analogy: Localised;
  definition: Localised;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'otp',
    term: { en: 'OTP (One-Time Password)', ur: 'او ٹی پی (ایک بار کا خفیہ کوڈ)' },
    analogy: {
      en: 'Like a disposable digital key that self-destructs after 5 minutes.',
      ur: 'جیسے کسی تالے کی ایسی چابی جو صرف ایک بار کھل کر خود ختم ہو جاتی ہے۔',
    },
    definition: {
      en: 'A 4 or 6-digit number sent by SMS to prove you are really the account owner. Never tell it to anyone on the phone, even if they claim to be from your bank.',
      ur: 'یہ 4 یا 6 ہندسوں کا کوڈ ہوتا ہے جو آپ کے فون پر آتا ہے۔ یہ آپ کا نجی راز ہے، فون پر بینک مینیجر بھی مانگے تو کبھی نہ بتائیں۔',
    },
  },
  {
    id: 'link',
    term: { en: 'Link / URL', ur: 'لنک یا ویب ایڈریس' },
    analogy: {
      en: 'Like an address on an envelope that takes you straight to a house.',
      ur: 'جیسے کسی خط پر لکھا ہوا پتہ جو آپ کو سیدھا کسی مخصوص گھر لے جاتا ہے۔',
    },
    definition: {
      en: 'Blue underlined text or an address that opens a webpage or video meeting when you tap it.',
      ur: 'نیلے رنگ کا تحریری پتہ جس پر انگلی لگانے سے متعلقہ صفحہ یا ویڈیو کال کا کمرہ کھل جاتا ہے۔',
    },
  },
  {
    id: 'unmute',
    term: { en: 'Mute / Unmute', ur: 'مائیک بند / کھولنا' },
    analogy: {
      en: 'Like putting your hand over the phone mouthpiece when coughing.',
      ur: 'جیسے بات کرتے ہوئے کھانسی آئے تو فون کے مائیک پر ہاتھ رکھ لینا۔',
    },
    definition: {
      en: 'When muted (red icon with a line), others cannot hear you. Tapping it turns your microphone back on so they hear your voice clearly.',
      ur: 'جب سرخ لکیر لگی ہو تو دوسرا شخص آپ کی آواز نہیں سن سکتا۔ اس پر ٹیپ کرنے سے آواز دوبارہ کھل جاتی ہے۔',
    },
  },
  {
    id: 'permission',
    term: { en: 'Permission prompt', ur: 'اجازت کی درخواست' },
    analogy: {
      en: 'Like a guest knocking on your front door and asking "May I come in?".',
      ur: 'جیسے کوئی مہمان گھر میں داخل ہونے سے پہلے آپ سے اجازت طلب کرے۔',
    },
    definition: {
      en: 'Your phone asking whether you want to let an app use your camera or microphone. You can always say "Only this time" or "While using app".',
      ur: 'فون کی جانب سے تسلی کہ کیا آپ کیمرہ یا مائیک استعمال کرنے کی اجازت دینا چاہتے ہیں۔ آپ صرف اس بار کی اجازت دے سکتے ہیں۔',
    },
  },
  {
    id: 'browser',
    term: { en: 'Browser (Chrome, Safari)', ur: 'انٹرنیٹ براؤزر' },
    analogy: {
      en: 'Like a car that drives you across the roads of the internet.',
      ur: 'جیسے ایک گاڑی جو آپ کو انٹرنیٹ کی مختلف شاہراہوں پر لے جاتی ہے۔',
    },
    definition: {
      en: 'The app you use to read news, look up recipes, or view websites.',
      ur: 'وہ ایپ جس کے ذریعے آپ دنیا بھر کی ویب سائٹس، خبریں اور معلومات دیکھتے ہیں۔',
    },
  },
  {
    id: 'download',
    term: { en: 'Download', ur: 'ڈاؤنلوڈ (فائل محفوظ کرنا)' },
    analogy: {
      en: 'Like buying a book from the bookstore and bringing it home to keep on your shelf.',
      ur: 'جیسے دکان سے کوئی کتاب خرید کر اپنے گھر کی الماری میں رکھ لینا۔',
    },
    definition: {
      en: 'Copying a picture, bill, or file from the internet onto your own phone so you can view it anytime without internet.',
      ur: 'انٹرنیٹ سے کوئی تصویر، بل یا فائل اپنے فون کی میموری میں محفوظ کرنا تاکہ بعد میں بغیر انٹرنیٹ بھی دیکھی جا سکے۔',
    },
  },
  {
    id: 'scam',
    term: { en: 'Scam / Fraud', ur: 'دھوکہ دہی / فراڈ' },
    analogy: {
      en: 'A stranger pretending to be an officer to steal your wallet.',
      ur: 'کوئی اجنبی جو نقلی وردی پہن کر آپ سے آپ کا بٹوا مانگنے کی کوشش کرے۔',
    },
    definition: {
      en: 'A dishonest message or call that tries to rush you into sending money or sharing secret codes by creating fake fear or fake excitement.',
      ur: 'کوئی بھی مشکوک میسج یا کال جو انعام کا لالچ یا خوف دلا کر آپ سے پیسے یا خفیہ کوڈ نکلوانا چاہے۔',
    },
  },
  {
    id: 'app-store',
    term: { en: 'App Store / Play Store', ur: 'ایپ اسٹور / پلے اسٹور' },
    analogy: {
      en: 'A giant digital supermarket where you pick trusted applications for your phone.',
      ur: 'ایک محفوظ بازار جہاں سے آپ اپنے فون کے لیے تسلی بخش اور محفوظ ایپس حاصل کرتے ہیں۔',
    },
    definition: {
      en: 'The official marketplace on Android and iPhone for safely installing vetted apps.',
      ur: 'کمپنی کا آفیشل اور تصدیق شدہ پلیٹ فارم جہاں سے نئی ایپس بغیر کسی وائرس کے خطرے کے ڈالی جاتی ہیں۔',
    },
  },
  {
    id: 'cache',
    term: { en: 'Cache (Phone memory)', ur: 'عارضی میموری (کیشے)' },
    analogy: {
      en: 'A notepad on your kitchen counter where you jot today’s grocery list.',
      ur: 'باورچی خانے میں رکھی وہ چھوٹی پرچی جس پر دن بھر کی عارضی یادداشت لکھی جاتی ہے۔',
    },
    definition: {
      en: 'Temporary files apps store to load faster next time. Clearing it never deletes your photos or personal chats.',
      ur: 'فون کی عارضی معلومات جو ایپس کو تیز چلاتی ہیں۔ اسے صاف کرنے سے آپ کی تصاویر یا پیغامات ضائع نہیں ہوتے۔',
    },
  },
  {
    id: 'beneficiary',
    term: { en: 'Beneficiary (Payee)', ur: 'وصول کنندہ (جسے رقم بھیجی جائے)' },
    analogy: {
      en: 'The specific person’s name written on an envelope before you hand them money.',
      ur: 'وہ مخصوص شخص جس کا نام رقم دینے سے پہلے لفافے پر لکھا جاتا ہے۔',
    },
    definition: {
      en: 'The person or account receiving a money transfer. Always double check their name before confirming.',
      ur: 'وہ پیارا یا ادارہ جسے آپ رقم منتقل کر رہے ہیں۔ بھیجنے سے پہلے ان کے نام کی تسلی ضرور کر لیں۔',
    },
  },
];
