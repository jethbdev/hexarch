import React from 'react';

export interface SpeedLinesBackgroundProps {
  intensity?: 'light' | 'normal' | 'dense';
  withParticles?: boolean;
  className?: string;
}

export const SpeedLinesBackground: React.FC<SpeedLinesBackgroundProps> = ({
  intensity = 'normal',
  withParticles = true,
  className = '',
}) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}>
      {/* Dynamic silver vs dark cyber gradient background base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#CBD5E1] via-[#E2E8F0] to-[#BAC9D6] dark:from-[#060910] dark:via-[#0B111A] dark:to-[#080D15] opacity-95 transition-colors duration-200" />

      {/* Futuristic subtle tech grid */}
      <div className="absolute inset-0 bg-hex-grid opacity-40" />

      {/* Diagonal speed-line accents (in navy/silver, NOT bright colors) behind featured content */}
      <div
        className={`absolute inset-0 ${
          intensity === 'dense' ? 'bg-speed-lines-dense opacity-60' : 'bg-speed-lines opacity-45'
        }`}
      />

      {/* Dynamic diagonal sweeping anime speed bursts */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="speedGradNavy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A2332" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#1A2332" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="speedGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4DD9FF" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#4DD9FF" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#1A2332" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Diagonal speed polygons */}
        <polygon points="0,1080 300,1080 1200,0 900,0" fill="url(#speedGradNavy)" />
        <polygon points="400,1080 520,1080 1500,0 1380,0" fill="url(#speedGradNavy)" />
        <polygon points="700,1080 750,1080 1700,0 1650,0" fill="url(#speedGradCyan)" />
        <polygon points="1200,1080 1300,1080 1920,400 1920,280" fill="url(#speedGradNavy)" />
      </svg>

      {/* Sparkle / particle accents in cyan-teal */}
      {withParticles && (
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-[#4DD9FF] rotate-45 shadow-[0_0_10px_#4DD9FF] animate-pulse" />
          <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_12px_#4DD9FF] animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-2/3 right-1/5 w-1 h-1 bg-[#4DD9FF] rotate-45 shadow-[0_0_6px_#4DD9FF] animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-2/3 w-2 h-2 bg-[#4DD9FF] rotate-45 shadow-[0_0_10px_#4DD9FF] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
      )}

      {/* Soft Vignette framing */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D141F]/30 via-transparent to-[#0D141F]/10 pointer-events-none" />
    </div>
  );
};
