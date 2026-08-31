import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Trophy } from 'lucide-react';
import { PlayerProfile } from '../../types';
import { soundEngine } from '../../tokens/theme';

export interface PlayerAvatarBadgeProps {
  player: PlayerProfile;
  onClick?: () => void;
  className?: string;
}

export const PlayerAvatarBadge: React.FC<PlayerAvatarBadgeProps> = ({
  player,
  onClick,
  className = '',
}) => {
  const handleClick = () => {
    soundEngine.playClick();
    if (onClick) onClick();
  };

  const expPercentage = Math.min(100, Math.round((player.exp / player.maxExp) * 100));

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={handleClick}
      className={`
        relative flex items-center gap-3 p-1.5 sm:p-2 pr-4 sm:pr-5
        bg-[#E8ECF0] border-2 border-[#CBD5E1] hover:border-[#4DD9FF]
        clip-diagonal-tr shadow-[0_8px_20px_rgba(13,20,31,0.15)]
        cursor-pointer transition-all duration-150 select-none
        ${className}
      `}
    >
      {/* Background speed lines */}
      <div className="absolute inset-0 bg-speed-lines opacity-30 pointer-events-none" />

      {/* Avatar Frame */}
      <div className="relative">
        <div className="w-11 h-11 sm:w-13 sm:h-13 bg-[#1A2332] border-2 border-[#4DD9FF] clip-chamfer-sm overflow-hidden flex items-center justify-center shadow-[0_0_12px_rgba(77,217,255,0.4)]">
          {/* Stylized Anime Cyber Avatar Graphic */}
          <div className="w-full h-full bg-gradient-to-b from-[#243248] to-[#131B27] flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full p-1">
              <defs>
                <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4DD9FF" />
                  <stop offset="100%" stopColor="#1A2332" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="44" fill="#1A2332" stroke="#4DD9FF" strokeWidth="2" />
              {/* Anime cyber pilot visor & helmet */}
              <polygon points="50,15 78,35 68,75 32,75 22,35" fill="#E8ECF0" />
              <polygon points="50,28 72,44 64,66 36,66 28,44" fill="#131B27" />
              <path d="M30,48 Q50,40 70,48" stroke="#4DD9FF" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="50" cy="46" r="3" fill="#4DD9FF" className="animate-pulse" />
            </svg>
          </div>
        </div>

        {/* Level Badge Pin */}
        <div className="absolute -bottom-1.5 -right-1 px-1.5 py-0.2 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] rounded text-[10px] font-tech font-bold shadow-[0_0_6px_rgba(77,217,255,0.6)]">
          LV.{player.level}
        </div>
      </div>

      {/* Player Meta Info */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-display font-bold text-sm sm:text-base text-[#1A2332] tracking-wide truncate max-w-[130px]">
            {player.name}
          </span>
          <span className="px-1.5 py-0.5 bg-[#1A2332] text-[#4DD9FF] text-[9px] font-tech font-bold uppercase rounded-sm border border-[#4DD9FF]/40">
            {player.bannerTag}
          </span>
        </div>

        {/* Rank & Subtitle */}
        <div className="flex items-center gap-2 mt-0.5">
          <div className="flex items-center gap-1 text-xs font-tech font-semibold text-slate-600">
            <Trophy className="w-3 h-3 text-[#0284C7]" />
            <span className="text-[#1A2332] font-bold">{player.rank.name}</span>
            <span className="text-[#4DD9FF] font-bold">★{player.rank.stars}</span>
          </div>
        </div>

        {/* EXP Progress Bar */}
        <div className="w-24 sm:w-32 h-1.5 bg-[#CBD5E1] rounded-full overflow-hidden mt-1 border border-slate-300">
          <div
            className="h-full bg-gradient-to-r from-[#0284C7] to-[#4DD9FF] rounded-full shadow-[0_0_6px_#4DD9FF]"
            style={{ width: `${expPercentage}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
