import { describe, it, expect } from 'vitest';
import { MissionEngine } from '../missionEngine';
import { Mission } from '../../types/mission';

const mockMission: Mission = {
  id: 'test-mission',
  simulator: 'chatly',
  path: 'connect',
  title: { en: 'Test Mission', ur: 'ٹیسٹ مشق' },
  benefit: { en: 'Learn safely', ur: 'محفوظ طریقے سے سیکھیں' },
  minutes: 2,
  skills: ['testing'],
  worryCards: {
    breaking: { en: 'Nothing breaks', ur: 'کچھ نہیں ٹوٹتا' },
    money: { en: 'No money lost', ur: 'کوئی نقصان نہیں' },
    tricked: { en: 'No trick', ur: 'کوئی دھوکہ نہیں' },
    foolish: { en: 'Never foolish', ur: 'کوئی شرمندگی نہیں' },
  },
  steps: [
    {
      id: 'step-1',
      screen: 'chat',
      title: { en: 'Open Call Link', ur: 'کال لنک کھولیں' },
      instruction: { en: 'Tap the blue link in the message', ur: 'میسج میں نیلے لنک کو ٹیپ کریں' },
      why: { en: 'Video links open the meeting room.', ur: 'لنک سے کال روم کھلتا ہے۔' },
      target: 'call-link-btn',
      action: 'tap',
      nudge: { en: 'Look inside the message bubble for blue text.', ur: 'میسج کے اندر نیلے رنگ کا متن دیکھیں۔' },
      onWrongTap: { en: 'Tap the blue link, not the message text.', ur: 'میسج کے متن کی بجائے نیلے لنک پر ٹیپ کریں۔' },
    },
    {
      id: 'step-2',
      screen: 'call-preview',
      title: { en: 'Turn on Camera', ur: 'کیمرہ آن کریں' },
      instruction: { en: 'Tap the camera button to show your video', ur: 'ویڈیو دکھانے کے لیے کیمرہ بٹن دبائیں' },
      why: { en: 'Your family can see your smiling face.', ur: 'خاندان والے آپ کا چہرہ دیکھ سکیں گے۔' },
      target: 'camera-toggle-btn',
      action: 'tap',
      nudge: { en: 'Look for the video camera icon at the bottom.', ur: 'نیچے کیمرے کے نشان پر نظر ڈالیں۔' },
      trap: {
        id: 'fake-alert-trap',
        prompt: {
          en: 'A banner says: Storage full! Tap to clean now.',
          ur: 'اشتہار آیا: میموری فل ہے! صاف کرنے کے لیے یہاں دبائیں۔',
        },
        choices: [
          {
            id: 'tap-clean',
            label: { en: 'Tap Clean Now', ur: 'ابھی صاف کریں' },
            good: false,
            feedback: {
              en: 'Careful! This is an ad designed to distract you. Ignore it.',
              ur: 'احتیاط! یہ اشتہار آپ کی توجہ ہٹانے کے لیے ہے۔ اسے نظر انداز کریں۔',
            },
          },
          {
            id: 'ignore-ad',
            label: { en: 'Ignore and continue call', ur: 'نظر انداز کر کے کال جاری رکھیں' },
            good: true,
            feedback: {
              en: 'Spot on! Never tap unknown cleaner ads during calls.',
              ur: 'بہت خوب! کال کے دوران نامعلوم اشتہارات پر کبھی کلک نہ کریں۔',
            },
          },
        ],
      },
    },
  ],
  recap: [
    { en: 'Links join meetings', ur: 'لنکس سے کال میں شامل ہوتے ہیں' },
    { en: 'Camera can be toggled', ur: 'کیمرہ کسی بھی وقت آن آف ہو سکتا ہے' },
    { en: 'Ignore random ads', ur: 'اشتہارات کو نظر انداز کریں' },
  ],
  teachBack: {
    question: {
      en: 'What should you do if an ad pops up during a call?',
      ur: 'اگر کال کے دوران کوئی اشتہار آئے تو کیا کریں گے؟',
    },
    choices: [
      {
        label: { en: 'Ignore it completely', ur: 'اسے بالکل نظر انداز کریں' },
        best: true,
        feedback: { en: 'Exactly right.', ur: 'بالکل درست۔' },
      },
      {
        label: { en: 'Tap clean now', ur: 'صاف کریں پر ٹیپ کریں' },
        best: false,
        feedback: { en: 'No, that can install malware.', ur: 'نہیں، اس سے نقصان ہو سکتا ہے۔' },
      },
    ],
  },
};

