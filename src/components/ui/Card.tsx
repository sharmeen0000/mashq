import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'practice' | 'subtle';
  interactive?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  interactive = false,
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'rounded-lg p-6 transition-all';

  const variantStyles = {
    default: 'bg-surface border-2 border-border shadow-1 text-text',
    practice: 'bg-practice-bg border-2 border-accent-500 text-practice-fg shadow-1',
    subtle: 'bg-surface-alt border border-border text-text',
  }[variant];

  const interactiveStyles = interactive
    ? 'cursor-pointer hover:shadow-2 hover:border-primary-600 active:scale-[0.99]'
    : '';

  return (
    <div
      className={`${baseStyles} ${variantStyles} ${interactiveStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

