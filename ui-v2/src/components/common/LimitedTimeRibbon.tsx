import React, { useEffect, useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';

export interface LimitedTimeRibbonProps {
  initialSeconds?: number;
  label?: string;
  className?: string;
}

export const LimitedTimeRibbon: React.FC<LimitedTimeRibbonProps> = ({
  initialSeconds = 86400 * 3 + 14200, // 3d 3h 56m
  label = 'LIMITED TIME PROTOCOL',
  className = '',
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div
      className={`
        inline-flex items-center gap-2 sm:gap-3 px-3.5 py-1.5
        bg-[#131B27] text-white border-2 border-[#4DD9FF]
        clip-ribbon shadow-[0_0_20px_rgba(77,217,255,0.45)]
        select-none
        ${className}
      `}
    >
      <div className="flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-[#4DD9FF] animate-pulse" />
        <span className="font-display font-black text-xs sm:text-sm tracking-wider text-[#4DD9FF] uppercase drop-shadow-[0_0_6px_#4DD9FF]">
          {label}
        </span>
      </div>

      <div className="h-3 w-[1px] bg-[#2B3B52]" />

      <div className="flex items-center gap-1 font-tech font-bold text-xs sm:text-sm text-[#E8ECF0]">
        <Clock className="w-3.5 h-3.5 text-[#4DD9FF]" />
        <span>{days}d</span>
        <span className="text-[#4DD9FF]">:</span>
        <span>{pad(hours)}h</span>
        <span className="text-[#4DD9FF]">:</span>
        <span>{pad(mins)}m</span>
        <span className="text-[#4DD9FF]">:</span>
        <span>{pad(secs)}s</span>
      </div>
    </div>
  );
};
