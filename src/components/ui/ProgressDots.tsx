import React from 'react';

export interface ProgressDotsProps {
  total: number;
  current: number; // 0-indexed
  className?: string;
  labels?: string[];
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({
  total,
  current,
  className = '',
}) => {
  return (
    <div
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Step ${current + 1} of ${total}`}
      className={`flex items-center gap-2 ${className}`}
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isCompleted = idx < current;
        const isCurrent = idx === current;

        let dotStyle = 'w-3.5 h-3.5 rounded-full bg-border transition-all';
        if (isCurrent) {
          dotStyle =
            'w-8 h-3.5 rounded-full bg-primary-700 shadow-1 transition-all';
        } else if (isCompleted) {
          dotStyle = 'w-3.5 h-3.5 rounded-full bg-primary-600 transition-all';
        }

        return <span key={idx} className={dotStyle} aria-hidden="true" />;
      })}
    </div>
  );
};

export default ProgressDots;

