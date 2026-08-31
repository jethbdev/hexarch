import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap, Shield, Sparkles, Check } from 'lucide-react';
import { CurrencyType } from '../../types';
import { HudButton } from '../common/HudButton';
import { soundEngine } from '../../tokens/theme';
import confetti from 'canvas-confetti';

export interface RechargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currencyType: CurrencyType;
  onAddCurrency: (type: CurrencyType, amount: number) => void;
}

export const RechargeModal: React.FC<RechargeModalProps> = ({
  isOpen,
  onClose,
  currencyType,
  onAddCurrency,
}) => {
  if (!isOpen) return null;

  const packages = [
    { amount: 500, bonus: 0, cost: '$4.99', popular: false },
    { amount: 1200, bonus: 100, cost: '$9.99', popular: false },
    { amount: 2600, bonus: 300, cost: '$19.99', popular: true },
    { amount: 6800, bonus: 1200, cost: '$49.99', popular: false },
  ];

  const handleBuyPackage = (amount: number, bonus: number) => {
    soundEngine.playPurchase();
    onAddCurrency(currencyType, amount + bonus);

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4DD9FF', '#FFFFFF', '#CBD5E1', '#1A2332'],
    });

    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          className="relative w-full max-w-xl p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
        >
          <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#1A2332]/15 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]" />
              <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] leading-none">
                SUPPLY RECHARGE // {currencyType.toUpperCase()}
              </h3>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="w-7 h-7 rounded bg-[#1A2332] text-white hover:text-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Package Grid */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                onClick={() => handleBuyPackage(pkg.amount, pkg.bonus)}
                className={`
                  relative flex flex-col items-center justify-between p-3.5
                  bg-[#DFE5EC] hover:bg-white border-2 transition-all duration-150 cursor-pointer
                  clip-chamfer-sm shadow-[0_4px_12px_rgba(13,20,31,0.1)]
                  hover:shadow-[0_0_16px_rgba(77,217,255,0.4)]
                  ${pkg.popular ? 'border-[#4DD9FF]' : 'border-[#CBD5E1] hover:border-[#4DD9FF]'}
                `}
              >
                {pkg.popular && (
                  <div className="absolute -top-2 px-2 py-0.2 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] text-[9px] font-extrabold uppercase rounded shadow-[0_0_6px_#4DD9FF]">
                    POPULAR
                  </div>
                )}

                <div className="w-10 h-10 rounded-full bg-[#1A2332] border border-[#4DD9FF] flex items-center justify-center my-2 shadow-[0_0_10px_rgba(77,217,255,0.3)]">
                  <Zap className="w-5 h-5 text-[#4DD9FF]" />
                </div>

                <div className="text-center">
                  <span className="font-tech font-extrabold text-lg text-[#1A2332]">
                    +{pkg.amount.toLocaleString()}
                  </span>
                  {pkg.bonus > 0 && (
                    <span className="block text-[10px] font-tech font-bold text-[#0284C7]">
                      (+{pkg.bonus} BONUS)
                    </span>
                  )}
                </div>

                <div className="mt-3 w-full py-1.5 bg-[#1A2332] text-white hover:text-[#4DD9FF] text-xs font-bold font-display uppercase tracking-wider text-center clip-chamfer-sm border border-[#2B3B52]">
                  {pkg.cost}
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 text-center text-xs font-tech text-slate-500 uppercase">
            SIMULATED SECURE NANITE GRID TRANSACTION
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
