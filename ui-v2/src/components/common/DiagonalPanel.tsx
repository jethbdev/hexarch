import React from 'react';

export interface DiagonalPanelProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  footerAction?: React.ReactNode;
  variant?: 'silver' | 'navy' | 'light_glass' | 'dense';
  cut?: 'both' | 'top_right' | 'bottom_left' | 'chamfer_md' | 'chamfer_lg';
  glowBorder?: boolean;
  className?: string;
  id?: string;
  hasSpeedlines?: boolean;
}

export const DiagonalPanel: React.FC<DiagonalPanelProps> = ({
  children,
  title,
  subtitle,
  headerAction,
  footerAction,
  variant = 'silver',
  cut = 'chamfer_md',
  glowBorder = false,
  className = '',
  id,
  hasSpeedlines = true,
}) => {
  const cutClass = {
    both: 'clip-diagonal-dual',
    top_right: 'clip-diagonal-tr',
    bottom_left: 'clip-diagonal-bl',
    chamfer_md: 'clip-chamfer-md',
    chamfer_lg: 'clip-chamfer-lg',
  }[cut];

  // Colors: Palworld futuristic structure (White/Silver base + Navy frame + Cyan-teal trim)
  const variantStyles = {
    silver: 'bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] shadow-[0_12px_32px_rgba(13,20,31,0.18)]',
    navy: 'bg-[#1A2332] text-white border-2 border-[#2B3B52] shadow-[0_16px_36px_rgba(13,20,31,0.45)]',
    light_glass: 'bg-[rgba(241,245,249,0.92)] backdrop-blur-md text-[#1A2332] border border-[#CBD5E1]',
    dense: 'bg-[#DFE5EC] text-[#1A2332] border-2 border-[#1A2332]',
  }[variant];

  const glowClass = glowBorder ? 'shadow-[0_0_24px_rgba(77,217,255,0.35)] !border-[#4DD9FF]' : '';

  return (
    <div
      id={id}
      className={`
        relative p-4 sm:p-5 transition-all duration-200
        ${cutClass}
        ${variantStyles}
        ${glowClass}
        ${className}
      `}
    >
      {/* Decorative Diagonal Speed Lines Background */}
      {hasSpeedlines && (
        <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />
      )}

      {/* Structural Navy Framing Accents (Corner Brackets) */}
      <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#1A2332] pointer-events-none opacity-80" />
      <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#1A2332] pointer-events-none opacity-80" />

      {/* Cyan-teal Hairline Accent Line */}
      <div className="absolute top-0 right-8 w-12 h-[2px] bg-[#4DD9FF] shadow-[0_0_6px_#4DD9FF] pointer-events-none" />

      {/* Panel Header */}
      {(title || subtitle || headerAction) && (
        <div className="relative z-10 flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-[#1A2332]/10">
          <div className="flex items-center gap-2.5">
            {/* Diamond emblem indicator */}
            <div className="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]" />
            <div>
              {title && (
                <h3 className="text-base sm:text-lg font-bold font-display uppercase tracking-wider text-inherit leading-none flex items-center gap-2">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mt-0.5 font-tech">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {headerAction && <div className="flex items-center gap-2">{headerAction}</div>}
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10">{children}</div>

      {/* Panel Footer */}
      {footerAction && (
        <div className="relative z-10 mt-4 pt-3 border-t border-[#1A2332]/10 flex items-center justify-end gap-2">
          {footerAction}
        </div>
      )}
    </div>
  );
};