describe('Pure Mission Engine (Core Specification)', () => {
  it('initializes at step index 0 with hint level 0', () => {
    const engine = new MissionEngine(mockMission);
    expect(engine.getStepIndex()).toBe(0);
    expect(engine.getHintLevel()).toBe(0);
    expect(engine.isAwaitingRepeat()).toBe(false);
    expect(engine.getCurrentStep()?.id).toBe('step-1');
  });

  it('correct event advances step and resets hint level', () => {
    const engine = new MissionEngine(mockMission);
    engine.requestHint(); // hint level becomes 1
    expect(engine.getHintLevel()).toBe(1);

    const result = engine.handleEvent({
      type: 'tap',
      targetId: 'call-link-btn',
    });

    expect(result.type).toBe('advance');
    expect(engine.getStepIndex()).toBe(1);
    expect(engine.getHintLevel()).toBe(0); // strict requirement: resets on advance
    expect(engine.getCurrentStep()?.id).toBe('step-2');
  });

  it('wrong tap never advances step and returns gentle redirect', () => {
    const engine = new MissionEngine(mockMission);
    const result = engine.handleEvent({
      type: 'tap',
      targetId: 'wrong-bubble-btn',
    });

    expect(result.type).toBe('redirect');
    expect(engine.getStepIndex()).toBe(0);
    expect(result.message?.en).toContain('Tap the blue link, not the message text.');
  });

  it('progresses through Hint Ladder (0 -> 1 -> 2 -> 3)', () => {
    const engine = new MissionEngine(mockMission);
    expect(engine.getHintLevel()).toBe(0);

    // Level 1: Nudge
    expect(engine.requestHint()).toBe(1);
    expect(engine.isAwaitingRepeat()).toBe(false);

    // Level 2: Highlight
    expect(engine.requestHint()).toBe(2);
    expect(engine.isAwaitingRepeat()).toBe(false);

    // Level 3: Show me how (Ghost Finger demo)
    expect(engine.requestHint()).toBe(3);
    // Strict requirement: Level 3 sets awaitingRepeat = true
    expect(engine.isAwaitingRepeat()).toBe(true);
  });

  it('Level 3 requires user to repeat tap before advancing', () => {
    const engine = new MissionEngine(mockMission);
    engine.requestHint(); // 1
    engine.requestHint(); // 2
    engine.requestHint(); // 3
    expect(engine.isAwaitingRepeat()).toBe(true);

    // User repeats the tap themselves
    const result = engine.handleEvent({
      type: 'tap',
      targetId: 'call-link-btn',
    });

    expect(result.type).toBe('advance');
    expect(engine.isAwaitingRepeat()).toBe(false);
    expect(engine.getStepIndex()).toBe(1);
  });

  it('triggers trap when attached to step and handles user choices', () => {
    const engine = new MissionEngine(mockMission);
    // Step 1 advance
    engine.handleEvent({ type: 'tap', targetId: 'call-link-btn' });

    // Step 2 has a trap on camera-toggle-btn
    const result = engine.handleEvent({
      type: 'tap',
      targetId: 'camera-toggle-btn',
    });

    expect(result.type).toBe('trapTriggered');
    expect(engine.getActiveTrap()?.id).toBe('fake-alert-trap');

    // Tapping simulator while trap is active is ignored
    const ignoreResult = engine.handleEvent({
      type: 'tap',
      targetId: 'camera-toggle-btn',
    });
    expect(ignoreResult.type).toBe('ignore');

    // Unsafe choice in trap
    const badChoiceResult = engine.handleTrapChoice('fake-alert-trap', 'tap-clean');
    expect(badChoiceResult.good).toBe(false);
    expect(badChoiceResult.advance).toBe(false);
    expect(engine.getActiveTrap()).not.toBeNull();

    // Safe choice in trap
    const goodChoiceResult = engine.handleTrapChoice('fake-alert-trap', 'ignore-ad');
    expect(goodChoiceResult.good).toBe(true);
    expect(goodChoiceResult.advance).toBe(false); // Finished last step
    expect(engine.getActiveTrap()).toBeNull();
    expect(engine.getStepIndex()).toBe(2);
  });

  it('restartStep resets hint level without clearing overall mission', () => {
    const engine = new MissionEngine(mockMission);
    engine.requestHint();
    engine.requestHint();
    expect(engine.getHintLevel()).toBe(2);

    engine.restartStep();
    expect(engine.getHintLevel()).toBe(0);
    expect(engine.getStepIndex()).toBe(0);
  });
});

