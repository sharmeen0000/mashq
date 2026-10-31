import React from 'react';

export interface BadgeProps {
  variant?: 'primary' | 'practice' | 'success' | 'warning' | 'neutral';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
}) => {
  const baseStyles =
    'inline-flex items-center gap-1.5 px-3 py-1 rounded-pill text-sm font-semibold tracking-wide uppercase';

  const variantStyles = {
    primary: 'bg-primary-100 text-primary-700 border border-primary-600',
    practice: 'bg-practice-bg text-practice-fg border border-accent-500',
    success: 'bg-emerald-100 text-success border border-success',
    warning: 'bg-amber-100 text-warning border border-warning',
    neutral: 'bg-surface-alt text-text-muted border border-border',
  }[variant];

  return (
    <span className={`${baseStyles} ${variantStyles} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;

