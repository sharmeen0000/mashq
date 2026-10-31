import { AssistantReply } from '../types/assistant';

// Guardrail 1: Detect sensitive credentials (PINs, OTPs, CNIC, card numbers, passwords)
export function containsSensitiveData(input: string): boolean {
  if (!input) return false;

  // 1. PIN or OTP: 4 to 6 continuous digits, or words like "otp is 1234"
  const otpPattern = /(?:otp|pin|code|خفیہ کوڈ|پن)[\s:=]*\d{3,6}/i;
  const rawDigitsPattern = /\b\d{4,6}\b/;

  // 2. CNIC: 13 digits or 5-7-1 format
  const cnicPattern = /\b\d{5}[- ]?\d{7}[- ]?\d{1}\b/;

  // 3. Credit Card: 15-16 continuous digits or 4x4 groups
  const cardPattern = /\b(?:\d{4}[- ]?){3}\d{4}\b/;

  // 4. Passwords
  const passwordPattern = /(?:password|passcode|پاس ورڈ)[\s:=]*\S+/i;

  return (
    otpPattern.test(input) ||
    rawDigitsPattern.test(input) ||
    cnicPattern.test(input) ||
    cardPattern.test(input) ||
    passwordPattern.test(input)
  );
}

// Redact sensitive patterns from text (CNIC, cards, OTPs, PINs)
export function redactSensitiveInfo(input: string): string {
  if (!input) return '';
  return input
    .replace(/\b\d{5}[- ]?\d{7}[- ]?\d{1}\b/g, '***-*******-*')
    .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '****-****-****-****')
    .replace(/(?:otp|pin|code|خفیہ کوڈ|پن)[\s:=]*\d{3,6}/gi, '***')
    .replace(/\b\d{4,6}\b/g, '***');
}

// Generate immediate privacy protection reply if secrets detected
export function createRedactionReply(): AssistantReply {
  return {
    intent: 'safety_check',
    text: {
      en: 'For your security, never type or speak your real PIN, OTP code, or password to anyone. Mashq has safely discarded this text. Real banks will never ask for your secret codes.',
      ur: 'آپ کے تحفظ کی خاطر، اپنا اصل او ٹی پی، پن کوڈ یا خفیہ پاس ورڈ کبھی کسی ایپ یا شخص کو نہ بتائیں۔ مشق نے یہ معلومات فوری طور پر مٹا دی ہیں۔ اصلی بینک بھی کبھی آپ سے یہ کوڈ نہیں مانگتے۔',
    },
    source: 'local_guide',
    chips: [
      {
        label: { en: 'Why banks never ask', ur: 'بینک کوڈ کیوں نہیں مانگتا؟' },
        query: 'Why do banks not ask for OTP?',
      },
      {
        label: { en: 'Continue practice', ur: 'مشق جاری رکھیں' },
        query: 'What should I do on this step?',
      },
    ],
  };
}

// Guardrail 2: Ensure answers do not exceed 3 sentences
export function truncateToThreeSentences(text: string): string {
  if (!text) return '';
  // Split on sentence terminators: period, exclamation, question mark, Urdu khatam (۔)
  const sentences = text.split(/(?<=[.!?۔])\s+/);
  if (sentences.length <= 3) {
    return text;
  }
  return sentences.slice(0, 3).join(' ');
}
