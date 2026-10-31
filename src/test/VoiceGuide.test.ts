import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useVoice } from '../hooks/useVoice';
import { useStore } from '../store/useStore';

describe('Voice Guide & Fallback Chain (Phase P4)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    useStore.getState().resetAll();
  });

  it('initiates speech with speechSynthesis in English', () => {
    const speakMock = vi.fn();
    window.speechSynthesis.speak = speakMock;
    window.speechSynthesis.getVoices = vi.fn().mockReturnValue([
      { lang: 'en-US', name: 'English Voice' } as SpeechSynthesisVoice,
    ]);

    const { result } = renderHook(() => useVoice());

    act(() => {
      result.current.speak('Tap the join button');
    });

    expect(speakMock).toHaveBeenCalled();
  });

  it('handles missing Urdu voice gracefully without throwing an error', () => {
    // Mock getVoices to return only English voices
    window.speechSynthesis.getVoices = vi.fn().mockReturnValue([
      { lang: 'en-US', name: 'English Voice' } as SpeechSynthesisVoice,
    ]);

    useStore.getState().setLang('ur');
    const { result } = renderHook(() => useVoice());

    expect(() => {
      act(() => {
        result.current.speak('کال میں شامل ہوں', { lang: 'ur' });
      });
    }).not.toThrow();

    expect(result.current.voiceAvailable).toBe(false);
    expect(result.current.fallbackNotice).toContain('آواز اس ڈیوائس پر فی الحال دستیاب نہیں');
  });

  it('cancels speech queue on stop call', () => {
    const cancelMock = vi.fn();
    window.speechSynthesis.cancel = cancelMock;

    const { result } = renderHook(() => useVoice());

    act(() => {
      result.current.stop();
    });

    expect(cancelMock).toHaveBeenCalled();
    expect(result.current.isPlaying).toBe(false);
  });
});

