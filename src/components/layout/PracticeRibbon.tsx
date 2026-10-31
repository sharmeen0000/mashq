import React from 'react';
import { Shield } from 'lucide-react';

export interface PracticeRibbonProps {
  lang?: 'en' | 'ur';
}

export const PracticeRibbon: React.FC<PracticeRibbonProps> = ({
  lang = 'en',
}) => {
  const text =
    lang === 'ur'
      ? 'مشق کا موڈ — یہاں کچھ بھی اصلی نہیں ہے، سب محفوظ ہے'
      : 'Practice mode — nothing here is real, you cannot break anything';

  return (
    <div
      role="note"
      aria-label="Practice Mode Notice"
      className="w-full bg-practice-bg text-practice-fg border-b border-accent-500/40 px-4 py-2 flex items-center justify-center gap-2 font-medium text-sm sm:text-base select-none transition-colors"
    >
      <Shield className="w-5 h-5 flex-shrink-0 text-accent-500" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
};

export default PracticeRibbon;

