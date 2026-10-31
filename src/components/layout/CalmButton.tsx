import React, { useState } from 'react';
import { Heart, Play, RotateCcw, XCircle } from 'lucide-react';
import Sheet from '../ui/Sheet';
import Button from '../ui/Button';

export interface CalmButtonProps {
  lang?: 'en' | 'ur';
  onRestartStep?: () => void;
  onExitMission?: () => void;
}

export const CalmButton: React.FC<CalmButtonProps> = ({
  lang = 'en',
  onRestartStep,
  onExitMission,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const isUrdu = lang === 'ur';

  const title = isUrdu ? 'پرسکون ہو جائیں' : 'Take a calm breath';
  const description = isUrdu
    ? 'ایک گہرا سانس لیں۔ یہاں کچھ بھی اصلی نہیں ہے۔ آپ سے کوئی غلطی نہیں ہوئی۔ آپ کسی سے پیچھے نہیں ہیں۔'
    : 'Take a deep breath. Nothing here is real. You cannot make a mistake or break anything. You are not behind.';

  const handleRestart = () => {
    setIsOpen(false);
    onRestartStep?.();
  };

  const handleExit = () => {
    setIsOpen(false);
    onExitMission?.();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={isUrdu ? 'سکون کا بٹن' : 'Calm button — take a breath'}
        className="min-h-[52px] min-w-[52px] w-13 h-13 rounded-full bg-accent-100 text-warning hover:bg-accent-500 hover:text-white transition-all flex items-center justify-center border border-accent-500/40 shadow-1 active:scale-95"
      >
        <Heart className="w-6 h-6 fill-current" aria-hidden="true" />
      </button>

      <Sheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
      >
        <div className="space-y-6 text-center py-2">
          <div className="w-20 h-20 mx-auto rounded-full bg-accent-100 flex items-center justify-center text-warning animate-pulse">
            <Heart className="w-10 h-10 fill-current" aria-hidden="true" />
          </div>

          <p className="text-lg text-text leading-relaxed font-medium">
            {description}
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <Button
              variant="primary"
              fullWidth
              size="large"
              onClick={() => setIsOpen(false)}
            >
              <Play className="w-6 h-6" aria-hidden="true" />
              <span>{isUrdu ? 'مشق جاری رکھیں' : 'Continue practice'}</span>
            </Button>

            {onRestartStep && (
              <Button
                variant="secondary"
                fullWidth
                onClick={handleRestart}
              >
                <RotateCcw className="w-6 h-6" aria-hidden="true" />
                <span>{isUrdu ? 'یہ مرحلہ دوبارہ شروع کریں' : 'Start this step again'}</span>
              </Button>
            )}

            {onExitMission && (
              <Button
                variant="ghost"
                fullWidth
                onClick={handleExit}
              >
                <XCircle className="w-6 h-6 text-danger" aria-hidden="true" />
                <span className="text-danger font-semibold">
                  {isUrdu ? 'ابھی کے لیے رک جائیں' : 'Stop for now'}
                </span>
              </Button>
            )}
          </div>
        </div>
      </Sheet>
    </>
  );
};

export default CalmButton;

