import { useState, useEffect, useCallback, useRef } from 'react';
import { useStore } from '../store/useStore';
import { Lang } from '../types/store';

export interface SpeakOptions {
  utteranceId?: string;
  speaker?: 'coach' | 'areeba' | 'officer';
  pitch?: number;
  rate?: number;
  lang?: Lang;
}

export function useVoice() {
  const { settings } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(true);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Stop any active audio or speech synthesis
  const stop = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setIsPlaying(false);
    setIsPaused(false);
  }, []);

  const pause = useCallback(() => {
    if (activeAudioRef.current && !activeAudioRef.current.paused) {
      activeAudioRef.current.pause();
      setIsPaused(true);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, []);

  const resume = useCallback(() => {
    if (activeAudioRef.current && activeAudioRef.current.paused) {
      activeAudioRef.current.play();
      setIsPaused(false);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, []);

  // Main Speak function with Fallback Chain
  const speak = useCallback(
    (text: string, options: SpeakOptions = {}) => {
      stop();

      const lang = options.lang || settings.lang;
      const pitch =
        options.pitch ??
        (options.speaker === 'areeba' ? 1.35 : options.speaker === 'officer' ? 0.8 : 1.0);
      const rate = options.rate ?? settings.voiceSpeed ?? 0.9;

      // Tier 1: Check pre-recorded local audio pack if utteranceId provided
      if (options.utteranceId) {
        const audioSrc = `/audio/${lang}/${options.utteranceId}.mp3`;
        const audio = new Audio(audioSrc);

        audio.onplay = () => {
          setIsPlaying(true);
          setIsPaused(false);
          setFallbackNotice(null);
        };

        audio.onended = () => {
          setIsPlaying(false);
          activeAudioRef.current = null;
        };

        audio.onerror = () => {
          // Tier 1 failed or file not present -> Fallback to Tier 2 (Web Speech API)
          activeAudioRef.current = null;
          speakWithSynthesis(text, lang, pitch, rate);
        };

        activeAudioRef.current = audio;
        audio.play().catch(() => {
          // Browser prevented autoplay or missing file -> fallback to Tier 2
          speakWithSynthesis(text, lang, pitch, rate);
        });
        return;
      }

      // If no pre-recorded utterance ID, go directly to Tier 2
      speakWithSynthesis(text, lang, pitch, rate);
    },
    [settings.lang, settings.voiceSpeed, stop]
  );

  const speakWithSynthesis = (
    text: string,
    lang: Lang,
    pitch: number,
    rate: number
  ) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceAvailable(false);
      setFallbackNotice(
        lang === 'ur'
          ? 'اس ڈیوائس پر آواز دستیاب نہیں ہے۔ آپ ہدایات پڑھ سکتے ہیں۔'
          : 'Voice is not supported on this browser. You can still read along.'
      );
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    let selectedVoice: SpeechSynthesisVoice | undefined;

    if (lang === 'ur') {
      // Find Urdu voice (ur-PK, ur-IN, or any ur)
      selectedVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('ur-pk')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ur'));

      if (!selectedVoice) {
        // Tier 3: Urdu voice missing on device -> Gentle polite note, do not crash!
        setVoiceAvailable(false);
        setFallbackNotice(
          'آواز اس ڈیوائس پر فی الحال دستیاب نہیں ہے۔ آپ آرام سے ساتھ ساتھ پڑھ سکتے ہیں۔'
        );
        return;
      }
    } else {
      // English voice (prefer en-GB, en-IN, or en-US)
      selectedVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en-in')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
    }

    utterance.pitch = pitch;
    utterance.rate = rate;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      setFallbackNotice(null);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      currentUtteranceRef.current = null;
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      currentUtteranceRef.current = null;
    };

    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    speak,
    stop,
    pause,
    resume,
    isPlaying,
    isPaused,
    voiceAvailable,
    fallbackNotice,
  };
}

export default useVoice;
