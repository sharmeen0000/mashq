import '@testing-library/jest-dom';

// Mock Web Speech API if not in browser environment
if (typeof window !== 'undefined') {
  if (!window.speechSynthesis) {
    window.speechSynthesis = {
      speak: () => {},
      cancel: () => {},
      pause: () => {},
      resume: () => {},
      getVoices: () => [],
      onvoiceschanged: null,
      paused: false,
      pending: false,
      speaking: false,
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => true,
    } as unknown as SpeechSynthesis;
  }

  if (!window.SpeechSynthesisUtterance) {
    const MockUtterance = class {
      text: string = '';
      lang: string = 'en-US';
      pitch: number = 1;
      rate: number = 1;
      voice: SpeechSynthesisVoice | null = null;
      onstart: (() => void) | null = null;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(text: string) {
        this.text = text;
      }
    };
    window.SpeechSynthesisUtterance = MockUtterance as unknown as typeof SpeechSynthesisUtterance;
    // @ts-expect-error Mocking global SpeechSynthesisUtterance in jsdom
    globalThis.SpeechSynthesisUtterance = MockUtterance;
  }
}

