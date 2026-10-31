import React from 'react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';

export interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Desktop Simulated Phone Container */}
      <div className="w-full max-w-[410px] md:w-[390px] h-full max-h-[820px] md:h-[780px] bg-text rounded-none md:rounded-xl p-0 md:p-[10px] shadow-3 border-0 md:border-4 md:border-border flex flex-col overflow-hidden relative">
        {/* Hardware Notch / Speaker & SIM Indicator on Desktop */}
        <div className="hidden md:flex items-center justify-between px-6 py-1.5 bg-text text-white/80 text-xs select-none">
          {/* SIM Chip Indicator */}
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-accent-500">
            <span className="w-2.5 h-2 rounded-[2px] border border-accent-500 bg-accent-500/20 inline-block" />
            <span>PRACTICE SIM</span>
          </div>

          {/* Notch Speaker */}
          <div className="w-16 h-3 bg-neutral-800 rounded-pill mx-auto" />

          {/* Status Icons */}
          <div className="flex items-center gap-2">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryMedium className="w-4 h-4" />
          </div>
        </div>

        {/* Screen Viewport */}
        <div className="flex-1 w-full bg-surface overflow-hidden rounded-none md:rounded-lg flex flex-col relative">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PhoneFrame;

