import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ScamLabSimulator from '../simulators/scamlab/ScamLabSimulator';
import { Step, SimEvent } from '../types/mission';

describe('Scam Lab Multi-Vector Simulator (Phase P7)', () => {
  it('renders lottery SMS and triggers flag event on fee request', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'scam-sms-lottery',
      screen: 'sms-lottery',
      title: { en: 'Spot Fake Prize', ur: 'جعلی انعام' },
      instruction: { en: 'Flag fee request', ur: 'فیس پر نشان لگائیں' },
      why: { en: 'Lottery trap', ur: 'فراڈ' },
      target: 'flag-fee-request',
      action: 'flag',
      nudge: { en: 'Look for Rs 5000 fee', ur: '5000 فیس' },
    };

    render(
      <ScamLabSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const flagTarget = screen.getByText(/Send Rs\. 5,000 processing fee/i);
    expect(flagTarget).toBeInTheDocument();

    fireEvent.click(flagTarget);
    expect(emittedEvent).toEqual({
      type: 'flag',
      targetId: 'flag-fee-request',
    });
  });

  it('renders Ask Family praise message', () => {
    const step: Step = {
      id: 'scam-sms-lottery',
      screen: 'sms-lottery',
      title: { en: 'Spot Fake Prize', ur: 'جعلی انعام' },
      instruction: { en: 'Flag fee request', ur: 'فیس پر نشان لگائیں' },
      why: { en: 'Lottery trap', ur: 'فراڈ' },
      target: 'flag-fee-request',
      action: 'flag',
      nudge: { en: 'Look for Rs 5000 fee', ur: '5000 فیس' },
    };

    render(<ScamLabSimulator currentStep={step} onEvent={() => {}} />);

    const askFamilyBtn = screen.getByRole('button', { name: /Ask Family/i });
    fireEvent.click(askFamilyBtn);

    expect(screen.getByText(/Showing suspicious messages to your children/i)).toBeInTheDocument();
  });

  it('renders SIM deactivation urgency threat and flags it', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'scam-sms-urgency',
      screen: 'sms-cnic',
      title: { en: 'Spot Urgency', ur: 'جلد بازی پہچانیں' },
      instruction: { en: 'Flag urgency', ur: 'دھمکی پر نشان لگائیں' },
      why: { en: 'Pressure tactic', ur: 'دباؤ' },
      target: 'flag-urgency-threat',
      action: 'flag',
      nudge: { en: 'SIM deactivated in 2 hours', ur: '2 گھنٹے' },
    };

    render(
      <ScamLabSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const urgencyTarget = screen.getByText(/DEACTIVATED in 2 hours/i);
    fireEvent.click(urgencyTarget);

    expect(emittedEvent).toEqual({
      type: 'flag',
      targetId: 'flag-urgency-threat',
    });
  });

  it('renders genuine parcel notice and recognizes safety', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'scam-genuine-notice',
      screen: 'sms-parcel',
      title: { en: 'Recognize Genuine', ur: 'اصلی پہچانیں' },
      instruction: { en: 'Tap genuine', ur: 'اصلی دبائیں' },
      why: { en: 'Informational only', ur: 'صرف معلومات' },
      target: 'flag-genuine-btn',
      action: 'tap',
      nudge: { en: 'Genuine button', ur: 'اصلی بٹن' },
    };

    render(
      <ScamLabSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const genuineBtn = screen.getByRole('button', { name: /Genuine Notice — No Link or Money Asked/i });
    fireEvent.click(genuineBtn);

    expect(emittedEvent).toEqual({
      type: 'tap',
      targetId: 'flag-genuine-btn',
    });
  });
});

