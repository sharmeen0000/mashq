import { useState, useEffect, useCallback, useRef } from 'react';
import { useStore } from '../store/useStore';
import { redactSensitiveInfo } from '../assistant/guardrails';

export interface VoiceCommandHandlers {
  onNext?: () => void;
  onRepeat?: () => void;
  onHelp?: () => void;
  onSlower?: () => void;
  onStop?: () => void;
}

// Minimal typing for Web Speech Recognition
interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResultList {
  [index: number]: {
    [index: number]: SpeechRecognitionResultItem;
  };
  length: number;
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
}

interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => ISpeechRecognition;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export function useVoiceCommands(handlers: VoiceCommandHandlers) {
  const { settings } = useStore();
  const [isListening, setIsListening] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  const isSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const processCommand = useCallback((rawTranscript: string) => {
    // Apply privacy redaction on any spoken numbers / credentials
    const safeTranscript = redactSensitiveInfo(rawTranscript).toLowerCase().trim();

    // Command mapping: Next
    if (
      safeTranscript.includes('next') ||
      safeTranscript.includes('اگلا') ||
      safeTranscript.includes('آگے') ||
      safeTranscript.includes('agla') ||
      safeTranscript.includes('aage')
    ) {
      setLastCommand('next');
      handlersRef.current.onNext?.();
      return;
    }

    // Command mapping: Repeat
    if (
      safeTranscript.includes('repeat') ||
      safeTranscript.includes('دوبارہ') ||
      safeTranscript.includes('پھر سے') ||
      safeTranscript.includes('dobara') ||
      safeTranscript.includes('phir se')
    ) {
      setLastCommand('repeat');
      handlersRef.current.onRepeat?.();
      return;
    }

    // Command mapping: Help / Saathi
    if (
      safeTranscript.includes('help') ||
      safeTranscript.includes('مدد') ||
      safeTranscript.includes('ساتھی') ||
      safeTranscript.includes('madad') ||
      safeTranscript.includes('saathi')
    ) {
      setLastCommand('help');
      handlersRef.current.onHelp?.();
      return;
    }

    // Command mapping: Slower
    if (
      safeTranscript.includes('slow') ||
      safeTranscript.includes('slower') ||
      safeTranscript.includes('آہستہ') ||
      safeTranscript.includes('ahista')
    ) {
      setLastCommand('slower');
      handlersRef.current.onSlower?.();
      return;
    }

    // Command mapping: Stop
    if (
      safeTranscript.includes('stop') ||
      safeTranscript.includes('quiet') ||
      safeTranscript.includes('روکو') ||
      safeTranscript.includes('بس') ||
      safeTranscript.includes('roko') ||
      safeTranscript.includes('bas')
    ) {
      setLastCommand('stop');
      handlersRef.current.onStop?.();
      return;
    }
  }, []);

  const startListening = useCallback(() => {
    if (!consentGiven) {
      setError('Voice command consent required');
      return;
    }
    if (!isSupported) {
      setError('Voice recognition is not supported in this browser');
      return;
    }

    try {
      const SpeechRecognitionClass =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognitionClass) return;

      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = settings.lang === 'ur' ? 'ur-PK' : 'en-US';

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const lastResultIndex = event.results.length - 1;
        const transcript = event.results[lastResultIndex][0].transcript;
        processCommand(transcript);
      };

      recognition.onerror = (e: { error: string }) => {
        if (e.error !== 'no-speech') {
          setError(e.error);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start recognition');
      setIsListening(false);
    }
  }, [consentGiven, isSupported, processCommand, settings.lang]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  return {
    isListening,
    isSupported,
    consentGiven,
    setConsentGiven,
    startListening,
    stopListening,
    lastCommand,
    error,
  };
}

export default useVoiceCommands;
