import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SafeBankSimulator from '../simulators/safebank/SafeBankSimulator';
import { Step, SimEvent } from '../types/mission';

describe('SafeBank Simulator & Banking Transfers (Phase P6)', () => {
  it('renders login screen and enters PIN via number keypad', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'bank-login',
      screen: 'login',
      title: { en: 'PIN Login', ur: 'پن لاگ ان' },
      instruction: { en: 'Enter PIN', ur: 'پن درج کریں' },
      why: { en: 'Security', ur: 'حفاظت' },
      target: 'keypad-enter-pin',
      action: 'type',
      expected: '1234',
      nudge: { en: 'Tap 1 2 3 4', ur: '1 2 3 4 دبائیں' },
    };

    render(
      <SafeBankSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    // Tap 1, 2, 3, 4
    fireEvent.click(screen.getByRole('button', { name: '1' }));
    fireEvent.click(screen.getByRole('button', { name: '2' }));
    fireEvent.click(screen.getByRole('button', { name: '3' }));
    fireEvent.click(screen.getByRole('button', { name: '4' }));

    expect(emittedEvent).toEqual({
      type: 'type',
      targetId: 'keypad-enter-pin',
      value: '1234',
    });
  });

  it('renders dashboard with balance toggle and triggers send money', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'bank-dash-send',
      screen: 'dashboard',
      title: { en: 'Dashboard', ur: 'ڈیش بورڈ' },
      instruction: { en: 'Tap Send', ur: 'بھیجیں دبائیں' },
      why: { en: 'Transfers', ur: 'رقم منتقلی' },
      target: 'dash-send-btn',
      action: 'tap',
      nudge: { en: 'Gold Send button', ur: 'سنہری بٹن' },
    };

    render(
      <SafeBankSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    expect(screen.getByText(/Rs\. 75,000\.00/i)).toBeInTheDocument();

    // Toggle eye to hide balance
    const eyeBtn = screen.getByRole('button', { name: /Hide balance/i });
    fireEvent.click(eyeBtn);
    expect(screen.getByText(/••••••••/i)).toBeInTheDocument();

    // Click Send Money
    const sendBtn = screen.getByRole('button', { name: /Send/i });
    fireEvent.click(sendBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'dash-send-btn' });
  });

  it('renders beneficiary list and selects Hamza', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'bank-pick-person',
      screen: 'beneficiary',
      title: { en: 'Pick Recipient', ur: 'وصول کنندہ' },
      instruction: { en: 'Choose Hamza', ur: 'حمزہ کو چنیں' },
      why: { en: 'Safe recipient', ur: 'محفوظ نام' },
      target: 'beneficiary-hamza',
      action: 'tap',
      nudge: { en: 'Hamza Khan', ur: 'حمزہ خان' },
    };

    render(
      <SafeBankSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const hamzaBtn = screen.getByRole('button', { name: /Hamza Khan/i });
    fireEvent.click(hamzaBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'beneficiary-hamza' });
  });

  it('renders review screen with verification details and confirms', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'bank-review-confirm',
      screen: 'review',
      title: { en: 'Review', ur: 'جائزہ لیں' },
      instruction: { en: 'Check details', ur: 'تسلی کریں' },
      why: { en: 'Mistake prevention', ur: 'غلطی سے بچاؤ' },
      target: 'review-confirm-btn',
      action: 'tap',
      nudge: { en: 'Green confirm button', ur: 'سبز بٹن' },
    };

    render(
      <SafeBankSimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    expect(screen.getByText(/Rs\. 1,000/i)).toBeInTheDocument();
    const confirmBtn = screen.getByRole('button', { name: /Confirm & Request OTP/i });
    fireEvent.click(confirmBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'review-confirm-btn' });
  });
});

