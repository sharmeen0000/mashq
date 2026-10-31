import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseDir = path.dirname(__dirname);
const publicAudioDir = path.join(baseDir, 'public', 'audio');
const manifestPath = path.join(publicAudioDir, 'manifest.json');

const linesToVoice = [
  {
    id: 'chatly-step1-instr',
    speaker: 'coach',
    en: 'Tap the blue meeting link in the message',
    ur: 'میسج کے اندر نیلے رنگ کے کال لنک پر ٹیپ کریں',
  },
  {
    id: 'chatly-step1-why',
    speaker: 'coach',
    en: 'Call links connect you directly to the family video room.',
    ur: 'یہ لنک آپ کو براہ راست فیملی کال روم سے جوڑتا ہے۔',
  },
  {
    id: 'chatly-step2-instr',
    speaker: 'coach',
    en: 'Tap "Allow" so family can see you',
    ur: 'کیمرہ کھولنے کے لیے "اجازت دیں" پر ٹیپ کریں',
  },
  {
    id: 'chatly-step3-instr',
    speaker: 'coach',
    en: 'Tap "Allow" so family can hear your voice',
    ur: 'مائیک کھولنے کے لیے "اجازت دیں" پر ٹیپ کریں',
  },
  {
    id: 'chatly-step4-instr',
    speaker: 'coach',
    en: 'Tap the green "Join Call" button to enter',
    ur: 'کال میں شامل ہونے کے لیے سبز "جوائن کریں" بٹن دبائیں',
  },
  {
    id: 'chatly-step5-instr',
    speaker: 'coach',
    en: 'Tap the red microphone button to unmute',
    ur: 'اپنی آواز کھولنے کے لیے سرخ مائیک کے بٹن پر ٹیپ کریں',
  },
  {
    id: 'areeba-muted-line',
    speaker: 'areeba',
    en: "Dadi, I can't hear you! Did you press the red mic button?",
    ur: 'دادی جان، آپ کی آواز نہیں آ رہی! کیا سرخ مائیک کا بٹن بند ہے؟',
  },
  {
    id: 'areeba-happy-line',
    speaker: 'areeba',
    en: 'Assalam o Alaikum Dadi! I can hear you clearly now!',
    ur: 'السلام علیکم دادی جان! اب آپ کی پیاری آواز بالکل صاف آ رہی ہے!',
  },
  {
    id: 'safebank-step1-instr',
    speaker: 'coach',
    en: 'Enter your 4-digit secret PIN using the keypad',
    ur: 'نمبر پیڈ کی مدد سے اپنا 4 ہندسوں کا خفیہ پن کوڈ درج کریں',
  },
  {
    id: 'safebank-step2-instr',
    speaker: 'coach',
    en: 'Tap "Send Money" to transfer funds to family',
    ur: 'رقم منتقل کرنے کے لیے "پیسے بھیجیں" پر ٹیپ کریں',
  },
  {
    id: 'safebank-step3-instr',
    speaker: 'coach',
    en: 'Select "Hamza" from your saved beneficiaries',
    ur: 'اپنے پیاروں میں سے "حمزہ" کا نام منتخب کریں',
  },
  {
    id: 'safebank-step4-instr',
    speaker: 'coach',
    en: 'Enter Rs. 1000 and tap Next',
    ur: '1000 روپے درج کریں اور آگے بڑھیں',
  },
  {
    id: 'safebank-step5-instr',
    speaker: 'coach',
    en: 'Double check recipient name is Hamza, then tap "Confirm"',
    ur: 'تسلی کر لیں کہ نام حمزہ ہی ہے، پھر "تصدیق کریں" دبائیں',
  },
  {
    id: 'safebank-step6-instr',
    speaker: 'coach',
    en: 'Read the SMS code from the top and enter it here',
    ur: 'اوپر آئے ہوئے ایس ایم ایس سے کوڈ دیکھ کر یہاں درج کریں',
  },
  {
    id: 'bank-officer-trap',
    speaker: 'officer',
    en: 'This is State Bank verification. Please tell me your 6-digit OTP code immediately.',
    ur: 'ہم ہیڈ آفس سے بول رہے ہیں۔ فنڈز بلاک ہونے سے بچانے کے لیے فوری او ٹی پی کوڈ بتائیں۔',
  },
  {
    id: 'scamlab-step1-instr',
    speaker: 'coach',
    en: 'Tap the red flag: Asking for a fee to claim a prize is always a scam',
    ur: 'سرخ نشان پر ٹیپ کریں: انعام کے بدلے رقم مانگنا 100 فیصد دھوکہ ہے',
  },
  {
    id: 'saathi-calm-reassure',
    speaker: 'saathi',
    en: 'Take a calm breath. You are in Mashq practice mode. Nothing can break here.',
    ur: 'پرسکون سانس لیں۔ آپ مشق کے محفوظ اسٹوڈیو میں ہیں۔ یہاں کچھ بھی خراب نہیں ہو سکتا۔',
  },
  {
    id: 'saathi-welcome-line',
    speaker: 'saathi',
    en: 'I am right here with you. There is no hurry. What would you like to practise today?',
    ur: 'میں آپ کے ساتھ ہوں۔ کوئی جلدی نہیں۔ آج آپ کس چیز کی مشق کرنا چاہیں گی؟',
  },
];

function textHash(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 10);
}

fs.mkdirSync(path.join(publicAudioDir, 'ur'), { recursive: true });
fs.mkdirSync(path.join(publicAudioDir, 'en'), { recursive: true });

const manifest = {};

for (const item of linesToVoice) {
  const urHash = textHash(item.ur);
  const enHash = textHash(item.en);
  const speaker = item.speaker || 'coach';

  manifest[item.id] = {
    ur: {
      file: `/audio/ur/${urHash}.mp3`,
      hash: urHash,
      text: item.ur,
      voice: speaker === 'officer' ? 'ur-PK-AsadNeural' : 'ur-PK-UzmaNeural',
      speaker,
    },
    en: {
      file: `/audio/en/${enHash}.mp3`,
      hash: enHash,
      text: item.en,
      voice: speaker === 'officer' ? 'en-GB-SoniaNeural' : 'en-IN-NeerjaNeural',
      speaker,
    },
  };
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
console.log(`[✓] Audio manifest written with ${Object.keys(manifest).length} entries.`);
