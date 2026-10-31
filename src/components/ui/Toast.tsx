import React, { useEffect } from 'react';
import { Info, CheckCircle, AlertTriangle } from 'lucide-react';

export interface ToastProps {
  message: string;
  type?: 'info' | 'success' | 'warning';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  onClose,
  duration = 4000,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const icons = {
    info: <Info className="w-6 h-6 text-info flex-shrink-0" />,
    success: <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />,
    warning: <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 bg-surface text-text border-2 border-border rounded-lg shadow-3 max-w-md w-[92%]"
    >
      {icons[type]}
      <p className="font-medium text-base flex-1">{message}</p>
    </div>
  );
};

export default Toast;

