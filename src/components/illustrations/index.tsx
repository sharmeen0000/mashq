import React from 'react';

export interface IllustrationProps {
  className?: string;
  size?: number;
}

export const PhoneMockup: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft backdrop glow */}
    <rect x="25" y="15" width="70" height="90" rx="16" fill="var(--color-primary-100)" />
    {/* Phone frame */}
    <rect
      x="32"
      y="20"
      width="56"
      height="80"
      rx="12"
      fill="var(--color-surface)"
      stroke="var(--color-primary-700)"
      strokeWidth="3"
    />
    {/* Speaker notch */}
    <rect x="52" y="25" width="16" height="3" rx="1.5" fill="var(--color-border)" />
    {/* Screen content elements */}
    <rect x="40" y="34" width="40" height="12" rx="4" fill="var(--color-primary-100)" />
    <rect x="40" y="52" width="28" height="6" rx="3" fill="var(--color-border)" />
    <rect x="40" y="62" width="36" height="6" rx="3" fill="var(--color-border)" />
    {/* Golden tap indicator */}
    <circle cx="68" cy="78" r="8" fill="var(--color-accent-500)" opacity="0.3" />
    <circle cx="68" cy="78" r="4" fill="var(--color-accent-500)" />
  </svg>
);

export const VideoCallHero: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Background tablet frame */}
    <rect
      x="18"
      y="24"
      width="84"
      height="68"
      rx="14"
      fill="var(--color-surface)"
      stroke="var(--color-primary-700)"
      strokeWidth="3"
    />
    {/* Screen area */}
    <rect x="24" y="30" width="72" height="56" rx="8" fill="var(--color-primary-100)" />
    {/* Smiling Grandchild Avatar */}
    <circle cx="48" cy="52" r="14" fill="var(--color-surface)" stroke="var(--color-primary-700)" strokeWidth="2" />
    <circle cx="44" cy="50" r="1.5" fill="var(--color-primary-700)" />
    <circle cx="52" cy="50" r="1.5" fill="var(--color-primary-700)" />
    <path d="M44 55 Q48 59 52 55" stroke="var(--color-primary-700)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Camera indicator dot */}
    <circle cx="60" cy="27" r="2" fill="var(--color-accent-500)" />
    {/* Floating heart of connection */}
    <path
      d="M78 44 C78 40, 83 38, 86 42 C89 38, 94 40, 94 44 C94 50, 86 56, 86 56 C86 56, 78 50, 78 44 Z"
      fill="var(--color-accent-500)"
    />
  </svg>
);

export const ShieldSafety: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft glow circle */}
    <circle cx="60" cy="60" r="42" fill="var(--color-accent-100)" />
    {/* Shield body */}
    <path
      d="M60 22 L86 34 V58 C86 76 60 96 60 96 C60 96 34 76 34 58 V34 L60 22 Z"
      fill="var(--color-primary-700)"
    />
    <path
      d="M60 27 L81 37 V57 C81 72 60 89 60 89 V27 Z"
      fill="var(--color-primary-600)"
      opacity="0.6"
    />
    {/* Golden checkmark */}
    <path
      d="M48 58 L56 66 L74 48"
      stroke="var(--color-accent-500)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FamilyCircleHero: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="46" fill="var(--color-primary-100)" />
    {/* Parent / Learner */}
    <circle cx="48" cy="46" r="14" fill="var(--color-surface)" stroke="var(--color-primary-700)" strokeWidth="3" />
    <path d="M30 84 C30 70 38 64 48 64 C58 64 66 70 66 84" fill="var(--color-primary-700)" />
    {/* Child / Helper */}
    <circle cx="76" cy="52" r="11" fill="var(--color-surface)" stroke="var(--color-accent-500)" strokeWidth="3" />
    <path d="M62 86 C62 75 68 70 76 70 C84 70 90 75 90 86" fill="var(--color-accent-500)" />
    {/* Gentle sparkle */}
    <circle cx="88" cy="34" r="3" fill="var(--color-accent-500)" />
  </svg>
);

export const CalendarReminder: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="24" y="24" width="72" height="72" rx="14" fill="var(--color-surface)" stroke="var(--color-primary-700)" strokeWidth="3" />
    <rect x="24" y="24" width="72" height="22" rx="12" fill="var(--color-primary-700)" />
    <circle cx="42" cy="20" r="4" fill="var(--color-accent-500)" />
    <circle cx="78" cy="20" r="4" fill="var(--color-accent-500)" />
    {/* Day grid */}
    <rect x="36" y="56" width="10" height="10" rx="3" fill="var(--color-border)" />
    <rect x="55" y="56" width="10" height="10" rx="3" fill="var(--color-border)" />
    <rect x="74" y="56" width="10" height="10" rx="3" fill="var(--color-accent-500)" />
    <rect x="36" y="74" width="10" height="10" rx="3" fill="var(--color-border)" />
    <rect x="55" y="74" width="10" height="10" rx="3" fill="var(--color-primary-100)" />
    <rect x="74" y="74" width="10" height="10" rx="3" fill="var(--color-border)" />
  </svg>
);

export const LightbulbIdea: React.FC<IllustrationProps> = ({ className = '', size = 120 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="52" r="32" fill="var(--color-accent-100)" />
    {/* Bulb bulb */}
    <path
      d="M60 28 C46 28 36 38 36 50 C36 60 44 66 48 72 H72 C76 66 84 60 84 50 C84 38 74 28 60 28 Z"
      fill="var(--color-accent-500)"
    />
    {/* Filament inner light */}
    <path d="M52 54 L60 42 L68 54" stroke="var(--color-surface)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    {/* Screw base */}
    <rect x="48" y="74" width="24" height="6" rx="2" fill="var(--color-border)" />
    <rect x="52" y="82" width="16" height="4" rx="2" fill="var(--color-border)" />
  </svg>
);
