import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Swords, Trophy, Flame, Shield, Users, Crosshair } from 'lucide-react';
import { GameModeType, GameModeInfo } from '../../types';
import { HudButton } from '../common/HudButton';
import { soundEngine } from '../../tokens/theme';

export interface ModeSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMode: GameModeType;
  onSelectMode: (mode: GameModeType) => void;
  onStartQueue: () => void;
}

export const ModeSelectModal: React.FC<ModeSelectModalProps> = ({
  isOpen,
  onClose,
  selectedMode,
  onSelectMode,
  onStartQueue,
}) => {
  if (!isOpen) return null;

  const modes: GameModeInfo[] = [
    {
      id: 'ranked',
      title: 'Aspirant Ranked',
      subtitle: 'COMPETITIVE PROTOCOL',
      players: '5v5 Pick & Ban',
      mapName: 'Sanctuary Grid 01',
      bannerColor: 'border-[#4DD9FF]',
      tag: 'STAR POINTS ENABLED',
    },
    {
      id: 'classic',
      title: 'Standard Match',
      subtitle: 'TACTICAL 5V5',
      players: '5v5 Free Select',
      mapName: 'Cyber Frontier',
      bannerColor: 'border-[#CBD5E1]',
      tag: 'HERO MASTERY EXP',
    },
    {
      id: 'brawl',
      title: 'Nanite Brawl',
      subtitle: 'SINGLE LANE CHAOS',
      players: '5v5 Random Pick',
      mapName: 'Linear Core Bridge',
      bannerColor: 'border-[#CBD5E1]',
      tag: 'FAST PACED',
    },
    {
      id: 'protocol_clash',
      title: 'Aegis Clash',
      subtitle: 'LIMITED TIME EVENT',
      players: '3v3v3 Boss Arena',
      mapName: 'Valkyrie Spire',
      bannerColor: 'border-[#4DD9FF]',
      tag: 'SPECIAL EVENT',
    },
  ];

  const handleSelect = (id: GameModeType) => {
    soundEngine.playClick();
    onSelectMode(id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D141F]/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          className="relative w-full max-w-2xl p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_35px_rgba(77,217,255,0.4)]"
        >
          <div className="absolute inset-0 bg-speed-lines opacity-40 pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#1A2332]/15 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-[#4DD9FF] rotate-45 shadow-[0_0_8px_#4DD9FF]" />
              <h3 className="text-lg font-bold font-display uppercase tracking-wider text-[#1A2332] leading-none">
                DEPLOYMENT MODE SELECTOR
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

          {/* Modes Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-5">
            {modes.map((mode) => {
              const isSelected = selectedMode === mode.id;
              return (
                <div
                  key={mode.id}
                  onClick={() => handleSelect(mode.id)}
                  className={`
                    relative p-4 flex flex-col justify-between cursor-pointer
                    clip-chamfer-md border-2 transition-all duration-150
                    ${
                      isSelected
                        ? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.45)]'
                        : 'bg-[#DFE5EC] text-[#1A2332] border-[#CBD5E1] hover:bg-white hover:border-[#4DD9FF]'
                    }
                  `}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-tech font-extrabold uppercase px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF]/40'
                          : 'bg-[#CBD5E1] text-[#1A2332]'
                      }`}
                    >
                      {mode.tag}
                    </span>
                    <span className="text-xs font-tech font-bold text-slate-400">
                      {mode.players}
                    </span>
                  </div>

                  <div>
                    <h4
                      className={`text-base font-extrabold font-display uppercase tracking-wide leading-tight ${
                        isSelected ? 'text-[#4DD9FF]' : 'text-[#1A2332]'
                      }`}
                    >
                      {mode.title}
                    </h4>
                    <p
                      className={`text-xs font-tech mt-0.5 ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      MAP // {mode.mapName}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-xs font-tech">
                    <span className={isSelected ? 'text-[#4DD9FF]' : 'text-slate-500'}>
                      {mode.subtitle}
                    </span>
                    {isSelected && (
                      <span className="font-display text-[11px] font-bold text-[#4DD9FF] uppercase tracking-wider">
                        ACTIVE SELECTED
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-end gap-3 pt-3 border-t border-[#1A2332]/15">
            <HudButton
              variant="secondary"
              size="md"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
            >
              CLOSE
            </HudButton>

            <HudButton
              variant="cta"
              size="md"
              glow
              onClick={() => {
                onClose();
                onStartQueue();
              }}
            >
              CONFIRM & QUEUE
            </HudButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
