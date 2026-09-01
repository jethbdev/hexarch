import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Radio,
  Shield,
  Zap,
  Target,
  Eye,
  Crosshair,
  Award,
  Sparkles,
  ChevronRight,
  Flame,
  Layers,
  Sliders,
  Check,
  X,
  Swords,
} from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { FilterTabs } from '../common/FilterTabs';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { CommanderProtocol } from '../../types';
import { PROTOCOLS_DATA } from '../../data/mockData';

export interface CommandersScreenProps {
  onSelectCommander?: (protocol: CommanderProtocol) => void;
  activeCommanderId?: string;
}

export const CommandersScreen: React.FC<CommandersScreenProps> = ({
  onSelectCommander,
  activeCommanderId = 'blitz',
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [inspectedCommander, setInspectedCommander] = useState<CommanderProtocol | null>(null);
  const [equippedId, setEquippedId] = useState<string>(activeCommanderId);

  const categories = [
    { key: 'all', label: 'ALL' },
    { key: 'mobility', label: 'MOBILITY' },
    { key: 'defense', label: 'DEFENSE' },
    { key: 'offense', label: 'OFFENSE' },
    { key: 'intel', label: 'INTEL' },
    { key: 'stealth', label: 'STEALTH' },
    { key: 'disruption', label: 'DISRUPT' },
    { key: 'counterattack', label: 'COUNTER' },
    { key: 'utility', label: 'UTILITY' },
  ];

  const filteredCommanders = PROTOCOLS_DATA.filter((c) =>
    activeFilter === 'all' ? true : c.category === activeFilter
  );

  const handleEquip = (commander: CommanderProtocol) => {
    soundEngine.playCta();
    setEquippedId(commander.id);
    if (onSelectCommander) {
      onSelectCommander(commander);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white">
              FLEET COMMANDERS
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5">
            {PROTOCOLS_DATA.length} COMMANDERS & STRATEGIC DOCTRINES AVAILABLE
          </p>
        </div>

        {/* Active Equipped Status Pill */}
        <div className="flex items-center gap-2 bg-[#E8ECF0] dark:bg-[#0E1522] px-3.5 py-1.5 border-2 border-[#94A3B8] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm">
          <span className="text-[10px] font-tech font-bold text-slate-600 dark:text-slate-400 uppercase">ACTIVE DOCTRINE:</span>
          <span className="text-xs font-display font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider">
            {PROTOCOLS_DATA.find((c) => c.id === equippedId)?.commanderName || 'VALE'} (
            {PROTOCOLS_DATA.find((c) => c.id === equippedId)?.heroModifier || '+1 TILE MOVE'})
          </span>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="relative z-20 mb-6">
        <FilterTabs
          tabs={categories}
          active={activeFilter}
          onChange={setActiveFilter}
        />
      </div>

      {/* Commanders Grid Deck */}
      <div className="relative z-20 flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {filteredCommanders.map((cmd) => {
          const isEquipped = cmd.id === equippedId;

          return (
            <motion.div
              key={cmd.id}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundEngine.playClick();
                setInspectedCommander(cmd);
              }}
              className={`
                group relative flex flex-col justify-between p-4 min-h-[360px] cursor-pointer
                bg-[#E8ECF0] dark:bg-[#0E1522] border-2 transition-all duration-200 clip-diagonal-dual shadow-[0_4px_16px_rgba(0,0,0,0.2)]
                ${
                  isEquipped
                    ? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)] bg-white dark:bg-[#121A28]'
                    : 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] hover:bg-white dark:hover:bg-[#121A28] hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)]'
                }
              `}
            >
              {/* Top Banner Tag & Category */}
              <div className="flex items-center justify-between z-10">
                <span
                  className="px-2 py-0.5 text-[9px] font-display font-black uppercase tracking-wider rounded border"
                  style={{
                    color: cmd.colorHex,
                    borderColor: cmd.colorHex,
                    backgroundColor: `${cmd.colorHex}15`,
                  }}
                >
                  {cmd.category.toUpperCase()}
                </span>

                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-bold">
                  {cmd.timing}
                </span>
              </div>

              {/* Character Avatar / Centerpiece */}
              <div className="relative flex-1 flex flex-col items-center justify-center my-3">
                <div
                  className="w-24 h-24 rounded-full border-2 flex items-center justify-center relative shadow-md overflow-hidden"
                  style={{
                    borderColor: cmd.colorHex,
                    background: `radial-gradient(circle, ${cmd.colorHex}25 0%, #0E1522 80%)`,
                  }}
                >
                  <span
                    className="font-display font-black text-4xl uppercase"
                    style={{ color: cmd.colorHex }}
                  >
                    {cmd.commanderName.charAt(0)}
                  </span>
                </div>

                {/* Hero Modifier Ribbon */}
                <div
                  className="mt-3 px-3 py-1 font-display font-black text-xs uppercase tracking-wider clip-chamfer-sm border shadow-sm"
                  style={{
                    backgroundColor: '#131B27',
                    color: cmd.colorHex,
                    borderColor: cmd.colorHex,
                  }}
                >
                  {cmd.heroModifier}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] z-10 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white leading-tight">
                    {cmd.commanderName}
                  </h3>
                  {isEquipped && (
                    <span className="px-1.5 py-0.2 bg-[#10b981] text-white text-[8px] font-tech font-black uppercase rounded">
                      ACTIVE
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase line-clamp-1">
                  {cmd.commanderTitle}
                </span>

                <p className="text-[11px] font-tech text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-tight">
                  {cmd.effect}
                </p>
              </div>

              {/* Hover Overlay Action Badge */}
              <div className="absolute bottom-3 left-4 right-4 py-2 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-xs font-display font-black uppercase tracking-wider text-center clip-chamfer-sm opacity-0 group-hover:opacity-100 transition-all duration-150 z-20 shadow-[0_0_15px_#4DD9FF]">
                INSPECT DOSSIER ›
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Detailed Interactive Commander Dossier Modal */}
      <AnimatePresence>
        {inspectedCommander && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0D141F]/80 backdrop-blur-md select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              className="relative w-full max-w-2xl bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_40px_rgba(77,217,255,0.4)] p-6 overflow-hidden flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#1A2332]/15 pb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="px-2.5 py-0.5 text-xs font-display font-black uppercase clip-chamfer-sm border"
                      style={{
                        backgroundColor: '#131B27',
                        color: inspectedCommander.colorHex,
                        borderColor: inspectedCommander.colorHex,
                      }}
                    >
                      {inspectedCommander.category.toUpperCase()} DOCTRINE
                    </span>
                    <span className="text-xs font-tech font-bold text-slate-500 uppercase">
                      TIMING // {inspectedCommander.timing}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332]">
                    {inspectedCommander.commanderName} — {inspectedCommander.name}
                  </h3>
                  <p className="text-xs font-tech font-bold text-slate-600 uppercase mt-0.5">
                    {inspectedCommander.commanderTitle}
                  </p>
                </div>

                <button
                  onClick={() => setInspectedCommander(null)}
                  className="w-8 h-8 rounded bg-[#131B27] text-white hover:text-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Flavor Directive */}
              <div
                className="p-3 bg-white dark:bg-[#131C2A] text-slate-800 dark:text-slate-200 border-l-4 clip-chamfer-sm border-[#0284C7] dark:border-[#4DD9FF] shadow-sm"
              >
                <p className="text-xs font-tech italic text-slate-700 dark:text-slate-300">
                  "{inspectedCommander.flavor}"
                </p>
              </div>

              {/* Trigger & Effect Mechanics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm">
                  <span className="text-[10px] font-tech font-extrabold text-slate-500 dark:text-slate-400 uppercase block mb-1">
                    TRIGGER CONDITION
                  </span>
                  <p className="text-xs font-tech font-bold text-[#1A2332] dark:text-white leading-relaxed">
                    {inspectedCommander.trigger}
                  </p>
                </div>

                <div className="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm">
                  <span className="text-[10px] font-tech font-extrabold text-slate-500 dark:text-slate-400 uppercase block mb-1">
                    TACTICAL EFFECT
                  </span>
                  <p
                    className="text-xs font-tech font-bold leading-relaxed text-[#0284C7] dark:text-[#4DD9FF]"
                  >
                    {inspectedCommander.effect}
                  </p>
                </div>
              </div>

              {/* Synergies Grid */}
              <div>
                <span className="text-xs font-display font-black uppercase text-[#1A2332] dark:text-white block mb-2 tracking-wider">
                  OPTIMAL BATTLEFRAME SYNERGIES:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {inspectedCommander.synergies.map((syn, idx) => (
                    <div key={idx} className="p-2.5 bg-[#DFE5EC] dark:bg-[#141E2D] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-display font-bold text-xs text-[#1A2332] dark:text-white uppercase">
                          {syn.name}
                        </span>
                        <span className="text-[9px] font-tech px-1.5 py-0.2 bg-[#131B27] text-[#4DD9FF] rounded">
                          {syn.role}
                        </span>
                      </div>
                      <p className="text-[11px] font-tech text-slate-600 dark:text-slate-300 leading-snug">
                        {syn.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Drafting Advisory */}
              <div className="p-3 bg-[#131B27] text-white border border-[#2B3B52] clip-chamfer-sm flex items-start gap-2.5">
                <Target className="w-4 h-4 text-[#4DD9FF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-tech font-extrabold text-[#4DD9FF] uppercase tracking-wider block">
                    TACTICAL DRAFTING ADVICE
                  </span>
                  <p className="text-xs font-tech text-slate-300 mt-0.5 leading-relaxed">
                    {inspectedCommander.draftTip}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1A2332]/15 dark:border-white/10">
                <button
                  onClick={() => setInspectedCommander(null)}
                  className="px-4 py-2 text-xs font-display font-black uppercase text-slate-600 dark:text-slate-400 hover:text-[#1A2332] dark:hover:text-white"
                >
                  CLOSE
                </button>

                <HudButton
                  variant={equippedId === inspectedCommander.id ? 'outline' : 'cta'}
                  size="md"
                  glow={equippedId !== inspectedCommander.id}
                  onClick={() => {
                    handleEquip(inspectedCommander);
                    setInspectedCommander(null);
                  }}
                  leftIcon={equippedId === inspectedCommander.id ? <Check className="w-4 h-4 text-[#10b981]" /> : undefined}
                >
                  {equippedId === inspectedCommander.id ? 'ACTIVE DOCTRINE' : 'EQUIP DOCTRINE'}
                </HudButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
