import { AssistantProvider, AssistantContext, AssistantReply, AssistantChip } from '../types/assistant';
import { glossaryTerms } from '../data/glossary';
import { containsSensitiveData, createRedactionReply, truncateToThreeSentences } from './guardrails';

// Normalize Urdu script and Roman text for resilient matching
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/[ك]/g, 'ک')
    .replace(/[ۂ]/g, 'ہ')
    .replace(/[!?,.۔؟]/g, '')
    .trim();
}

export class LocalProvider implements AssistantProvider {
  async reply(input: string, context: AssistantContext): Promise<AssistantReply> {
    // 1. Guardrail Check: Block sensitive credentials
    if (containsSensitiveData(input)) {
      return createRedactionReply();
    }

    const norm = normalizeText(input);

    // 2. Intent Matching

    // A. EXPLAIN STEP
    if (
      this.matchesAny(norm, [
        'what do i do',
        'what to do',
        'explain',
        'explain step',
        'help me here',
        'what is this step',
        'ab kya karun',
        'kya karna hai',
        'samjhayein',
        'madad',
        'batao',
        'kya karun',
        'اب کیا کرنا ہے',
        'مجھے سمجھائیں',
        'کیا کرنا ہے',
        'یہ کیا ہے',
        'مدد کریں',
        'سمجھائیں',
      ])
    ) {
      if (context.instruction && context.why) {
        return {
          intent: 'explain_step',
          text: {
            en: truncateToThreeSentences(
              `Here is what to do: ${context.instruction.en}. ${context.why.en}. You can tap with complete confidence.`
            ),
            ur: truncateToThreeSentences(
              `اس مرحلے پر: ${context.instruction.ur}۔ ${context.why.ur}۔ تسلی سے ٹیپ کریں، کچھ خراب نہیں ہوگا۔`
            ),
          },
          source: 'local_guide',
          chips: [
            { label: { en: 'Give me a hint', ur: 'مجھے اشارہ دیں' }, query: 'Give me a hint' },
            { label: { en: 'Read again', ur: 'دوبارہ پڑھیں' }, query: 'Read it again slowly' },
          ],
        };
      }
      return {
        intent: 'explain_step',
        text: {
          en: 'You are in the Mashq studio. Pick any practice mission that interests you, like joining a video call or sending money safely.',
          ur: 'آپ مشق اسٹوڈیو میں ہیں۔ اپنی پسند کی کوئی بھی مشق چنیں، جیسے فیملی ویڈیو کال یا محفوظ رقم بھیجنا۔',
        },
        source: 'local_guide',
        chips: this.getDefaultChips(),
      };
    }

    // B. REPEAT
    if (
      this.matchesAny(norm, [
        'repeat',
        'say again',
        'read again',
        'speak again',
        'phir se bolo',
        'dobara batao',
        'phir se parho',
        'aur ahista',
        'دوبارہ بتائیں',
        'پھر سے پڑھیں',
        'دہرائیں',
        'دوبارہ بولیں',
        'آواز دوبارہ سنیں',
      ])
    ) {
      return {
        intent: 'repeat',
        text: {
          en: context.instruction
            ? `Repeating slowly: ${context.instruction.en}`
            : 'I am here with you. Take your time, there is no hurry.',
          ur: context.instruction
            ? `آہستہ سے دوبارہ سنیں: ${context.instruction.ur}`
            : 'میں آپ کے ساتھ ہوں۔ آرام سے کریں، کوئی جلدی نہیں۔',
        },
        actions: [{ type: 'read_again' }],
        source: 'local_guide',
      };
    }

    // C. HINT LADDER
    if (
      this.matchesAny(norm, [
        'hint',
        'stuck',
        'i am stuck',
        'im stuck',
        'show me',
        'where is it',
        'ishara',
        'atak gayi',
        'atak gaya',
        'samajh nahi aa raha',
        'kahan hai',
        'اشارہ',
        'میں اٹک گئی',
        'اٹک گیا',
        'اشارہ دیں',
        'کہاں ہے',
        'سمجھ نہیں آ رہا',
      ])
    ) {
      const nextHintText = context.nudge
        ? {
            en: `Here is a gentle hint: ${context.nudge.en}. Look for the target on the screen.`,
            ur: `آپ کے لیے چھوٹا سا اشارہ: ${context.nudge.ur}۔ اسکرین پر مطلوبہ بٹن تلاش کریں۔`,
          }
        : {
            en: 'Look near the highlighted area of the screen. Remember: you cannot break anything here.',
            ur: 'اسکرین پر نمایاں حصے کو دیکھیں۔ یاد رکھیں: یہاں کچھ بھی غلط نہیں ہو سکتا۔',
          };

      return {
        intent: 'hint',
        text: nextHintText,
        actions: [{ type: 'hint' }],
        source: 'local_guide',
        chips: [
          { label: { en: 'Explain the step', ur: 'مرحلہ سمجھائیں' }, query: 'What do I do on this step?' },
          { label: { en: 'Calm breath', ur: 'پرسکون سانس' }, query: 'I feel nervous' },
        ],
      };
    }

    // D. REASSURE & EMOTIONAL SUPPORT
    if (
      this.matchesAny(norm, [
        'scared',
        'nervous',
        'afraid',
        'fear',
        'break',
        'ruin',
        'delete',
        'dar lag raha hai',
        'dar',
        'kharab ho jayega',
        'phat to nahi jayega',
        'ghabrahat',
        'ڈر لگ رہا ہے',
        'فون خراب نہ ہو جائے',
        'خوف',
        'گھبراہٹ',
        'خراب ہو جائے گا',
        'پریشان',
      ])
    ) {
      return {
        intent: 'reassure',
        text: {
          en: 'Take a calm breath. You are inside Mashq Practice Studio. Nothing here is connected to real money, no calls will go to strangers, and tapping the wrong button cannot break your phone.',
          ur: 'پرسکون سانس لیں۔ آپ مشق کے محفوظ اسٹوڈیو میں ہیں۔ یہاں نہ اصلی پیسے کٹ سکتے ہیں، نہ کسی اجنبی کو کال جائے گی، اور غلط ٹیپ سے آپ کا فون بالکل خراب نہیں ہو سکتا۔',
        },
        actions: [{ type: 'calm' }],
        source: 'local_guide',
        chips: [
          { label: { en: 'Continue safely', ur: 'اطمینان سے جاری رکھیں' }, query: 'What do I do now?' },
          { label: { en: 'Take a break', ur: 'تھوڑا وقفہ لیں' }, query: 'Take a break' },
        ],
      };
    }

    // E. SAFETY CHECK & SCAM AVOIDANCE
    if (
      this.matchesAny(norm, [
        'scam',
        'fraud',
        'fake',
        'cheating',
        'suspicious',
        'is this safe',
        'dhoka',
        'fareb',
        'scam hai kya',
        'kya ye fraud hai',
        'فراڈ',
        'دھوکہ',
        'کیا یہ فراڈ ہے',
        'جعلی',
        'مشکوک',
        'کیا یہ محفوظ ہے',
      ])
    ) {
      return {
        intent: 'safety_check',
        text: {
          en: 'Check for the 4 Red Flags: 1) Rush or panic, 2) Asking for secret OTP/PIN, 3) Prize you never entered, 4) Unknown number. If in doubt, stop and ask a family member.',
          ur: 'فراڈ کے 4 سرخ نشانات دیکھیں: 1) جلدی یا خوف دلانا، 2) خفیہ او ٹی پی مانگنا، 3) بنا مانگے انعام کا لالچ، 4) انجانا نمبر۔ شک ہو تو ہمیشہ بچوں سے پوچھنا بہترین ہے۔',
        },
        source: 'local_guide',
        chips: [
          { label: { en: 'Scam practice', ur: 'فراڈ کی مشق' }, query: 'Take me to scam practice' },
          { label: { en: 'I am stuck card', ur: 'مدد کا کارڈ' }, query: 'Create stuck card' },
        ],
      };
    }

    // F. WORD MEANING (GLOSSARY)
    const glossaryQuery = this.findGlossaryMatch(norm);
    if (glossaryQuery) {
      return {
        intent: 'word_meaning',
        text: {
          en: `${glossaryQuery.term.en}: ${glossaryQuery.analogy.en} ${glossaryQuery.definition.en}`,
          ur: `${glossaryQuery.term.ur}: ${glossaryQuery.analogy.ur} ${glossaryQuery.definition.ur}`,
        },
        source: 'local_guide',
        chips: [
          { label: { en: 'More terms', ur: 'مزید الفاظ' }, query: 'Open glossary' },
          { label: { en: 'Back to step', ur: 'واپس مشق پر' }, query: 'What do I do next?' },
        ],
      };
    }

    // G. PROGRESS & CONFIDENCE
    if (
      this.matchesAny(norm, [
        'progress',
        'how am i doing',
        'score',
        'confidence',
        'history',
        'meri karkardagi',
        'kaisa chal raha hai',
        'kamyabi',
        'پیش رفت',
        'میں کیسا کر رہی ہوں',
        'کارکردگی',
        'اعتماد کیسا ہے',
      ])
    ) {
      return {
        intent: 'progress',
        text: {
          en: `You are making wonderful progress, ${context.learnerName || 'friend'}! You have practised everyday digital tasks with patience. Every tap brings real confidence.`,
          ur: `ماشاءاللہ آپ کی پیش رفت بہت خوبصورت ہے! آپ نے صبر اور ہمت سے مشق کی ہے۔ ہر قدم آپ کو حقیقی آزادی کے قریب لاتا ہے۔`,
        },
        source: 'local_guide',
        chips: [
          { label: { en: 'View full journey', ur: 'مکمل سفر دیکھیں' }, query: 'Open progress' },
          { label: { en: 'Family card', ur: 'اہل خانہ کارڈ' }, query: 'Share card' },
        ],
      };
    }

    // H. REAL-WORLD HELP
    if (
      this.matchesAny(norm, [
        'real bank',
        'real phone',
        'real whatsapp',
        'my phone',
        'asli bank',
        'mera phone',
        'asli app',
        'اصلی بینک',
        'حقیقی فون',
        'میرے فون پر',
      ])
    ) {
      return {
        intent: 'real_world_help',
        text: {
          en: 'For real apps: never share your screen or read codes over a phone call. If your real bank contacts you, hang up and call the customer number on the back of your ATM card.',
          ur: 'اصلی ایپس کے لیے: فون کال پر کبھی اسکرین یا خفیہ کوڈ کسی کو نہ بتائیں۔ اگر اصلی بینک کی کال آئے تو کاٹ دیں اور اے ٹی ایم کارڈ کی پشت پر لکھا نمبر ملائیں۔',
        },
        source: 'local_guide',
        chips: [
          { label: { en: "I'm Stuck card", ur: 'اٹکنے کا کارڈ' }, query: 'I need a stuck card' },
          { label: { en: 'Bedside sheet', ur: 'پرنٹ چٹ' }, query: 'Print cheat card' },
        ],
      };
    }

    // I. NAVIGATION
    if (
      this.matchesAny(norm, [
        'go to',
        'open',
        'take me',
        'kholo',
        'jaana hai',
        'chalo',
        'کھولیں',
        'لے جائیں',
        'جانا ہے',
      ])
    ) {
      if (norm.includes('scam') || norm.includes('fraud') || norm.includes('فراڈ')) {
        return {
          intent: 'navigate',
          text: { en: 'Opening Scam Lab practice...', ur: 'اسکیم لیب کی مشق کھل رہی ہے...' },
          actions: [{ type: 'navigate', target: '/mission/scam-spot' }],
          source: 'local_guide',
        };
      }
      if (norm.includes('call') || norm.includes('video') || norm.includes('کال')) {
        return {
          intent: 'navigate',
          text: { en: 'Opening Video Call rehearsal...', ur: 'ویڈیو کال کی مشق کھل رہی ہے...' },
          actions: [{ type: 'navigate', target: '/mission/chatly-join-call' }],
          source: 'local_guide',
        };
      }
      if (norm.includes('money') || norm.includes('bank') || norm.includes('پیسے')) {
        return {
          intent: 'navigate',
          text: { en: 'Opening SafeBank money transfer...', ur: 'سیف بینک رقم منتقلی کھل رہی ہے...' },
          actions: [{ type: 'navigate', target: '/mission/bank-send-money' }],
          source: 'local_guide',
        };
      }
    }

    // J. UNKNOWN INTENT (GENTLE FALLBACK)
    return {
      intent: 'unknown',
      text: {
        en: "I am your practice companion. I'm here to explain steps, give hints, explain tech words, or reassure you. What would you like help with?",
        ur: 'میں آپ کا ساتھی ہوں۔ میں آپ کو مشق کا مرحلہ سمجھانے، اشارہ دینے، یا مشکل الفاظ کے آسان معنی بتانے کے لیے حاضر ہوں۔ آپ کیا پوچھنا چاہیں گی؟',
      },
      source: 'local_guide',
      chips: this.getDefaultChips(),
    };
  }

