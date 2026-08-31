import React from 'react';
import { Flame } from 'lucide-react';

interface CircularCooldownDialProps {
  abilityName: string;
  apCost: number;
  currentAp: number;
  isFiring: boolean;
  onActivate: () => void;
  chargePercentage?: number; // 0 to 100
  keybind?: string;
}

export const CircularCooldownDial: React.FC<CircularCooldownDialProps> = ({
  abilityName,
  apCost,
  currentAp,
  isFiring,
  onActivate,
  chargePercentage = 100,
  keybind = '2',
}) => {
  const isReady = currentAp >= apCost && !isFiring;
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (chargePercentage / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center select-none pointer-events-auto group">
      {/* Outer Button Frame */}
      <button
        onClick={onActivate}
        disabled={!isReady}
        className={`relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
          isReady ? 'hover:scale-105 active:scale-95' : ''
        }`}
      >
        {/* Radial SVG Cooldown Dial */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 72 72">
          {/* Background Track */}
          <circle
            cx="36"
            cy="36"
            r={radius}
            className="stroke-[#1b283b] fill-[#0b1019]"
            strokeWidth="4"
          />

          {/* Progress Arc */}
          <circle
            cx="36"
            cy="36"
            r={radius}
            className={`transition-all duration-500 ${
              isReady ? 'stroke-[#f5c518]' : 'stroke-cyan-500'
            }`}
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Inner Ability Button Core */}
        <div
          className={`relative z-10 w-12 h-12 sm:w-14 sm:h-14 flex flex-col items-center justify-center transition-colors ${
            isReady
              ? 'bg-[#121f30] text-[#f5c518] border border-amber-400'
              : 'bg-[#090e17] text-slate-500 border border-[#1b283b]'
          }`}
        >
          {/* Keybind Tag */}
          <span className="absolute -top-1.5 px-1 bg-[#f5c518] text-black font-mono font-bold text-[8px]">
            [{keybind}]
          </span>

          <Flame
            className={`w-5 h-5 sm:w-6 sm:h-6 ${
              isReady ? 'text-[#f5c518]' : 'text-slate-600'
            }`}
          />

          {/* AP Cost Badge */}
          <span className="font-mono text-[8px] font-bold text-amber-200 mt-0.5">
            {apCost} AP
          </span>
        </div>
      </button>

      {/* Ability Name Banner */}
      <div className="mt-1 px-2 py-0.5 bg-[#090e17] border border-[#1b283b] text-center">
        <span className="font-hud font-black text-[11px] text-amber-300 uppercase tracking-tight block max-w-[90px] truncate">
          {abilityName}
        </span>
      </div>
    </div>
  );
};
