import { useState, useEffect, useCallback, useRef } from 'react';
import { useStore } from '../store/useStore';
import { Lang } from '../types/store';

export interface SpeakOptions {
  utteranceId?: string;
  speaker?: 'coach' | 'areeba' | 'officer' | 'saathi';
  pitch?: number;
  rate?: number;
  lang?: Lang;
  onSentenceChange?: (sentenceIndex: number) => void;
  onEnd?: () => void;
}

interface ManifestEntry {
  file: string;
  hash: string;
  text: string;
  voice: string;
  speaker: string;
}

type Manifest = Record<string, Record<'ur' | 'en', ManifestEntry>>;

// Global singleton audio controller to prevent overlapping speech across components
class GlobalAudioController {
  private activeAudio: HTMLAudioElement | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private activeChannel: string | null = null;

  stop(channel?: string) {
    if (channel && this.activeChannel !== channel && this.activeChannel !== null) {
      // Allow stopping without restriction
    }
    if (this.activeAudio) {
      this.activeAudio.pause();
      this.activeAudio.currentTime = 0;
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.currentUtterance = null;
    this.activeChannel = null;
  }

  setActiveAudio(audio: HTMLAudioElement, channel: string) {
    this.stop();
    this.activeAudio = audio;
    this.activeChannel = channel;
  }

  setUtterance(utterance: SpeechSynthesisUtterance, channel: string) {
    this.stop();
    this.currentUtterance = utterance;
    this.activeChannel = channel;
  }

  getActiveChannel() {
    return this.activeChannel;
  }

  getCurrentUtterance() {
    return this.currentUtterance;
  }
}

const audioController = new GlobalAudioController();
let cachedManifest: Manifest | null = null;

export function useVoice(channel = 'default') {
  const { settings } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(true);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState<number | null>(null);
  const [manifest, setManifest] = useState<Manifest | null>(cachedManifest);

  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const sentenceTimerRef = useRef<number | null>(null);

  // Load manifest once
  useEffect(() => {
    if (!cachedManifest) {
      fetch('/audio/manifest.json')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data) {
            cachedManifest = data as Manifest;
            setManifest(data as Manifest);
          }
        })
        .catch(() => {
          // Manifest not reachable, graceful fallback
        });
    } else {
      setManifest(cachedManifest);
    }
  }, []);

  const clearSentenceTimer = () => {
    if (sentenceTimerRef.current !== null) {
      window.clearTimeout(sentenceTimerRef.current);
      sentenceTimerRef.current = null;
    }
    setCurrentSentenceIndex(null);
  };

  const stop = useCallback(() => {
    audioController.stop(channel);
    activeAudioRef.current = null;
    clearSentenceTimer();
    setIsPlaying(false);
    setIsPaused(false);
  }, [channel]);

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

  // Split text into sentences for read-along highlighting
  const splitSentences = (text: string): string[] => {
    return text
      .split(/(?<=[.!?۔])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  // Start sentence timing estimation
  const startSentenceTiming = (
    sentences: string[],
    rate: number,
    onSentenceChange?: (idx: number) => void
  ) => {
    clearSentenceTimer();
    if (sentences.length === 0) return;

    let currentIdx = 0;
    setCurrentSentenceIndex(0);
    onSentenceChange?.(0);

    const wordsPerMinute = 130 * rate;
    const wordsPerSecond = Math.max(1, wordsPerMinute / 60);

    const advanceSentence = () => {
      currentIdx++;
      if (currentIdx < sentences.length) {
        setCurrentSentenceIndex(currentIdx);
        onSentenceChange?.(currentIdx);
        const sentenceWords = sentences[currentIdx].split(/\s+/).length;
        const durationMs = Math.max(1200, (sentenceWords / wordsPerSecond) * 1000);
        sentenceTimerRef.current = window.setTimeout(advanceSentence, durationMs);
      } else {
        clearSentenceTimer();
      }
    };

    const firstSentenceWords = sentences[0].split(/\s+/).length;
    const firstDurationMs = Math.max(1200, (firstSentenceWords / wordsPerSecond) * 1000);
    sentenceTimerRef.current = window.setTimeout(advanceSentence, firstDurationMs);
  };

  const speak = useCallback(
    (text: string, options: SpeakOptions = {}) => {
      stop();

      const lang = options.lang || settings.lang;
      const pitch =
        options.pitch ??
        (options.speaker === 'areeba'
          ? 1.35
          : options.speaker === 'officer'
          ? 0.8
          : options.speaker === 'saathi'
          ? 1.05
          : 1.0);
      const rate = options.rate ?? settings.voiceSpeed ?? 0.9;
      const sentences = splitSentences(text);

      // Check Manifest for pre-recorded studio audio
      let audioFile: string | null = null;
      if (options.utteranceId && manifest && manifest[options.utteranceId]) {
        const entry = manifest[options.utteranceId][lang];
        if (entry?.file) {
          audioFile = entry.file;
        }
      }

      if (audioFile) {
        const audio = new Audio(audioFile);

        audio.onplay = () => {
          setIsPlaying(true);
          setIsPaused(false);
          setFallbackNotice(null);
          startSentenceTiming(sentences, rate, options.onSentenceChange);
        };

        audio.onended = () => {
          setIsPlaying(false);
          clearSentenceTimer();
          activeAudioRef.current = null;
          options.onEnd?.();
        };

        audio.onerror = () => {
          activeAudioRef.current = null;
          speakWithSynthesis(text, lang, pitch, rate, sentences, options);
        };

        activeAudioRef.current = audio;
        audioController.setActiveAudio(audio, channel);

        audio.play().catch(() => {
          speakWithSynthesis(text, lang, pitch, rate, sentences, options);
        });
        return;
      }

      speakWithSynthesis(text, lang, pitch, rate, sentences, options);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [channel, manifest, settings.lang, settings.voiceSpeed, stop]
  );

  const speakWithSynthesis = (
    text: string,
    lang: Lang,
    pitch: number,
    rate: number,
    sentences: string[],
    options: SpeakOptions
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
      selectedVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith('ur-pk')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ur'));

      if (!selectedVoice) {
        setVoiceAvailable(false);
        setFallbackNotice(
          'آواز اس ڈیوائس پر فی الحال دستیاب نہیں ہے۔ آپ آرام سے ساتھ ساتھ پڑھ سکتے ہیں۔'
        );
        return;
      }
    } else {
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
      startSentenceTiming(sentences, rate, options.onSentenceChange);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      clearSentenceTimer();
      options.onEnd?.();
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      clearSentenceTimer();
    };

    audioController.setUtterance(utterance, channel);
    window.speechSynthesis.speak(utterance);
  };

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
    currentSentenceIndex,
  };
}

export default useVoice;
