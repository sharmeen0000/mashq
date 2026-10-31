import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GhostFingerProps {
  targetId: string;
  active: boolean;
  onDemoComplete?: () => void;
  lang?: 'en' | 'ur';
}

export const GhostFinger: React.FC<GhostFingerProps> = ({
  targetId,
  active,
  onDemoComplete,
  lang = 'en',
}) => {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!active || !targetId) {
      setPos(null);
      return;
    }

    const el = document.querySelector(`[data-target="${targetId}"]`);
    if (el) {
      const rect = el.getBoundingClientRect();
      setPos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });

      // Complete demonstration after 1.8 seconds
      const timer = setTimeout(() => {
        onDemoComplete?.();
      }, 1800);

      return () => clearTimeout(timer);
    }
  }, [targetId, active, onDemoComplete]);

  if (!active || !pos) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 pointer-events-none z-40" aria-hidden="true">
        <motion.div
          initial={{ opacity: 0, scale: 1.4, x: pos.x + 30, y: pos.y + 30 }}
          animate={{
            opacity: [0, 1, 1, 0.8, 0],
            scale: [1.4, 1.1, 0.9, 1.1, 1.2],
            x: pos.x,
            y: pos.y,
          }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
        >
          {/* Animated Hand/Finger Icon */}
          <div className="w-14 h-14 rounded-full bg-accent-500 text-white flex items-center justify-center shadow-3 border-2 border-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="currentColor"
            >
              <path d="M12 2a2 2 0 0 1 2 2v7.1a2 2 0 0 1 1.7.9l3.4 4.8c.6.9.5 2.1-.3 2.9l-1.5 1.5c-.8.8-2 .9-2.9.4L11 20l-4.5-2.2c-.9-.4-1.5-1.4-1.5-2.4V11a2 2 0 0 1 2-2h1V4a2 2 0 0 1 2-2h2z" />
            </svg>
          </div>

          {/* Ripple Wave */}
          <div className="w-20 h-20 rounded-full border-4 border-accent-500 animate-ping absolute -z-10" />

          {/* Badge */}
          <span className="mt-2 px-3 py-1 rounded-pill bg-text text-white text-xs font-bold shadow-2 whitespace-nowrap">
            {lang === 'ur' ? 'اب آپ کی باری ہے' : 'Now you try'}
          </span>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default GhostFinger;

