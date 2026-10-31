import React from 'react';
import { Step, Trap, Localised } from '../../types/mission';
import Button from '../ui/Button';
import Accordion from '../ui/Accordion';
import ProgressDots from '../ui/ProgressDots';
import {
  HelpCircle,
  Sparkles,
  Search,
  Hand,
  Volume2,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

export interface CoachPanelProps {
  step: Step;
  stepIndex: number;
  totalSteps: number;
  hintLevel: 0 | 1 | 2 | 3;
  awaitingRepeat: boolean;
  redirectMessage?: Localised;
  activeTrap?: Trap | null;
  lang?: 'en' | 'ur';
  onRequestHint: () => void;
  onRestartStep: () => void;
  onSelectTrapChoice: (choiceId: string) => void;
  trapFeedback?: { good: boolean; text: string } | null;
  onSpeak?: (text: string) => void;
  currentSentenceIndex?: number | null;
  isPlayingVoice?: boolean;
}

export const CoachPanel: React.FC<CoachPanelProps> = ({
  step,
  stepIndex,
  totalSteps,
  hintLevel,
  awaitingRepeat,
  redirectMessage,
  activeTrap,
  lang = 'en',
  onRequestHint,
  onRestartStep,
  onSelectTrapChoice,
  trapFeedback,
  onSpeak,
  currentSentenceIndex,
  isPlayingVoice,
}) => {
  const isUrdu = lang === 'ur';

  const instructionText = isUrdu ? step.instruction.ur : step.instruction.en;
  const whyText = isUrdu ? step.why.ur : step.why.en;
  const nudgeText = isUrdu ? step.nudge.ur : step.nudge.en;

  const sentences = instructionText.split(/(?<=[.!?۔])\s+/).filter(Boolean);

  const getHintButtonLabel = () => {
    if (hintLevel === 0) {
      return isUrdu ? 'تھوڑا سا اشارہ دیں' : 'Give me a nudge';
    }
    if (hintLevel === 1) {
      return isUrdu ? 'دکھائیں کہاں ہے' : 'Show me where';
    }
    return isUrdu ? 'کر کے دکھائیں' : 'Show me how';
  };

  const getHintButtonIcon = () => {
    if (hintLevel === 0) return <Sparkles className="w-5 h-5 text-accent-500" />;
    if (hintLevel === 1) return <Search className="w-5 h-5 text-accent-500" />;
    return <Hand className="w-5 h-5 text-accent-500" />;
  };

  return (
    <aside
      aria-label={isUrdu ? 'رہنما کوچ پینل' : 'Practice Coach Panel'}
      className="w-full bg-surface border-2 border-border rounded-lg shadow-2 p-5 sm:p-6 space-y-5 flex flex-col justify-between"
    >
      {/* Top Bar: Progress and Step Count */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
          {isUrdu
            ? `مرحلہ ${stepIndex + 1} از ${totalSteps}`
            : `Step ${stepIndex + 1} of ${totalSteps}`}
        </span>
        <ProgressDots total={totalSteps} current={stepIndex} />
      </div>

      {/* Trap Challenge Mode (e.g. OTP Fraud / Scam Banner) */}
      {activeTrap ? (
        <div className="space-y-4 p-4 rounded-lg bg-rose-50 border-2 border-danger text-text animate-in fade-in duration-200">
          <div className="flex items-center gap-2 text-danger font-bold text-lg">
            <AlertTriangle className="w-6 h-6 flex-shrink-0" />
            <span>{isUrdu ? 'اہم لمحہ — احتیاط سے فیصلہ کریں' : 'Security Moment'}</span>
          </div>

          <p className="text-base sm:text-lg font-semibold text-text leading-relaxed">
            {isUrdu ? activeTrap.prompt.ur : activeTrap.prompt.en}
          </p>

          <div className="space-y-2.5 pt-1">
            {activeTrap.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => onSelectTrapChoice(choice.id)}
                className="w-full min-h-[56px] p-3.5 rounded-md border-2 border-border bg-surface hover:border-danger text-start font-semibold text-base transition-all active:scale-[0.99] shadow-1"
              >
                {isUrdu ? choice.label.ur : choice.label.en}
              </button>
            ))}
          </div>

          {trapFeedback && (
            <div
              className={`p-3 rounded-md text-sm font-semibold flex items-center gap-2 ${
                trapFeedback.good
                  ? 'bg-emerald-100 text-success'
                  : 'bg-amber-100 text-warning'
              }`}
            >
              {trapFeedback.good ? (
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              )}
              <span>{trapFeedback.text}</span>
            </div>
          )}
        </div>
      ) : (
        /* Regular Step Guidance */
        <div className="space-y-4">
          {/* Main Action Instruction + Speak Button */}
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-text leading-tight">
                {sentences.map((sent, idx) => (
                  <span
                    key={idx}
                    className={
                      isPlayingVoice && currentSentenceIndex === idx
                        ? 'bg-accent-100 text-text dark:bg-accent-900/50 rounded px-1 transition-colors duration-200'
                        : 'transition-colors duration-200'
                    }
                  >
                    {sent}{' '}
                  </span>
                ))}
              </h2>
              {onSpeak && (
                <button
                  type="button"
                  aria-label={isUrdu ? 'ہدایت سنیں' : 'Listen to instruction'}
                  onClick={() => onSpeak(instructionText)}
                  className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 hover:bg-primary-600 hover:text-white transition-colors flex items-center justify-center flex-shrink-0 shadow-1"
                >
                  <Volume2 className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>

          {/* Non-punitive gentle redirect on wrong tap */}
          {redirectMessage && (
            <div
              role="alert"
              aria-live="polite"
              className="p-3.5 rounded-md bg-amber-50 border border-warning text-text text-sm sm:text-base font-semibold flex items-center gap-2 animate-in fade-in"
            >
              <HelpCircle className="w-5 h-5 text-warning flex-shrink-0" />
              <span>{isUrdu ? redirectMessage.ur : redirectMessage.en}</span>
            </div>
          )}

          {/* Level 3 Ghost Finger "Now you try" state */}
          {awaitingRepeat && (
            <div
              role="status"
              className="p-3.5 rounded-md bg-accent-100 border-2 border-accent-500 text-text text-sm sm:text-base font-bold flex items-center gap-2"
            >
              <Hand className="w-5 h-5 text-accent-500 flex-shrink-0" />
              <span>
                {isUrdu
                  ? 'بہت خوب! اب آپ خود اس بٹن پر ٹیپ کر کے دیکھیں۔'
                  : 'Now you try! Tap the highlighted button yourself.'}
              </span>
            </div>
          )}

          {/* Hint Ladder Clue (Level 1 Nudge text) */}
          {hintLevel >= 1 && (
            <div className="p-3.5 rounded-md bg-surface-alt border border-border text-text text-sm sm:text-base font-medium">
              <span className="font-bold text-accent-500 block mb-1">
                {isUrdu ? 'رہنمائی کا اشارہ:' : 'Coach clue:'}
              </span>
              <p>{nudgeText}</p>
            </div>
          )}

          {/* "Why?" Context Accordion */}
          <Accordion
            title={isUrdu ? 'ہم ایسا کیوں کرتے ہیں؟' : 'Why do we do this?'}
            icon={<HelpCircle className="w-5 h-5 text-primary-700" />}
          >
            <p className="text-sm sm:text-base">{whyText}</p>
          </Accordion>
        </div>
      )}

      {/* Bottom Controls: Hint Ladder Button & Restart Step */}
      <div className="pt-4 border-t border-border flex flex-col gap-2.5">
        {!activeTrap && hintLevel < 3 && (
          <Button
            variant="secondary"
            fullWidth
            onClick={onRequestHint}
            className="border-accent-500/60 hover:bg-accent-100 text-text font-bold"
          >
            {getHintButtonIcon()}
            <span>{getHintButtonLabel()}</span>
          </Button>
        )}

        <button
          type="button"
          onClick={onRestartStep}
          className="text-xs sm:text-sm font-semibold text-text-muted hover:text-text py-2 inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{isUrdu ? 'یہ مرحلہ دوبارہ شروع کریں' : 'Start this step again'}</span>
        </button>
      </div>
    </aside>
  );
};

export default CoachPanel;

