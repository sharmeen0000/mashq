import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { getMemoryCheckQuestion, MemoryCheck } from '../../engine/dailyPlanner';
import { Sparkles, CheckCircle2, AlertCircle, X } from 'lucide-react';
import haptics from '../../utils/haptics';

export const MemoryCheckCard: React.FC = () => {
  const { progress, settings } = useStore();
  const isUrdu = settings.lang === 'ur';

  const [dismissed, setDismissed] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const check: MemoryCheck | null = getMemoryCheckQuestion(progress);

  if (!check || dismissed) {
    return null;
  }

  const selectedOption = check.options.find((o) => o.id === selectedOptionId);

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    setSelectedOptionId(optionId);
    if (isCorrect) {
      haptics.success();
    } else {
      haptics.warning();
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl border-2 border-primary-300 dark:border-primary-700 bg-surface shadow-2 space-y-3.5 animate-in slide-in-from-top-2 duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary-700 dark:text-primary-300 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-accent-500" />
          <span>{isUrdu ? check.topic.ur : check.topic.en}</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={isUrdu ? 'چھپائیں' : 'Dismiss'}
          className="p-1 rounded-md text-text-muted hover:bg-surface-alt"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="font-bold text-base text-text leading-snug">
        {isUrdu ? check.question.ur : check.question.en}
      </p>

      {/* Options */}
      <div className="space-y-2">
        {check.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;

          let btnClass = 'border-border bg-surface-alt hover:bg-border text-text';
          if (selectedOptionId !== null) {
            if (opt.correct) {
              btnClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold';
            } else if (isSelected && !opt.correct) {
              btnClass = 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={selectedOptionId !== null}
              onClick={() => handleSelect(opt.id, opt.correct)}
              className={`w-full min-h-[48px] p-3 rounded-xl border-2 text-start text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-2 ${btnClass}`}
            >
              <span>{isUrdu ? opt.text.ur : opt.text.en}</span>
              {selectedOptionId !== null && opt.correct && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              )}
              {selectedOptionId !== null && isSelected && !opt.correct && (
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Feedback */}
      {selectedOption && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-medium animate-in fade-in duration-200 flex items-start gap-2 ${
            selectedOption.correct
              ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
          }`}
        >
          {selectedOption.correct ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
          )}
          <span>{isUrdu ? selectedOption.explanation.ur : selectedOption.explanation.en}</span>
        </div>
      )}
    </div>
  );
};

export default MemoryCheckCard;
