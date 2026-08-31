import React from 'react';
import { Wifi, Battery, Smartphone, Monitor, Shield, Sparkles } from 'lucide-react';

export interface ViewportFrameProps {
  children: React.ReactNode;
  mode: 'desktop' | 'mobile_landscape' | 'tablet';
  onModeChange: (mode: 'desktop' | 'mobile_landscape' | 'tablet') => void;
}

export const ViewportFrame: React.FC<ViewportFrameProps> = ({
  children,
  mode,
  onModeChange,
}) => {
  if (mode === 'desktop') {
    return <div className="w-full min-h-screen flex flex-col bg-[#0B1017]">{children}</div>;
  }

  const containerClasses =
    mode === 'mobile_landscape'
      ? 'w-full max-w-[1240px] aspect-[19.5/9] max-h-[92vh]'
      : 'w-full max-w-[1100px] aspect-[16/10] max-h-[92vh]';

  return (
    <div className="w-full min-h-screen bg-[#080D14] flex flex-col items-center justify-center p-2 sm:p-4 select-none">
      {/* Device Frame Controls Bar */}
      <div className="w-full max-w-[1240px] flex items-center justify-between py-1.5 px-3 mb-2 bg-[#131B27] text-white border border-[#2B3B52] clip-chamfer-sm text-xs font-tech">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-[#4DD9FF]" />
          <span className="font-bold text-[#4DD9FF] uppercase">
            SIMULATED MOBILE GAME HUD VIEWPORT [{mode === 'mobile_landscape' ? '19.5:9 WIDESCREEN' : '16:10 TABLET'}]
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onModeChange('desktop')}
            className="px-2.5 py-1 bg-[#1A2332] hover:bg-[#243248] text-slate-300 hover:text-white rounded text-[11px] font-bold cursor-pointer"
          >
            FIT WINDOW (FULLSCREEN)
          </button>
          <button
            onClick={() => onModeChange('mobile_landscape')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
              mode === 'mobile_landscape'
                ? 'bg-[#4DD9FF] text-[#131B27]'
                : 'bg-[#1A2332] text-slate-300'
            }`}
          >
            19.5:9 PHONE
          </button>
          <button
            onClick={() => onModeChange('tablet')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
              mode === 'tablet'
                ? 'bg-[#4DD9FF] text-[#131B27]'
                : 'bg-[#1A2332] text-slate-300'
            }`}
          >
            16:10 TABLET
          </button>
        </div>
      </div>

      {/* Simulated Bezel Enclosure */}
      <div
        className={`
          relative ${containerClasses}
          bg-[#0B1017] rounded-[28px] p-2.5 sm:p-3
          border-4 border-[#1A2332] shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_25px_rgba(77,217,255,0.15)]
          flex flex-col overflow-hidden
        `}
      >
        {/* Mobile Camera Notch Simulation (Left Side in Landscape) */}
        <div className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-black rounded-full border border-slate-700 z-50 pointer-events-none hidden sm:block" />

        {/* Mobile Status Bar Simulation */}
        <div className="relative z-40 w-full px-4 py-0.5 bg-[#0D141F]/80 flex items-center justify-between text-[10px] font-tech text-slate-400 border-b border-white/5 pointer-events-none">
          <div className="flex items-center gap-2 pl-4">
            <span className="font-bold text-slate-300">12:45</span>
            <span className="text-[#4DD9FF] font-bold">18ms // 60 FPS</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-bold">AS-NET 5G</span>
            <Wifi className="w-3 h-3 text-[#4DD9FF]" />
            <div className="flex items-center gap-1">
              <span>98%</span>
              <Battery className="w-3.5 h-3.5 text-[#4DD9FF]" />
            </div>
          </div>
        </div>

        {/* Game Stage Inside Bezel */}
        <div className="relative flex-1 w-full h-full overflow-hidden rounded-[18px]">
          {children}
        </div>
      </div>
    </div>
  );
};
