import React from 'react';

// Rivals Geometric Emblem ("N" / "R" styled cyber ribbon)
export const RivalsEmblem: React.FC<{ className?: string; color?: string }> = ({
  className = "w-10 h-10",
  color = "currentColor"
}) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
      fill={color}
    />
    <path
      d="M48 20L58 10L68 20L48 20Z"
      fill={color}
      opacity="0.9"
    />
    <path
      d="M32 80L42 90L52 80L32 80Z"
      fill={color}
      opacity="0.9"
    />
  </svg>
);

// Time Played Icon: Circular stopwatch gauge with top button and angled pointer
export const TimePlayedIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="53" r="38" stroke="#475569" strokeWidth="8" strokeDasharray="180 50" strokeLinecap="round" />
    <path d="M50 10L50 20" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
    <path d="M50 53L68 35" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
    <circle cx="50" cy="53" r="6" fill="#475569" />
    <path d="M30 22L22 30" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 22L78 30" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
    <path d="M18 53L26 53" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
    <path d="M50 85L50 77" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Matches Played Icon: Geometric mountain badge with inner peak & circular ring
export const MatchesPlayedIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" stroke="#475569" strokeWidth="7" />
    <path
      d="M20 66L38 40L50 52L62 34L80 66Z"
      fill="#475569"
    />
    <path
      d="M20 72H80"
      stroke="#475569"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

// Wins Icon: Shield crest with angled banner/flag
export const WinsIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 22L50 12L80 22V52C80 72 50 88 50 88C50 88 20 72 20 52V22Z"
      stroke="#475569"
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <path
      d="M36 28V72"
      stroke="#475569"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M38 32H68L58 45L68 58H38V32Z"
      fill="#475569"
    />
  </svg>
);

// KOs Icon: Crossed daggers with circle outline
export const KOsIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="38" stroke="#475569" strokeWidth="6" strokeDasharray="50 15" />
    {/* Diagonal blade 1 */}
    <path
      d="M24 76L32 68L68 32L76 24M76 24L82 30L68 44L60 36L76 24Z"
      fill="#475569"
      stroke="#475569"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Diagonal blade 2 */}
    <path
      d="M76 76L68 68L32 32L24 24M24 24L18 30L32 44L40 36L24 24Z"
      fill="#475569"
      stroke="#475569"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Center guard cross */}
    <circle cx="50" cy="50" r="7" fill="#475569" />
  </svg>
);

// Assists Icon: Clenched fist with electric lightning flash
export const AssistsIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" stroke="#475569" strokeWidth="6" strokeDasharray="160 30" />
    {/* Fist silhouette */}
    <path
      d="M38 68L36 50C36 44 40 40 46 40H58C64 40 68 44 68 50V68H38Z"
      fill="#475569"
    />
    {/* Knuckles & Thumb */}
    <path
      d="M36 52C32 50 30 46 32 42C34 38 40 38 44 42L44 48"
      stroke="#475569"
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* Lightning slash */}
    <path
      d="M62 20L44 46H56L42 78L70 42H54L68 20H62Z"
      fill="#475569"
    />
  </svg>
);

// Best KO Streak Icon: Target reticle badge with spikes & piercing star
export const BestKoStreakIcon: React.FC<{ className?: string }> = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="38" stroke="#475569" strokeWidth="6" />
    <circle cx="50" cy="50" r="22" stroke="#475569" strokeWidth="5" strokeDasharray="20 10" />
    <path d="M50 14V30M50 70V86M14 50H30M70 50H86" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
    <path
      d="M50 34L54 46L66 50L54 54L50 66L46 54L34 50L46 46L50 34Z"
      fill="#475569"
    />
  </svg>
);

// Currency / Blue Chevron Token Icon
export const CurrencyTokenIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M50 8L88 32V68L50 92L12 68V32L50 8Z"
      stroke="#38bdf8"
      strokeWidth="10"
      fill="#0284c7"
      fillOpacity="0.3"
    />
    <path
      d="M32 42L50 26L68 42L50 74L32 42Z"
      fill="#38bdf8"
    />
  </svg>
);

// Honor Hexagonal Badge
export const HonorHexagonBadge: React.FC<{ className?: string }> = ({ className = "w-16 h-16" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    {/* Outer Cyan Hexagon Glow */}
    <div
      className="absolute inset-0 bg-gradient-to-b from-[#14b8a6] to-[#0f766e] clip-hexagon shadow-[0_0_12px_rgba(20,184,166,0.5)]"
    />
    {/* Inner Dark Hexagon */}
    <div
      className="absolute inset-[3px] bg-[#0c1f24] clip-hexagon flex items-center justify-center"
    >
      <div className="absolute inset-[2px] border border-[#2dd4bf]/40 clip-hexagon" />
      {/* Center Rivals Emblem in Cyan */}
      <RivalsEmblem className="w-8 h-8 relative z-10 drop-shadow-[0_0_6px_rgba(45,212,191,0.8)]" color="#2dd4bf" />
    </div>
  </div>
);
