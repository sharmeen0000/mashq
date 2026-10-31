import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export interface SpeakButtonProps {
  onSpeak: () => void;
  isPlaying?: boolean;
  disabled?: boolean;
  lang?: 'en' | 'ur';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  onSpeak,
  isPlaying = false,
  disabled = false,
  lang = 'en',
  className = '',
}) => {
  const isUrdu = lang === 'ur';

  return (
    <button
      type="button"
      onClick={onSpeak}
      disabled={disabled}
      aria-label={
        isPlaying
          ? isUrdu
            ? 'آواز چل رہی ہے'
            : 'Audio playing'
          : isUrdu
            ? 'بول کر سنائیں'
            : 'Listen aloud'
      }
      className={`min-h-[52px] min-w-[52px] w-13 h-13 rounded-full flex items-center justify-center transition-all shadow-1 active:scale-95 ${
        isPlaying
          ? 'bg-accent-500 text-white animate-pulse shadow-2'
          : 'bg-primary-100 text-primary-700 hover:bg-primary-600 hover:text-white'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : ''} ${className}`}
    >
      {disabled ? (
        <VolumeX className="w-6 h-6" />
      ) : (
        <Volume2 className="w-6 h-6" />
      )}
    </button>
  );
};

export default SpeakButton;

