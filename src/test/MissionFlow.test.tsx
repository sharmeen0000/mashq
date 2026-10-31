import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CoachPanel from '../components/mission/CoachPanel';
import ConfidenceCheck from '../components/mission/ConfidenceCheck';
import TeachBack from '../components/mission/TeachBack';
import { Step, TeachBack as TeachBackType } from '../types/mission';

const mockStep: Step = {
  id: 'step-1',
  screen: 'chat',
  title: { en: 'Test Title', ur: 'ٹیسٹ عنوان' },
  instruction: { en: 'Tap the blue button', ur: 'نیلے بٹن پر ٹیپ کریں' },
  why: { en: 'Because it opens the call room.', ur: 'کیونکہ یہ روم کھولتا ہے۔' },
  target: 'blue-btn',
  action: 'tap',
  nudge: { en: 'Look near the bottom.', ur: 'نیچے کی طرف دیکھیں۔' },
};

const mockTeachBack: TeachBackType = {
  question: { en: 'What is the first step?', ur: 'پہلا قدم کیا ہے؟' },
  choices: [
    {
      label: { en: 'Check the recipient name', ur: 'نام کی تصدیق کریں' },
      best: true,
      feedback: { en: 'Excellent advice!', ur: 'بہترین مشورہ!' },
    },
    {
      label: { en: 'Hurry up', ur: 'جلدی کریں' },
      best: false,
      feedback: { en: 'Never hurry with money.', ur: 'پیسوں میں جلدی نہ کریں۔' },
    },
  ],
};

describe('Mission Components & Flow Verification (Phase P3)', () => {
  it('renders CoachPanel with instruction and hint button', () => {
    let hintRequested = false;
    render(
      <CoachPanel
        step={mockStep}
        stepIndex={0}
        totalSteps={3}
        hintLevel={0}
        awaitingRepeat={false}
        onRequestHint={() => {
          hintRequested = true;
        }}
        onRestartStep={() => {}}
        onSelectTrapChoice={() => {}}
      />
    );

    expect(screen.getByText(/Tap the blue button/i)).toBeInTheDocument();
    const hintBtn = screen.getByRole('button', { name: /Give me a nudge/i });
    expect(hintBtn).toBeInTheDocument();

    fireEvent.click(hintBtn);
    expect(hintRequested).toBe(true);
  });

  it('renders CoachPanel with clue when hint level is 1', () => {
    render(
      <CoachPanel
        step={mockStep}
        stepIndex={0}
        totalSteps={3}
        hintLevel={1}
        awaitingRepeat={false}
        onRequestHint={() => {}}
        onRestartStep={() => {}}
        onSelectTrapChoice={() => {}}
      />
    );

    expect(screen.getByText(/Look near the bottom/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Show me where/i })).toBeInTheDocument();
  });

  it('renders ConfidenceCheck 5-face scale', () => {
    let selectedVal: number | null = null;
    render(
      <ConfidenceCheck
        value={2}
        onChange={(val) => {
          selectedVal = val;
        }}
      />
    );

    const faceRadio = screen.getByRole('radio', { name: /Confident/i });
    fireEvent.click(faceRadio);
    expect(selectedVal).toBe(5);
  });

  it('renders TeachBack choices and displays feedback upon selection', () => {
    render(<TeachBack teachBack={mockTeachBack} />);

    expect(screen.getByText(/What is the first step/i)).toBeInTheDocument();
    const bestChoice = screen.getByRole('button', { name: /Check the recipient name/i });
    fireEvent.click(bestChoice);

    expect(screen.getByText(/Excellent advice!/i)).toBeInTheDocument();
  });
});
