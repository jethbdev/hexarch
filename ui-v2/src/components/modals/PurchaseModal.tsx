import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Check, AlertCircle, Shield, Zap } from 'lucide-react';
import { ShopItem, CurrencyBalance } from '../../types';
import { HudButton } from '../common/HudButton';
import { soundEngine } from '../../tokens/theme';
import confetti from 'canvas-confetti';

export interface PurchaseModalProps {
  item: ShopItem | null;
  isOpen: boolean;
  onClose: () => void;
  currencies: CurrencyBalance;
  onConfirmPurchase: (item: ShopItem) => boolean;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({
  item,
  isOpen,
  onClose,
  currencies,
  onConfirmPurchase,
}) => {
  const [purchased, setPurchased] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen || !item) return null;

  const currentBalance = currencies.nanite;
  const canAfford = currentBalance >= item.price;

  const handlePurchase = () => {
    if (!canAfford) {
      setErrorMsg('INSUFFICIENT CURRENCY FOR PROTOCOL SYNC');
      return;
    }

    const success = onConfirmPurchase(item);
    if (success) {
      soundEngine.playPurchase();
      setPurchased(true);
      setErrorMsg(null);

      // Cyan-teal celebratory explosion
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#4DD9FF', '#FFFFFF', '#1A2332', '#CBD5E1'],
      });

      setTimeout(() => {
        setPurchased(false);
        onClose();
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          className="relative w-full max-w-lg p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
        >
          {/* Speed Lines */}
          <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />

          {/* Modal Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#1A2332]/15 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]" />
              <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] leading-none">
                {purchased ? 'ACQUISITION CONFIRMED' : 'REQUISITION PROTOCOL'}
              </h3>
            </div>
            {!purchased && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="w-7 h-7 rounded bg-[#1A2332] text-white hover:text-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Body content */}
          <div className="relative z-10 my-5">
            {purchased ? (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#131B27] border-2 border-[#4DD9FF] flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(77,217,255,0.6)]">
                  <Check className="w-8 h-8 text-[#4DD9FF]" />
                </div>
                <h4 className="text-xl font-extrabold font-display uppercase text-[#1A2332] tracking-wider">
                  ITEM SYNCED TO ARMORY
                </h4>
                <p className="text-xs font-tech text-slate-600 mt-1 uppercase">
                  {item.name} [{item.rarity.toUpperCase()}]
                </p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Visual Preview */}
                <div className="w-32 h-32 shrink-0 bg-gradient-to-b from-[#1A2332] to-[#131B27] rounded-lg border-2 border-[#4DD9FF] flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(77,217,255,0.3)]">
                  <Sparkles className="w-12 h-12 text-[#4DD9FF] animate-pulse" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[10px] font-bold font-tech uppercase rounded">
                      {item.rarity.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-slate-500 font-tech font-bold uppercase">
                      HERO // {item.hero}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold font-display uppercase text-[#1A2332] leading-tight">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-600 font-tech mt-1">
                    {item.description}
                  </p>

                  {/* Perks list */}
                  <div className="mt-2 space-y-1">
                    {item.perks.map((p, i) => (
                      <div key={i} className="flex items-center gap-1 text-[11px] font-tech text-[#1A2332]">
                        <span className="w-1.5 h-1.5 bg-[#4DD9FF] rotate-45" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="mt-4 p-2.5 bg-[#CBD5E1] rounded border border-[#94A3B8] flex items-center justify-between">
                    <span className="text-xs font-tech font-bold uppercase text-[#1A2332]">
                      REQUIRED CURRENCY:
                    </span>
                    <span className="text-base font-extrabold font-tech text-[#0284C7]">
                      {item.price.toLocaleString()} {item.currency.toUpperCase()}
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600 font-tech font-bold">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {!purchased && (
            <div className="relative z-10 flex items-center justify-end gap-3 pt-3 border-t border-[#1A2332]/15">
              <HudButton
                variant="secondary"
                size="md"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
              >
                CANCEL
              </HudButton>

              <HudButton
                variant="cta"
                size="md"
                glow
                disabled={!canAfford}
                onClick={handlePurchase}
              >
                {canAfford ? 'AUTHORIZE PURCHASE' : 'INSUFFICIENT FUNDS'}
              </HudButton>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
