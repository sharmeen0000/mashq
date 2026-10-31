import React, { useEffect, useState } from 'react';

export interface SpotlightOverlayProps {
  targetId: string;
  active: boolean;
}

export const SpotlightOverlay: React.FC<SpotlightOverlayProps> = ({
  targetId,
  active,
}) => {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (!active || !targetId) {
      setRect(null);
      return;
    }

    const updatePosition = () => {
      const el = document.querySelector(`[data-target="${targetId}"]`);
      if (el) {
        setRect(el.getBoundingClientRect());
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [targetId, active]);

  if (!active || !rect) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 transition-all duration-300"
      aria-hidden="true"
    >
      <div
        className="absolute rounded-lg border-4 border-accent-500 animate-pulse transition-all duration-300 shadow-[0_0_0_9999px_rgba(15,23,42,0.65)]"
        style={{
          top: `${rect.top - 6}px`,
          left: `${rect.left - 6}px`,
          width: `${rect.width + 12}px`,
          height: `${rect.height + 12}px`,
        }}
      />
    </div>
  );
};

export default SpotlightOverlay;

