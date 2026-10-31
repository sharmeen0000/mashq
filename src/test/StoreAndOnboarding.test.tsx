import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useStore } from '../store/useStore';
import Welcome from '../routes/Welcome';
import Settings from '../routes/Settings';

describe('Store, i18n & Onboarding Flow (Phase P2)', () => {
  beforeEach(() => {
    useStore.getState().resetAll();
  });

  it('initializes with default settings', () => {
    const { settings } = useStore.getState();
    expect(settings.lang).toBe('en');
    expect(settings.textSize).toBe('normal');
    expect(settings.onboarded).toBe(false);
  });

  it('updates language and document direction', () => {
    useStore.getState().setLang('ur');
    expect(useStore.getState().settings.lang).toBe('ur');
    expect(document.documentElement.lang).toBe('ur');
    expect(document.documentElement.dir).toBe('rtl');

    useStore.getState().setLang('en');
    expect(useStore.getState().settings.lang).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('records confidence before and after a mission', () => {
    useStore.getState().recordConfidenceBefore('chatly-join-call', 2);
    expect(useStore.getState().progress['chatly-join-call']?.confidenceBefore).toBe(2);
    expect(useStore.getState().progress['chatly-join-call']?.status).toBe('practising');

    useStore.getState().recordConfidenceAfter('chatly-join-call', 5);
    expect(useStore.getState().progress['chatly-join-call']?.confidenceAfter).toBe(5);
    expect(useStore.getState().progress['chatly-join-call']?.status).toBe('comfortable');
    expect(useStore.getState().progress['chatly-join-call']?.attempts).toBe(1);
  });

  it('records hint usage incrementally', () => {
    useStore.getState().recordHintUsed('bank-send-money', 1);
    useStore.getState().recordHintUsed('bank-send-money', 2);
    useStore.getState().recordHintUsed('bank-send-money', 3);

    const hints = useStore.getState().progress['bank-send-money']?.hintsUsed;
    expect(hints?.nudge).toBe(1);
    expect(hints?.highlight).toBe(1);
    expect(hints?.show).toBe(1);
  });

  it('renders Welcome onboarding flow step 1', () => {
    render(
      <BrowserRouter>
        <Welcome />
      </BrowserRouter>
    );

    expect(screen.getByRole('heading', { name: /Choose your language/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /English/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /اردو/i })).toBeInTheDocument();
  });

  it('advances through onboarding steps via Continue button', () => {
    render(
      <BrowserRouter>
        <Welcome />
      </BrowserRouter>
    );

    const continueBtn = screen.getByRole('button', { name: /Continue/i });
    fireEvent.click(continueBtn);

    // Step 2: Voice Guide
    expect(screen.getByRole('heading', { name: /read aloud/i })).toBeInTheDocument();
  });

  it('skips onboarding and sets onboarded to true', () => {
    render(
      <BrowserRouter>
        <Welcome />
      </BrowserRouter>
    );

    const skipBtn = screen.getByRole('button', { name: /Skip for now/i });
    fireEvent.click(skipBtn);

    expect(useStore.getState().settings.onboarded).toBe(true);
  });

  it('renders Settings and allows toggling speech speed', () => {
    render(
      <BrowserRouter>
        <Settings />
      </BrowserRouter>
    );

    expect(screen.getByRole('heading', { name: /Settings & Comfort/i })).toBeInTheDocument();
    const slowRadio = screen.getByRole('radio', { name: /Slow/i });
    fireEvent.click(slowRadio);

    expect(useStore.getState().settings.voiceSpeed).toBe(0.75);
  });
});
