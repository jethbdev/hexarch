import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../../tokens/theme';
import { ShopItem } from '../../types';

export interface DiagonalCardProps {
  item: ShopItem;
  onClick?: (item: ShopItem) => void;
  featured?: boolean;
  className?: string;
  id?: string;
}

export const DiagonalCard: React.FC<DiagonalCardProps> = ({
  item,
  onClick,
  featured = false,
  className = '',
  id,
}) => {
  const handleClick = () => {
    soundEngine.playClick();
    if (onClick) onClick(item);
  };

  const handleMouseEnter = () => {
    soundEngine.playHover();
  };

  // Rarity framing
  const rarityBorder = {
    standard: 'border-[#CBD5E1] group-hover:border-[#4DD9FF]',
    rare: 'border-[#94A3B8] group-hover:border-[#4DD9FF]',
    epic: 'border-[#1A2332] group-hover:border-[#4DD9FF]',
    aspirant_legendary: 'border-[#4DD9FF] shadow-[0_0_15px_rgba(77,217,255,0.35)]',
  }[item.rarity];

  return (
    <motion.div
      id={id}
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      className={`
        group relative flex flex-col justify-between overflow-hidden cursor-pointer
        bg-[#E8ECF0] text-[#1A2332] border-2 transition-all duration-200
        clip-diagonal-tr shadow-[0_8px_20px_rgba(13,20,31,0.15)]
        hover:shadow-[0_12px_28px_rgba(77,217,255,0.25)]
        ${rarityBorder}
        ${featured ? 'p-4 sm:p-5' : 'p-3 sm:p-4'}
        ${className}
      `}
    >
      {/* Diagonal Speed lines texture on card background */}
      <div className="absolute inset-0 bg-speed-lines opacity-30 pointer-events-none group-hover:opacity-50 transition-opacity" />

      {/* Top chamfer accent light */}
      <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-[#4DD9FF]/30 to-transparent pointer-events-none" />

      {/* Rarity & Badge Ribbon */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 bg-[#4DD9FF] rotate-45 group-hover:shadow-[0_0_8px_#4DD9FF]" />
          <span className="text-[11px] font-bold uppercase tracking-wider font-tech text-[#1A2332]">
            {item.rarity.replace('_', ' ')}
          </span>
        </div>

        {item.discountPercent && (
          <div className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[10px] font-extrabold uppercase tracking-wider clip-chamfer-sm border border-[#4DD9FF]/60 shadow-[0_0_8px_rgba(77,217,255,0.4)]">
            -{item.discountPercent}% OFF
          </div>
        )}
      </div>

      {/* Card Visual / Placeholder Image Container */}
      <div className="relative z-10 my-2 aspect-[4/3] rounded-lg bg-gradient-to-b from-[#DFE5EC] to-[#CBD5E1] border border-[#BAC9D6] flex items-center justify-center overflow-hidden group-hover:border-[#4DD9FF] transition-colors">
        {/* Abstract sci-fi geometric art representation */}
        <div className="absolute inset-0 flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300">
          <svg viewBox="0 0 200 160" className="w-full h-full p-2">
            <defs>
              <linearGradient id={`grad-${item.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1A2332" />
                <stop offset="50%" stopColor="#243248" />
                <stop offset="100%" stopColor="#131B27" />
              </linearGradient>
              <linearGradient id={`glow-${item.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4DD9FF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4DD9FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Background speed grid */}
            <path d="M20,140 L180,20 M40,140 L190,40 M10,100 L160,0" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
            
            {/* Geometric Cyber Armor / Weapon Silhouette */}
            <polygon points="100,20 160,50 140,120 100,140 60,120 40,50" fill={`url(#grad-${item.id})`} stroke="#4DD9FF" strokeWidth="2" />
            <polygon points="100,35 140,58 126,110 100,125 74,110 60,58" fill="#E8ECF0" opacity="0.9" />
            <polygon points="100,50 125,65 115,100 100,110 85,100 75,65" fill="#1A2332" />
            
            {/* Core Cyan Diamond */}
            <polygon points="100,68 112,80 100,92 88,80" fill="#4DD9FF" className="animate-pulse" />
            <circle cx="100" cy="80" r="3" fill="#FFFFFF" />

            {/* Tech crosshairs */}
            <line x1="85" y1="80" x2="115" y2="80" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="1 2" />
            <line x1="100" y1="65" x2="100" y2="95" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="1 2" />
          </svg>
        </div>

        {/* Dynamic hero/item label badge inside preview */}
        <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-extrabold uppercase font-tech px-1.5 py-0.5 bg-[#1A2332]/90 text-white rounded">
            {item.hero || 'PROTOCOL'}
          </span>
          <span className="text-[9px] font-mono text-[#4DD9FF] bg-[#131B27]/90 px-1 rounded">
            AS-0{item.id.slice(-2)}
          </span>
        </div>
      </div>

      {/* Info & Price Section */}
      <div className="relative z-10 pt-1">
        <h4 className="font-display font-bold text-sm sm:text-base uppercase tracking-wide text-[#1A2332] group-hover:text-[#0284C7] transition-colors truncate">
          {item.name}
        </h4>
        <p className="text-xs text-slate-500 font-medium truncate font-tech">
          {item.subtitle}
        </p>

        {/* Price Row */}
        <div className="mt-3 pt-2 border-t border-[#1A2332]/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-[#131B27] flex items-center justify-center border border-[#4DD9FF]">
              <Sparkles className="w-2.5 h-2.5 text-[#4DD9FF]" />
            </div>
            <div className="flex flex-col">
              <span className="font-tech font-extrabold text-sm sm:text-base leading-none text-[#1A2332] group-hover:text-[#0284C7]">
                {item.price.toLocaleString()}
              </span>
              {item.originalPrice && (
                <span className="text-[10px] text-slate-400 line-through leading-none font-tech">
                  {item.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <div className="px-2.5 py-1 bg-[#1A2332] group-hover:bg-[#131B27] text-white group-hover:text-[#4DD9FF] text-xs font-bold font-display uppercase tracking-wider clip-chamfer-sm border border-[#2B3B52] group-hover:border-[#4DD9FF] transition-all">
            GET
          </div>
        </div>
      </div>
    </motion.div>
  );
};
