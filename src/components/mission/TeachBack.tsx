import React, { useState } from 'react';
import { TeachBack as TeachBackType } from '../../types/mission';
import Card from '../ui/Card';
import { CheckCircle2, Award, Sparkles } from 'lucide-react';

export interface TeachBackProps {
  teachBack: TeachBackType;
  lang?: 'en' | 'ur';
  onComplete?: () => void;
}

export const TeachBack: React.FC<TeachBackProps> = ({
  teachBack,
  lang = 'en',
  onComplete,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const isUrdu = lang === 'ur';

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    onComplete?.();
  };

  return (
    <Card variant="default" className="p-6 space-y-5 border-2 border-primary-600/40">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-full bg-primary-100 text-primary-700">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent-500 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            {isUrdu ? 'دوسروں کو سکھائیں' : 'Teach It Back'}
          </span>
          <h3 className="text-xl font-bold text-text">
            {isUrdu ? teachBack.question.ur : teachBack.question.en}
          </h3>
        </div>
      </div>

      <div className="space-y-3">
        {teachBack.choices.map((choice, idx) => {
          const isSelected = selectedIdx === idx;
          const choiceLabel = isUrdu ? choice.label.ur : choice.label.en;
          const feedbackText = isUrdu ? choice.feedback.ur : choice.feedback.en;

          return (
            <div key={idx} className="space-y-2">
              <button
                type="button"
                onClick={() => handleSelect(idx)}
                className={`w-full min-h-[60px] p-4 rounded-lg border-2 text-start font-semibold transition-all flex items-center justify-between gap-3 shadow-1 ${
                  isSelected
                    ? choice.best
                      ? 'bg-emerald-50 border-success text-text'
                      : 'bg-amber-50 border-warning text-text'
                    : 'bg-surface border-border text-text hover:border-primary-600'
                }`}
              >
                <span>{choiceLabel}</span>
                {isSelected && <CheckCircle2 className="w-6 h-6 text-primary-700 flex-shrink-0" />}
              </button>

              {isSelected && (
                <p className="text-sm px-3 text-text-muted leading-relaxed animate-in fade-in">
                  {feedbackText}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default TeachBack;

