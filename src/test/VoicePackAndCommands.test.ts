import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useVoiceCommands } from '../hooks/useVoiceCommands';
import manifest from '../../public/audio/manifest.json';
import { redactSensitiveInfo } from '../assistant/guardrails';

describe('Urdu Voice Pack & Manifest', () => {
  it('manifest exists and contains bilingual entries with valid schema', () => {
    expect(manifest).toBeDefined();
    const keys = Object.keys(manifest);
    expect(keys.length).toBeGreaterThanOrEqual(10);

    const firstKey = keys[0];
    const entry = (
      manifest as Record<
        string,
        { ur: { text: string; voice: string }; en: { text: string; voice: string } }
      >
    )[firstKey];
    expect(entry.ur).toBeDefined();
    expect(entry.en).toBeDefined();
    expect(entry.ur.text.length).toBeGreaterThan(0);
    expect(entry.ur.voice).toContain('Neural');
  });
});

describe('useVoiceCommands with Privacy Guardrails', () => {
  beforeEach(() => {
    // Mock SpeechRecognition
    window.SpeechRecognition = vi.fn().mockImplementation(() => ({
      continuous: true,
      interimResults: false,
      lang: 'ur-PK',
      start: vi.fn(),
      stop: vi.fn(),
      abort: vi.fn(),
      onresult: null,
      onerror: null,
      onend: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  it('does not start without user consent', () => {
    const onNext = vi.fn();
    const { result } = renderHook(() => useVoiceCommands({ onNext }));

    expect(result.current.consentGiven).toBe(false);
    expect(result.current.isListening).toBe(false);

    act(() => {
      result.current.startListening();
    });

    expect(result.current.error).toBe('Voice command consent required');
    expect(result.current.isListening).toBe(false);
  });

  it('redacts sensitive numbers from spoken queries', () => {
    const spoken = 'My OTP is 482910 and CNIC 42101-1234567-1 please help';
    const redacted = redactSensitiveInfo(spoken);
    expect(redacted).not.toContain('482910');
    expect(redacted).not.toContain('42101-1234567-1');
    expect(redacted).toContain('***');
  });
});
