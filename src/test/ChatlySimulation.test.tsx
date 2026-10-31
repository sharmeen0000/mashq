import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ChatlySimulator from '../simulators/chatly/ChatlySimulator';
import { Step, SimEvent } from '../types/mission';

describe('Chatly Simulator & Reactive Characters (Phase P5)', () => {
  it('renders chat view with the call link and triggers event on tap', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'step-open-link',
      screen: 'chat',
      title: { en: 'Open Link', ur: 'لنک کھولیں' },
      instruction: { en: 'Tap link', ur: 'لنک دبائیں' },
      why: { en: 'Joins call', ur: 'کال میں جاتے ہیں' },
      target: 'chat-call-link',
      action: 'tap',
      nudge: { en: 'Look inside message', ur: 'میسج میں دیکھیں' },
    };

    render(
      <ChatlySimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const linkBtn = screen.getByRole('button', { name: /chatly\.call\/family-reunion/i });
    expect(linkBtn).toBeInTheDocument();

    fireEvent.click(linkBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'chat-call-link' });
  });

  it('renders camera permission prompt and emits allow event', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'step-allow-camera',
      screen: 'permission-camera',
      title: { en: 'Allow Camera', ur: 'کیمرے کی اجازت' },
      instruction: { en: 'Tap Allow', ur: 'اجازت دیں' },
      why: { en: 'Video access', ur: 'ویڈیو کے لیے' },
      target: 'perm-camera-allow',
      action: 'tap',
      nudge: { en: 'Top button', ur: 'اوپر والا بٹن' },
    };

    render(
      <ChatlySimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const allowBtn = screen.getByRole('button', { name: /While using the app/i });
    fireEvent.click(allowBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'perm-camera-allow' });
  });

  it('renders pre-join preview and allows joining the call', () => {
    let emittedEvent: SimEvent | null = null;
    const step: Step = {
      id: 'step-join-btn',
      screen: 'preview',
      title: { en: 'Join Call', ur: 'کال میں شامل ہوں' },
      instruction: { en: 'Tap Join', ur: 'جوائن کریں' },
      why: { en: 'Connects room', ur: 'روم سے جڑتا ہے' },
      target: 'preview-join-btn',
      action: 'tap',
      nudge: { en: 'Big green button', ur: 'بڑا سبز بٹن' },
    };

    render(
      <ChatlySimulator
        currentStep={step}
        onEvent={(evt) => {
          emittedEvent = evt;
        }}
      />
    );

    const joinBtn = screen.getByRole('button', { name: /Join Call/i });
    fireEvent.click(joinBtn);
    expect(emittedEvent).toEqual({ type: 'tap', targetId: 'preview-join-btn' });
  });

  it('renders active in-call screen with reactive Areeba speech', () => {
    let lastEvent: SimEvent | null = null;
    const step: Step = {
      id: 'step-unmute-mic',
      screen: 'incall',
      title: { en: 'Unmute', ur: 'ان میوٹ' },
      instruction: { en: 'Tap mic', ur: 'مائیک دبائیں' },
      why: { en: 'They hear you', ur: 'وہ سن سکیں' },
      target: 'call-mic-btn',
      action: 'tap',
      nudge: { en: 'Mic icon', ur: 'مائیک کا نشان' },
    };

    render(
      <ChatlySimulator
        currentStep={step}
        onEvent={(evt) => {
          lastEvent = evt;
        }}
      />
    );

    // Initial state: mic is muted, Areeba says she cannot hear yet
    expect(screen.getByText(/cannot hear you yet/i)).toBeInTheDocument();

    const micBtn = screen.getByRole('button', { name: /Unmute microphone/i });
    fireEvent.click(micBtn);

    expect(lastEvent).toEqual({ type: 'tap', targetId: 'call-mic-btn' });
  });
});

