import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const Sheet: React.FC<SheetProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Modal dialog'}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-text/40 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface border-t-2 sm:border-2 border-border rounded-t-xl sm:rounded-xl shadow-3 max-h-[90vh] overflow-y-auto p-6 space-y-4 animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
          {title ? (
            <h2 className="text-xl font-bold text-text">{title}</h2>
          ) : (
            <div />
          )}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-12 h-12 rounded-full inline-flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-alt transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="pt-2">{children}</div>
      </div>
    </div>
  );
};

export default Sheet;

