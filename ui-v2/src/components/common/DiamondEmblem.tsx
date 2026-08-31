import React from 'react';

export interface DiamondEmblemProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'cyan' | 'navy' | 'silver' | 'layered';
  glow?: boolean;
  pulse?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const DiamondEmblem: React.FC<DiamondEmblemProps> = ({
  size = 'md',
  variant = 'cyan',
  glow = true,
  pulse = false,
  className = '',
  icon,
}) => {
  const sizeMap = {
    xs: 'w-2 h-2',
    sm: 'w-3.5 h-3.5',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
    xl: 'w-16 h-16',
  }[size];

  const glowStyles = glow ? 'shadow-[0_0_12px_rgba(77,217,255,0.6)]' : '';
  const pulseClass = pulse ? 'animate-pulse' : '';

  if (variant === 'layered') {
    return (
      <div className={`relative flex items-center justify-center ${sizeMap} ${className}`}>
        {/* Outer Navy Ring */}
        <div className="absolute inset-0 bg-[#1A2332] rotate-45 border border-[#2B3B52]" />
        {/* Middle Silver Layer */}
        <div className="absolute inset-1 bg-[#E8ECF0] rotate-45" />
        {/* Inner Cyan Core */}
        <div className={`absolute inset-2 bg-[#4DD9FF] rotate-45 ${glowStyles} ${pulseClass}`} />
        {icon && <div className="relative z-10 text-[#131B27]">{icon}</div>}
      </div>
    );
  }

  const bgStyles = {
    cyan: 'bg-[#4DD9FF] border border-[#00F0FF] text-[#131B27]',
    navy: 'bg-[#1A2332] border border-[#2B3B52] text-[#4DD9FF]',
    silver: 'bg-[#E8ECF0] border border-[#CBD5E1] text-[#1A2332]',
  }[variant];

  return (
    <div
      className={`
        relative flex items-center justify-center rotate-45 select-none
        ${sizeMap}
        ${bgStyles}
        ${glow ? glowStyles : ''}
        ${pulseClass}
        ${className}
      `}
    >
      {icon && <div className="-rotate-45">{icon}</div>}
    </div>
  );
};
