import React from 'react';

export interface ConfidenceCheckProps {
  value?: 1 | 2 | 3 | 4 | 5;
  onChange: (value: 1 | 2 | 3 | 4 | 5) => void;
  lang?: 'en' | 'ur';
  title?: string;
}

export const ConfidenceCheck: React.FC<ConfidenceCheckProps> = ({
  value,
  onChange,
  lang = 'en',
  title,
}) => {
  const isUrdu = lang === 'ur';

  const defaultTitle = isUrdu
    ? 'اس کام کو کرتے ہوئے آپ کو کیسا محسوس ہو رہا ہے؟'
    : 'How comfortable do you feel doing this right now?';

  const options: { level: 1 | 2 | 3 | 4 | 5; face: string; label: string }[] = [
    { level: 1, face: '😟', label: isUrdu ? 'بہت گھبراہٹ' : 'Nervous' },
    { level: 2, face: '🙁', label: isUrdu ? 'کچھ ہچکچاہٹ' : 'Unsure' },
    { level: 3, face: '😐', label: isUrdu ? 'معمول' : 'Neutral' },
    { level: 4, face: '🙂', label: isUrdu ? 'پرسکون' : 'Comfortable' },
    { level: 5, face: '😄', label: isUrdu ? 'مکمل اعتماد' : 'Confident' },
  ];

  return (
    <div className="space-y-4 text-center py-2">
      <h3 className="text-xl font-bold text-text leading-snug">
        {title || defaultTitle}
      </h3>
      <div
        role="radiogroup"
        aria-label="Confidence Level"
        className="grid grid-cols-5 gap-2 sm:gap-3 pt-2"
      >
        {options.map((opt) => {
          const isSelected = value === opt.level;
          return (
            <button
              key={opt.level}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(opt.level)}
              className={`min-h-[72px] sm:min-h-[84px] p-2 sm:p-3 rounded-lg border-2 flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 ${
                isSelected
                  ? 'bg-primary-100 border-primary-600 text-primary-700 shadow-2 font-bold scale-105'
                  : 'bg-surface border-border text-text-muted hover:border-primary-600'
              }`}
            >
              <span className="text-3xl sm:text-4xl select-none" role="img" aria-hidden="true">
                {opt.face}
              </span>
              <span className="text-xs sm:text-sm font-semibold truncate max-w-full">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ConfidenceCheck;

