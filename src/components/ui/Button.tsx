import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
  size?: 'normal' | 'large';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'normal',
  fullWidth = false,
  className = '',
  disabled = false,
  children,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-semibold rounded-md transition-all active:scale-[0.98] select-none text-center';
  const sizeStyles =
    size === 'large'
      ? 'min-h-[64px] min-w-[56px] px-6 py-4 text-[length:var(--font-btn)]'
      : 'min-h-[56px] min-w-[56px] px-5 py-3 text-[length:var(--font-btn)]';

  const variantStyles = {
    primary:
      'bg-primary-700 text-white hover:bg-primary-600 active:bg-primary-700 shadow-1 disabled:bg-border disabled:text-text-muted disabled:cursor-not-allowed',
    secondary:
      'bg-surface text-text border-2 border-border hover:bg-surface-alt active:bg-surface shadow-1 disabled:opacity-50 disabled:cursor-not-allowed',
    accent:
      'bg-accent-500 text-text font-bold hover:bg-warning active:bg-accent-500 shadow-1 disabled:opacity-50',
    danger:
      'bg-danger text-white hover:opacity-90 active:bg-danger shadow-1 disabled:opacity-50',
    ghost:
      'bg-transparent text-text hover:bg-surface-alt active:bg-surface disabled:opacity-50',
  }[variant];

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

