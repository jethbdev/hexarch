import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, Swords, Users, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { soundEngine } from '../../tokens/theme';
import confetti from 'canvas-confetti';

export interface MatchmakingModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameMode: string;
}

export const MatchmakingModal: React.FC<MatchmakingModalProps> = ({
  isOpen,
  onClose,
  gameMode,
}) => {
  const [seconds, setSeconds] = useState(0);
  const [foundMatch, setFoundMatch] = useState(false);
  const [readyPlayers, setReadyPlayers] = useState<number[]>([]);
  const [hasAccepted, setHasAccepted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen) {
      setSeconds(0);
      setFoundMatch(false);
      setReadyPlayers([]);
      setHasAccepted(false);

      interval = setInterval(() => {
        setSeconds((prev) => {
          const next = prev + 1;
          // Trigger match found at 4 seconds
          if (next === 4) {
            setFoundMatch(true);
            soundEngine.playCta();
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  // Simulate other players accepting
  useEffect(() => {
    if (foundMatch && !hasAccepted) {
      const timer = setInterval(() => {
        setReadyPlayers((prev) => {
          if (prev.length < 9) {
            soundEngine.playHover();
            return [...prev, prev.length];
          }
          return prev;
        });
      }, 700);
      return () => clearInterval(timer);
    }
  }, [foundMatch, hasAccepted]);

  const handleAccept = () => {
    soundEngine.playPurchase();
    setHasAccepted(true);
    setReadyPlayers((prev) => [...prev, 9]);

    // Cyan-teal celebratory particle burst
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#4DD9FF', '#FFFFFF', '#1A2332', '#CBD5E1'],
    });

    setTimeout(() => {
      onClose();
    }, 2200);
  };

  if (!isOpen) return null;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_40px_rgba(77,217,255,0.45)]"
        >
          {/* Background Speed Lines */}
          <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />

          {/* Top Decorative Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#1A2332]/15 pb-3">
            <div className="flex items-center gap-2">
              <DiamondEmblem size="sm" variant="cyan" />
              <div>
                <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] leading-none">
                  {foundMatch ? 'MATCH FOUND // PROTOCOL READY' : 'DEPLOYMENT QUEUE'}
                </h3>
                <p className="text-xs font-tech font-semibold text-slate-500 uppercase tracking-widest mt-0.5">
                  MODE // {gameMode.toUpperCase()} [5v5]
                </p>
              </div>
            </div>

            {!foundMatch && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="w-8 h-8 rounded bg-[#1A2332] text-white hover:text-[#4DD9FF] hover:border-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Central Queue Radar / Match Status */}
          <div className="relative z-10 my-6 flex flex-col items-center justify-center">
            {!foundMatch ? (
              <div className="flex flex-col items-center">
                {/* Rotating Cyber Radar Ring */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-[#CBD5E1]" />
                  <div className="absolute inset-0 rounded-full border-2 border-t-[#4DD9FF] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
                  <div className="absolute inset-3 rounded-full border border-dashed border-[#1A2332]/30" />
                  
                  {/* Center Timer */}
                  <div className="flex flex-col items-center justify-center">
                    <Clock className="w-5 h-5 text-[#4DD9FF] animate-pulse mb-1" />
                    <span className="font-tech font-extrabold text-2xl text-[#1A2332] tracking-widest">
                      00:{pad(seconds)}
                    </span>
                    <span className="text-[10px] font-tech text-slate-500 uppercase">EST: 00:15</span>
                  </div>
                </div>

                <p className="mt-4 text-xs font-display uppercase tracking-widest text-[#1A2332] animate-pulse">
                  SEARCHING FOR SUITABLE OPERATORS...
                </p>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center">
                <div className="text-center mb-4">
                  <span className="px-3 py-1 bg-[#131B27] text-[#4DD9FF] text-xs font-bold font-display uppercase tracking-wider clip-chamfer-sm border border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.5)]">
                    CONFIRMATION REQUIRED
                  </span>
                  <p className="text-xs text-slate-600 font-tech font-bold mt-2">
                    ALL OPERATORS MUST CONFIRM READY STATE
                  </p>
                </div>

                {/* 10 Player Slots Grid */}
                <div className="grid grid-cols-5 gap-2 w-full max-w-sm mb-4">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const isReady = readyPlayers.includes(idx);
                    return (
                      <div
                        key={idx}
                        className={`
                          aspect-square flex items-center justify-center clip-chamfer-sm border-2 transition-all
                          ${
                            isReady
                              ? 'bg-[#131B27] border-[#4DD9FF] text-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
                              : 'bg-[#CBD5E1] border-[#94A3B8] text-slate-400'
                          }
                        `}
                      >
                        {isReady ? (
                          <CheckCircle2 className="w-5 h-5 animate-scale" />
                        ) : (
                          <span className="font-tech font-bold text-xs">{idx + 1}</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="text-xs font-tech font-bold text-[#1A2332] mb-3">
                  READY OPERATORS: {readyPlayers.length} / 10
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="relative z-10 flex items-center justify-end gap-3 pt-3 border-t border-[#1A2332]/15">
            {!foundMatch ? (
              <HudButton
                variant="primary"
                size="md"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
              >
                CANCEL QUEUE
              </HudButton>
            ) : (
              <>
                <HudButton
                  variant="outline"
                  size="md"
                  disabled={hasAccepted}
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                  }}
                >
                  DECLINE
                </HudButton>
                <HudButton
                  variant="cta"
                  size="lg"
                  glow
                  disabled={hasAccepted}
                  onClick={handleAccept}
                  className="min-w-[160px]"
                >
                  {hasAccepted ? 'DEPLOYING...' : 'ACCEPT BATTLE'}
                </HudButton>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