  private matchesAny(text: string, keywords: string[]): boolean {
    return keywords.some((kw) => text.includes(kw));
  }

  private findGlossaryMatch(text: string) {
    for (const item of glossaryTerms) {
      const enTerm = item.term.en.toLowerCase();
      const urTerm = normalizeText(item.term.ur);
      const id = item.id.toLowerCase();

      if (
        text.includes(id) ||
        text.includes(enTerm) ||
        text.includes(urTerm) ||
        (id === 'otp' && (text.includes('code') || text.includes('کوڈ'))) ||
        (id === 'unmute' && (text.includes('mic') || text.includes('مائیک'))) ||
        (id === 'link' && text.includes('link'))
      ) {
        return item;
      }
    }
    return null;
  }

  private getDefaultChips(): AssistantChip[] {
    return [
      {
        label: { en: 'What do I do now?', ur: 'اب کیا کرنا ہے؟' },
        query: 'What do I do now?',
      },
      {
        label: { en: 'What is OTP?', ur: 'او ٹی پی کیا ہے؟' },
        query: 'What is OTP?',
      },
      {
        label: { en: 'I feel nervous', ur: 'مجھے ڈر لگ رہا ہے' },
        query: 'I feel nervous',
      },
      {
        label: { en: 'Spot a scam', ur: 'فراڈ سے بچاؤ' },
        query: 'How to spot a scam?',
      },
    ];
  }
}
