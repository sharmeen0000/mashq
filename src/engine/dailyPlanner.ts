import { missions } from '../data/missions';
import { MissionProgress } from '../types/store';
import { Localised } from '../types/mission';

export interface DailyPlan {
  missionId: string;
  title: Localised;
  benefit: Localised;
  reason: Localised;
  estimatedMinutes: number;
  isReview: boolean;
}

export interface MemoryCheck {
  missionId: string;
  topic: Localised;
  question: Localised;
  options: {
    id: string;
    text: Localised;
    correct: boolean;
    explanation: Localised;
  }[];
}

export function getDailyPlan(progress: Record<string, MissionProgress>): DailyPlan {
  const missionList = Object.values(missions);
  const now = new Date();

  // 1. Check for Spaced Repetition candidates (completed > 2 days ago or high hint usage)
  for (const m of missionList) {
    const prog = progress[m.id];
    if (prog && prog.status === 'comfortable' && prog.lastPracticed) {
      const lastDate = new Date(prog.lastPracticed);
      const diffDays = Math.floor((now.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
      const totalHints = prog.hintsUsed.nudge + prog.hintsUsed.highlight + prog.hintsUsed.show;

      if (diffDays >= 2 || totalHints >= 2) {
        return {
          missionId: m.id,
          title: m.title,
          benefit: m.benefit,
          reason: {
            en: 'Keep your muscle memory sharp with a quick 3-minute refresher.',
            ur: 'تازہ دم رہنے کے لیے 3 منٹ کا فوری دہرائی سیشن۔',
          },
          estimatedMinutes: Math.min(4, m.minutes),
          isReview: true,
        };
      }
    }
  }

  // 2. Otherwise suggest next unattempted mission
  for (const m of missionList) {
    const prog = progress[m.id];
    if (!prog || prog.status === 'new') {
      return {
        missionId: m.id,
        title: m.title,
        benefit: m.benefit,
        reason: {
          en: 'Today’s recommended step to build everyday digital independence.',
          ur: 'ڈیجیٹل اعتماد حاصل کرنے کے لیے آج کا تجویز کردہ نیا مرحلہ۔',
        },
        estimatedMinutes: m.minutes,
        isReview: false,
      };
    }
  }

  // 3. Fallback: Default to chatly video call
  const defaultMission = missions['chatly-join-call'];
  return {
    missionId: defaultMission.id,
    title: defaultMission.title,
    benefit: defaultMission.benefit,
    reason: {
      en: 'Practice a quick call with family.',
      ur: 'خاندان سے بات چیت کی فوری مشق کریں۔',
    },
    estimatedMinutes: defaultMission.minutes,
    isReview: true,
  };
}

export function getMemoryCheckQuestion(progress: Record<string, MissionProgress>): MemoryCheck | null {
  // If bank mission completed, test OTP wisdom
  if (progress['bank-send-money']?.status === 'comfortable') {
    return {
      missionId: 'bank-send-money',
      topic: { en: 'Banking Security Check', ur: 'بینک سیکیورٹی کا فوری ٹیسٹ' },
      question: {
        en: 'A caller claiming to be your bank manager asks for the 4-digit SMS OTP code. What should you do?',
        ur: 'فون پر کوئی خود کو بینک مینیجر ظاہر کر کے آپ سے 4 ہندسوں کا ایس ایم ایس کوڈ مانگے۔ آپ کیا کریں گے؟',
      },
      options: [
        {
          id: 'hang-up',
          text: {
            en: 'Hang up immediately — genuine banks NEVER ask for secret codes.',
            ur: 'کال فورا کاٹ دیں — اصل بینک کبھی خفیہ کوڈ نہیں مانگتے۔',
          },
          correct: true,
          explanation: {
            en: 'Perfect! Real banks verify transactions in the system without asking for your secret codes.',
            ur: 'بہترین! اصل بینک سسٹم میں جانچ کرتے ہیں، آپ سے خفیہ کوڈ نہیں مانگتے۔',
          },
        },
        {
          id: 'give-code',
          text: {
            en: 'Read the code quickly so your account does not get blocked.',
            ur: 'جلدی سے کوڈ بتا دیں تاکہ اکاؤنٹ بند نہ ہو۔',
          },
          correct: false,
          explanation: {
            en: 'Never share OTP codes. Scammers use urgency to steal access.',
            ur: 'کوڈ کبھی مت بتائیں۔ دھوکے باز جلد بازی کا ڈر دکھا کر رقم نکالتے ہیں۔',
          },
        },
      ],
    };
  }

  // If scam spot mission completed, test lottery wisdom
  if (progress['scam-spot']?.status === 'comfortable') {
    return {
      missionId: 'scam-spot',
      topic: { en: 'SMS Safety Check', ur: 'ایس ایم ایس فراڈ سے بچاؤ کا ٹیسٹ' },
      question: {
        en: 'You get an SMS saying "You won 10 Lakh Rupees in a lottery". How do you handle it?',
        ur: 'آپ کو میسج آئے کہ "آپ کا 10 لاکھ کا انعام نکلا ہے"۔ آپ کیا کریں گے؟',
      },
      options: [
        {
          id: 'delete-sms',
          text: {
            en: 'Delete it — you cannot win a lottery you never entered.',
            ur: 'میسج ڈیلیٹ کر دیں — جس قرعہ اندازی میں حصہ ہی نہ لیا ہو وہ انعام نہیں ہو سکتا۔',
          },
          correct: true,
          explanation: {
            en: 'Spot on! Unsolicited prize claims are always phishing traps.',
            ur: 'شاباش! بن مانگے انعامات ہمیشہ فراڈ کا جال ہوتے ہیں۔',
          },
        },
        {
          id: 'call-back',
          text: {
            en: 'Call back the sender number to check if it is real.',
            ur: 'تسلی کرنے کے لیے اسی نمبر پر واپس کال کریں۔',
          },
          correct: false,
          explanation: {
            en: 'Calling back connects you directly to scammers who will try to trick you.',
            ur: 'واپس کال کرنے سے دھوکے باز باتوں میں الجھا لیتے ہیں۔',
          },
        },
      ],
    };
  }

  return null;
}
