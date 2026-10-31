import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({
  title,
  defaultOpen = false,
  children,
  icon,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-2 border-border rounded-md overflow-hidden bg-surface transition-colors">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between text-start gap-3 bg-surface hover:bg-surface-alt transition-colors font-semibold text-text"
      >
        <span className="flex items-center gap-2.5">
          {icon}
          <span>{title}</span>
        </span>
        <ChevronDown
          className={`w-6 h-6 text-text-muted transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {isOpen && (
        <div className="px-5 py-4 border-t border-border bg-surface-alt/40 text-text leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
};

export default Accordion;

