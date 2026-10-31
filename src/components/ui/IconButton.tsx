import React from 'react';

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string; // Mandatory for accessibility
  variant?: 'primary' | 'secondary' | 'ghost' | 'practice';
  children: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  'aria-label': ariaLabel,
  variant = 'secondary',
  className = '',
  children,
  ...props
}) => {
  const baseStyles =
    'min-h-[56px] min-w-[56px] w-14 h-14 rounded-full inline-flex items-center justify-center transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-primary-700 text-white hover:bg-primary-600 shadow-1',
    secondary: 'bg-surface text-text border-2 border-border hover:bg-surface-alt shadow-1',
    ghost: 'bg-transparent text-text hover:bg-surface-alt',
    practice: 'bg-practice-bg text-practice-fg hover:opacity-90 shadow-1',
  }[variant];

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default IconButton;

