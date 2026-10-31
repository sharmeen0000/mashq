import React from 'react';
import { MessageCircleHeart, Sparkles } from 'lucide-react';
import { useStore } from '../../store/useStore';

export interface SaathiButtonProps {
  onClick: () => void;
  hasNotification?: boolean;
}

export const SaathiButton: React.FC<SaathiButtonProps> = ({ onClick, hasNotification = false }) => {
  const { settings } = useStore();
  const isUrdu = settings.lang === 'ur';
  const isLeftHanded = !!settings.leftHanded;
  const isSenior = !!settings.seniorMode;
  const reduceMotion = !!settings.reduceMotion;

  // Positioning: respects left-handed mode and safe-area insets
  const positionClasses = isLeftHanded
    ? 'left-4 sm:left-6'
    : 'right-4 sm:right-6';

  return (
    <div
      style={{ bottom: 'max(80px, calc(env(safe-area-inset-bottom) + 72px))' }}
      className={`fixed ${positionClasses} z-40 select-none flex items-center gap-2`}
    >
      <button
        onClick={onClick}
        aria-label={isUrdu ? 'ساتھی مددگار کھولیں' : 'Open Saathi Assistant'}
        title={isUrdu ? 'ساتھی (شارٹ کٹ: S)' : 'Saathi Assistant (Shortcut: S)'}
        className={`group relative min-w-[64px] min-h-[64px] rounded-full bg-gradient-to-tr from-primary-700 to-primary-600 text-white shadow-3 hover:shadow-2 active:scale-95 transition-all flex items-center justify-center p-3 border-2 border-white/30 ${
          !reduceMotion ? 'hover:scale-105' : ''
        }`}
      >
        {/* Gentle breathing glow ring */}
        {!reduceMotion && (
          <span className="absolute inset-0 rounded-full bg-primary-500/20 animate-ping pointer-events-none" />
        )}

        {/* Notification pill if proactive hint available */}
        {hasNotification && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent-500 border-2 border-surface animate-bounce flex items-center justify-center text-[9px] font-black text-neutral-900">
            !
          </span>
        )}

        <MessageCircleHeart className="w-8 h-8 text-amber-300 group-hover:scale-110 transition-transform" />

        {/* Always visible label in Senior Mode */}
        {isSenior && (
          <span className="ms-2 font-bold text-sm text-white pe-1">
            {isUrdu ? 'ساتھی' : 'Saathi'}
          </span>
        )}
      </button>

      {/* Floating subtle prompt tag on desktop when not in Senior Mode */}
      {!isSenior && (
        <div className="hidden lg:flex items-center gap-1.5 bg-surface/90 backdrop-blur border border-border px-3 py-1.5 rounded-full shadow-1 text-xs font-bold text-text-muted pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-accent-500" />
          <span>{isUrdu ? 'ساتھی (S)' : 'Saathi (S)'}</span>
        </div>
      )}
    </div>
  );
};

export default SaathiButton;
