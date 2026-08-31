import React from 'react';
import { MessageSquare } from 'lucide-react';

interface BottomHudBarProps {
  onOpenChat: () => void;
  onBack?: () => void;
}

export const BottomHudBar: React.FC<BottomHudBarProps> = ({
  onOpenChat,
  onBack,
}) => {
  return (
    <footer className="relative z-30 w-full px-6 py-2.5 flex items-center justify-between select-none">
      {/* Bottom Left: "Press Enter To Chat" */}
      <button
        id="chat-trigger-btn"
        onClick={onOpenChat}
        className="group relative flex items-center bg-[#10141d]/90 hover:bg-[#181f2c] border border-[#2b3548] text-white shadow-xl transition-all cursor-pointer"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)',
        }}
      >
        {/* Left Icon Badge with Speech Bubble */}
        <div className="bg-[#1f2838] group-hover:bg-[#2b374d] px-3 py-2 flex items-center justify-center border-r border-[#2b3548] transition-colors">
          <MessageSquare className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
        </div>

        {/* Text Prompt */}
        <div className="px-4 py-1.5 flex items-center gap-2">
          <span className="text-xs sm:text-sm font-black italic text-slate-200 uppercase tracking-wider font-hud group-hover:text-white transition-colors">
            Press Enter To Chat
          </span>
        </div>
      </button>

      {/* Bottom Right: "[ESC] BACK" */}
      <button
        id="esc-back-btn"
        onClick={onBack}
        className="group flex items-center gap-2 px-3 py-1 bg-transparent hover:bg-white/10 rounded transition-colors cursor-pointer"
      >
        {/* ESC Key Pill */}
        <div className="px-2 py-0.5 bg-white text-black font-black text-xs rounded-sm font-hud shadow-sm">
          ESC
        </div>
        {/* BACK Text */}
        <span className="text-sm font-black italic text-white uppercase tracking-wider font-hud drop-shadow">
          BACK
        </span>
      </button>
    </footer>
  );
};
