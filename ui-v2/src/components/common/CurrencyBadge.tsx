import React from 'react';
import { motion } from 'motion/react';
import { Plus, Zap } from 'lucide-react';
import { soundEngine } from '../../tokens/theme';
import { CurrencyType } from '../../types';

export interface CurrencyBadgeProps {
  type?: CurrencyType;
  amount: number;
  onRecharge?: (type: CurrencyType) => void;
  className?: string;
}

export const CurrencyBadge: React.FC<CurrencyBadgeProps> = ({
  type = 'nanite',
  amount,
  onRecharge,
  className = '',
}) => {
  const handleRechargeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playClick();
    if (onRecharge) onRecharge(type);
  };

  return (
    <div
      className={`
        relative inline-flex items-center gap-2 pl-1.5 pr-1.5 py-1
        bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1]
        clip-chamfer-sm shadow-[0_4px_12px_rgba(13,20,31,0.1)]
        hover:border-[#4DD9FF] transition-all duration-150 select-none
        ${className}
      `}
    >
      {/* Icon frame */}
      <div className="w-6 h-6 rounded-md flex items-center justify-center border bg-[#1A2332] border-[#4DD9FF] shadow-[0_0_6px_rgba(77,217,255,0.4)]">
        <Zap className="w-3.5 h-3.5 text-[#4DD9FF]" />
      </div>

      {/* Amount Readout */}
      <div className="flex items-center pr-1">
        <span className="font-tech font-black text-xs sm:text-sm text-[#1A2332] leading-none tracking-wider">
          {amount.toLocaleString()}
        </span>
      </div>

      {/* Plus Recharge Button */}
      {onRecharge && (
        <motion.button
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleRechargeClick}
          aria-label="Recharge Nanites"
          className="w-5 h-5 bg-[#1A2332] hover:bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] rounded flex items-center justify-center shadow-[0_0_8px_rgba(77,217,255,0.4)] cursor-pointer"
        >
          <Plus className="w-3 h-3 stroke-[3]" />
        </motion.button>
      )}
    </div>
  );
};
