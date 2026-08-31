import React from 'react';
import { X, ShieldCheck, Zap, Award, Flame, Target, Trophy, Swords } from 'lucide-react';

interface BadgeSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  slotIndex: number;
  equippedBadges: (string | null)[];
  onSelectBadge: (slotIndex: number, badgeName: string | null) => void;
}

const AVAILABLE_BADGES = [
  { name: 'Gamma Force', desc: 'Deal over 50,000 damage in a single match', icon: Flame, color: 'text-emerald-400' },
  { name: 'Ace Sharpshooter', desc: 'Achieve 10+ critical final blows', icon: Target, color: 'text-cyan-400' },
  { name: 'Vanguard Wall', desc: 'Absorb 40,000 damage without falling', icon: ShieldCheck, color: 'text-blue-400' },
  { name: 'Flawless MVP', desc: 'Win match with highest combat score', icon: Trophy, color: 'text-amber-400' },
  { name: 'Overcharge', desc: 'Trigger Team-Up ability 5 times', icon: Zap, color: 'text-yellow-400' },
  { name: 'Relentless KO', desc: 'Score a 10-player KO streak', icon: Swords, color: 'text-rose-400' },
  { name: 'Heroic Valor', desc: 'Complete 100 competitive matches', icon: Award, color: 'text-purple-400' },
];

export const BadgeSelectionModal: React.FC<BadgeSelectionModalProps> = ({
  isOpen,
  onClose,
  slotIndex,
  equippedBadges,
  onSelectBadge,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-md bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                EQUIP ACHIEVEMENT BADGE
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">Loadout Slot {slotIndex + 1}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badge List */}
        <div className="p-6 bg-[#0d131f] space-y-2 max-h-80 overflow-y-auto">
          {/* Unequip option */}
          <button
            onClick={() => {
              onSelectBadge(slotIndex, null);
              onClose();
            }}
            className="w-full flex items-center justify-between p-3 bg-[#090e17] hover:bg-[#151f2e] border border-[#1b283b] text-left transition-colors cursor-pointer"
          >
            <span className="text-xs font-bold text-slate-400 font-hud uppercase">
              None / Empty Slot (--)
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Unequip</span>
          </button>

          {AVAILABLE_BADGES.map((badge) => {
            const Icon = badge.icon;
            const isEquipped = equippedBadges[slotIndex] === badge.name;
            return (
              <button
                key={badge.name}
                onClick={() => {
                  onSelectBadge(slotIndex, badge.name);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 p-3 text-left transition-all border cursor-pointer ${
                  isEquipped
                    ? 'bg-[#152336] border-cyan-400 shadow-md'
                    : 'bg-[#090e17] hover:bg-[#151f2e] border-[#1b283b]'
                }`}
              >
                <div className="w-9 h-9 bg-slate-900 border border-slate-700 clip-badge-diamond flex items-center justify-center flex-shrink-0">
                  <Icon className={`w-4 h-4 ${badge.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black uppercase font-hud text-white truncate">
                      {badge.name}
                    </span>
                    {isEquipped && (
                      <span className="text-[10px] font-bold text-cyan-400 font-hud uppercase">
                        Equipped
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1 font-mono">{badge.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Bar */}
        <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};
