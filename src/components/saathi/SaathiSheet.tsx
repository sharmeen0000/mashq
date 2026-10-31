import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AssistantMessage, AssistantContext } from '../../types/assistant';
import { useVoice } from '../../hooks/useVoice';
import {
  X,
  Send,
  Volume2,
  MessageCircleHeart,
  Sparkles,
  ShieldCheck,
  Compass,
} from 'lucide-react';

export interface SaathiSheetProps {
  isOpen: boolean;
  onClose: () => void;
  messages: AssistantMessage[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  context: AssistantContext;
}

export const SaathiSheet: React.FC<SaathiSheetProps> = ({
  isOpen,
  onClose,
  messages,
  isTyping,
  onSendMessage,
  context,
}) => {
  const { settings } = useStore();
  const { speak, isPlaying, stop } = useVoice();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isUrdu = settings.lang === 'ur';
  const isLeftHanded = !!settings.leftHanded;

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when sheet opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSpeakText = (text: string | { en: string; ur: string }) => {
    if (isPlaying) {
      stop();
    } else {
      const stringToSpeak = typeof text === 'string' ? text : isUrdu ? text.ur : text.en;
      speak(stringToSpeak);
    }
  };

  // Determine current contextual place
  const contextLabel = context.stepTitle
    ? isUrdu
      ? `مرحلہ: ${context.stepTitle.ur} (${(context.stepIndex || 0) + 1}/${context.totalSteps || 1})`
      : `Step: ${context.stepTitle.en} (${(context.stepIndex || 0) + 1}/${context.totalSteps || 1})`
    : context.route === '/' || context.route === '/home'
      ? isUrdu
        ? 'مرکزی اسٹوڈیو'
        : 'Home Studio'
      : context.route === '/paths'
        ? isUrdu
          ? 'مشقوں کی فہرست'
          : 'Practise Library'
        : isUrdu
          ? 'مشق جاری ہے'
          : 'Practising';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isUrdu ? 'ساتھی مددگار پینل' : 'Saathi Assistant Panel'}
      className="fixed inset-0 z-50 flex select-none"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity"
      />

      {/* Sheet Container: Bottom on mobile (< sm), Docked Side Panel on desktop (>= sm) */}
      <div
        className={`relative z-10 w-full sm:w-[420px] h-[85dvh] sm:h-full bg-surface shadow-3 flex flex-col mt-auto sm:mt-0 transition-transform ${
          isLeftHanded ? 'sm:mr-auto' : 'sm:ml-auto'
        } rounded-t-3xl sm:rounded-none border-t sm:border-t-0 sm:border-s border-border`}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-3 bg-surface shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-700 to-primary-600 text-white flex items-center justify-center shadow-1 shrink-0">
              <MessageCircleHeart className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="font-bold text-text text-base sm:text-lg">
                  {isUrdu ? 'ساتھی (Saathi)' : 'Saathi Assistant'}
                </h2>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{isUrdu ? 'محفوظ آف لائن' : 'Offline Guide'}</span>
                </span>
              </div>
              <p className="text-xs text-text-muted mt-0.5">
                {isUrdu
                  ? 'آپ کا ذاتی اور باحیا ڈیجیٹل رہنما'
                  : 'Your calm, patient practice companion'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={isUrdu ? 'بند کریں' : 'Close Saathi'}
            className="w-10 h-10 rounded-xl border border-border bg-surface-alt hover:bg-border flex items-center justify-center text-text transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Context Pill */}
        <div className="px-4 py-2 bg-primary-100/60 dark:bg-primary-950/40 border-b border-primary-200/50 flex items-center gap-2 text-xs font-semibold text-primary-900 dark:text-primary-200 shrink-0">
          <Compass className="w-4 h-4 text-primary-700 shrink-0" />
          <span className="truncate">{contextLabel}</span>
        </div>

        {/* Conversation Message List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const msgText = typeof msg.text === 'string' ? msg.text : isUrdu ? msg.text.ur : msg.text.en;

            return (
              <div
                key={msg.id}
                className={`flex flex-col space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-1 ${
                    isUser
                      ? 'bg-primary-700 text-white rounded-br-none'
                      : 'bg-surface-alt text-text border border-border rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msgText}</p>

                  {!isUser && (
                    <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center justify-between text-xs text-text-muted">
                      <span className="text-[10px]">
                        {isUrdu ? 'مشق گائیڈ' : 'Mashq Guide'}
                      </span>
                      <button
                        onClick={() => handleSpeakText(msgText)}
                        aria-label={isUrdu ? 'بول کر سنیں' : 'Read aloud'}
                        className="p-1 rounded-md hover:bg-border transition-colors text-text-muted hover:text-text"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Quick Action Chips attached to assistant reply */}
                {!isUser && msg.chips && msg.chips.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 max-w-[90%]">
                    {msg.chips.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSendMessage(chip.query)}
                        className="px-3 py-1.5 rounded-full bg-surface border border-primary-300 hover:border-primary-600 text-primary-700 font-bold text-xs shadow-1 hover:bg-primary-50 transition-all flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{isUrdu ? chip.label.ur : chip.label.en}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-surface-alt rounded-2xl w-24 text-text-muted border border-border">
              <span className="w-2 h-2 rounded-full bg-primary-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-primary-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-primary-600 animate-bounce [animation-delay:0.4s]" />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Controls Bar */}
        <div className="p-3 sm:p-4 border-t border-border bg-surface shrink-0 space-y-2">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isUrdu
                  ? 'ساتھی سے کوئی سوال پوچھیں (مثلاً اشارہ دیں)...'
                  : 'Ask Saathi (e.g. give me a hint)...'
              }
              className="flex-1 px-4 py-3 rounded-2xl border border-border bg-surface-alt text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 placeholder:text-text-muted/60"
            />

            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              aria-label={isUrdu ? 'بھیجیں' : 'Send message'}
              className="w-12 h-12 rounded-2xl bg-primary-700 hover:bg-primary-600 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-1 transition-all"
            >
              <Send className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>

          <p className="text-[10px] text-text-muted text-center">
            {isUrdu
              ? 'ساتھی کبھی پاس ورڈ یا پن کوڈ نہیں مانگتا اور نہ یاد رکھتا ہے۔'
              : 'Saathi never asks for or stores passwords, PINs, or private data.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SaathiSheet;
