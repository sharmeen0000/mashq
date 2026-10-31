import { describe, it, expect } from 'vitest';
import { LocalProvider } from '../assistant/LocalProvider';
import { containsSensitiveData, truncateToThreeSentences } from '../assistant/guardrails';
import { AssistantContext } from '../types/assistant';

describe('Saathi (ساتھی) Context-Aware Assistant (Phase N3)', () => {
  const provider = new LocalProvider();

  const mockContext: AssistantContext = {
    route: '/play/chatly-join-call',
    lang: 'en',
    missionId: 'chatly-join-call',
    stepIndex: 0,
    totalSteps: 5,
    stepTitle: { en: 'Open Call Link', ur: 'کال کا لنک کھولیں' },
    instruction: { en: 'Tap the blue meeting link in the message', ur: 'نیلے رنگ کے لنک پر ٹیپ کریں' },
    why: { en: 'Call links connect you directly to the family video room.', ur: 'یہ لنک فیملی ویڈیو روم سے جوڑتا ہے۔' },
    nudge: { en: 'Look inside the incoming message bubble.', ur: 'میسج کے اندر دیکھیں۔' },
    hintLevel: 0,
    learnerName: 'Mrs. Nasreen',
  };

  it('matches intent for explain_step in English, Urdu script, and Roman Urdu', async () => {
    // English
    const resEn = await provider.reply('What do I do now?', mockContext);
    expect(resEn.intent).toBe('explain_step');
    expect(resEn.text.en).toContain('Here is what to do');
    expect(resEn.text.en).toContain('Tap the blue meeting link');

    // Urdu Script
    const resUr = await provider.reply('اب کیا کرنا ہے؟', { ...mockContext, lang: 'ur' });
    expect(resUr.intent).toBe('explain_step');
    expect(resUr.text.ur).toContain('نیلے رنگ کے لنک پر ٹیپ کریں');

    // Roman Urdu
    const resRoman = await provider.reply('ab kya karun mujhe samjhayein', mockContext);
    expect(resRoman.intent).toBe('explain_step');
  });

  it('matches hint intent and offers next ladder rung without auto-completing', async () => {
    const res = await provider.reply('I am stuck, please give me a hint', mockContext);
    expect(res.intent).toBe('hint');
    expect(res.actions).toEqual([{ type: 'hint' }]);
    expect(res.text.en).toContain('Look inside the incoming message bubble');
  });

  it('matches reassure intent and offers calm soothing words against fear of breaking phone', async () => {
    const res = await provider.reply('dar lag raha hai phone kharab na ho jaye', mockContext);
    expect(res.intent).toBe('reassure');
    expect(res.actions).toEqual([{ type: 'calm' }]);
    expect(res.text.en).toContain('Take a calm breath');
    expect(res.text.ur).toContain('پرسکون سانس لیں');
  });

  it('matches word_meaning intent and looks up OTP analogy in glossary', async () => {
    const res = await provider.reply('What is an OTP?', mockContext);
    expect(res.intent).toBe('word_meaning');
    expect(res.text.en).toContain('disposable');
    expect(res.text.ur).toContain('چابی');
  });

  it('matches safety_check intent and recites the 4 Red Flags', async () => {
    const res = await provider.reply('Is this message a scam or fraud?', mockContext);
    expect(res.intent).toBe('safety_check');
    expect(res.text.en).toContain('4 Red Flags');
    expect(res.text.ur).toContain('4 سرخ نشانات');
  });

  it('strictly detects and blocks sensitive credentials (PIN, OTP, CNIC, Card numbers)', async () => {
    // PIN in text
    expect(containsSensitiveData('my pin is 1234')).toBe(true);
    expect(containsSensitiveData('mera pin 98765 hai')).toBe(true);

    // OTP with numbers
    expect(containsSensitiveData('otp 654321')).toBe(true);

    // CNIC
    expect(containsSensitiveData('42101-1234567-1')).toBe(true);

    // Card number
    expect(containsSensitiveData('4111 2222 3333 4444')).toBe(true);

    // When sensitive data sent to provider, it discards text and returns redaction warning
    const reply = await provider.reply('mera otp 456789 hai', mockContext);
    expect(reply.intent).toBe('safety_check');
    expect(reply.text.en).toContain('Mashq has safely discarded this text');
    expect(reply.text.ur).toContain('مشق نے یہ معلومات فوری طور پر مٹا دی ہیں');
  });

  it('truncates replies to at most three short sentences', () => {
    const longText = 'Sentence one. Sentence two! Sentence three? Sentence four. Sentence five.';
    const truncated = truncateToThreeSentences(longText);
    expect(truncated).toBe('Sentence one. Sentence two! Sentence three?');
  });
});
