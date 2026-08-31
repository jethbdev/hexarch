import React, { useState } from 'react';
import { Commander, CommanderBuffTrait, PlayerProfile, VehicleType } from '../types';
import { INITIAL_COMMANDERS } from '../data/commandersData';
import {
  Shield,
  Zap,
  Waves,
  Crosshair,
  Flame,
  Cpu,
  Sparkles,
  Award,
  Check,
  Lock,
  ChevronRight,
  ArrowUpCircle,
  Play,
  RotateCw,
  Info,
  Radio,
  Star,
  Layers,
  Compass,
  CheckCircle2,
} from 'lucide-react';

interface CommandersViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onNavigateToLoadout: () => void;
  onNavigateToPlay: () => void;
}

export const CommandersView: React.FC<CommandersViewProps> = ({
  profile,
  onUpdateProfile,
  onNavigateToLoadout,
  onNavigateToPlay,
}) => {
  const [commanders, setCommanders] = useState<Commander[]>(INITIAL_COMMANDERS);
  const [selectedCommanderId, setSelectedCommanderId] = useState<string>(
    profile.activeCommanderId || INITIAL_COMMANDERS[0].id
  );
  const [selectedTraitIndex, setSelectedTraitIndex] = useState<number>(0);
  const [previewingDomain, setPreviewingDomain] = useState<VehicleType>('SEA');
  const [modelRotation, setModelRotation] = useState<number>(20);
  const [upgradeNotification, setUpgradeNotification] = useState<string | null>(null);

  const selectedCommander =
    commanders.find((c) => c.id === selectedCommanderId) || commanders[0];

  const currentTrait =
    selectedCommander.bonusTraits[selectedTraitIndex] || selectedCommander.bonusTraits[0];

  const handleEquipCommander = (cmdId: string) => {
    onUpdateProfile({ activeCommanderId: cmdId });
    setUpgradeNotification(`ACTIVE COMMANDER ASSIGNED: ${selectedCommander.name}`);
    setTimeout(() => setUpgradeNotification(null), 2500);
  };

  const handleUpgradeCommander = () => {
    const upgradeCost = selectedCommander.level * 600;
    if (profile.currency < upgradeCost) {
      setUpgradeNotification(`INSUFFICIENT CREDITS! REQUIRES ${upgradeCost} CR`);
      setTimeout(() => setUpgradeNotification(null), 2500);
      return;
    }
    if (selectedCommander.level >= selectedCommander.maxLevel) {
      setUpgradeNotification(`COMMANDER IS ALREADY AT MAX LEVEL (${selectedCommander.maxLevel})`);
      setTimeout(() => setUpgradeNotification(null), 2500);
      return;
    }

    onUpdateProfile({ currency: profile.currency - upgradeCost });
    setCommanders((prev) =>
      prev.map((cmd) =>
        cmd.id === selectedCommander.id
          ? { ...cmd, level: cmd.level + 1 }
          : cmd
      )
    );
    setUpgradeNotification(`COMMANDER PROMOTED TO LEVEL ${selectedCommander.level + 1}! BONUSES MULTIPLIED!`);
    setTimeout(() => setUpgradeNotification(null), 3000);
  };

  const getSpecialtyBadge = (specialty: Commander['specialty']) => {
    switch (specialty) {
      case 'SEA_SUPREMACY':
        return { label: 'SEA SPECIALIST', color: 'text-sky-400 border-sky-500/60 bg-sky-500/10', icon: <Waves className="w-3 h-3" /> };
      case 'LAND_FORTRESS':
        return { label: 'LAND SPECIALIST', color: 'text-orange-400 border-orange-500/60 bg-orange-500/10', icon: <Shield className="w-3 h-3" /> };
      case 'AMPHIBIOUS_BLITZ':
        return { label: 'AMPHIBIOUS SPECIALIST', color: 'text-emerald-400 border-emerald-500/60 bg-emerald-500/10', icon: <Zap className="w-3 h-3" /> };
      case 'TECH_ECONOMY':
        return { label: 'TECH & ECONOMY', color: 'text-purple-400 border-purple-500/60 bg-purple-500/10', icon: <Cpu className="w-3 h-3" /> };
      default:
        return { label: 'TACTICAL STRIKE', color: 'text-rose-400 border-rose-500/60 bg-rose-500/10', icon: <Flame className="w-3 h-3" /> };
    }
  };

  const isEquipped = profile.activeCommanderId === selectedCommander.id;
  const specialtyInfo = getSpecialtyBadge(selectedCommander.specialty);

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-y-auto px-4 sm:px-6 py-2.5 select-none">
      {/* Dynamic Background Radial */}
      <div className="absolute inset-0 bg-radial-gradient from-[#0e1726]/60 via-transparent to-transparent pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-2 border-b border-[#1b2638] pb-2 mb-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-amber-400 flex items-center justify-center text-black font-black font-hud text-sm shadow-[0_0_12px_rgba(245,197,24,0.6)]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black italic tracking-wide text-white font-hud uppercase">
              FLEET COMMANDERS & STRATEGIC BUFF MATRICES
            </h2>
            <span className="text-[10px] font-mono text-cyan-400">
              COMMANDERS PROVIDE PASSIVE FLEET BUFFS & AURA DOCTRINES ◈ PREVIEW DOMAIN BONUSES
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {upgradeNotification && (
            <span className="px-3 py-1 bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-mono font-bold animate-pulse">
              {upgradeNotification}
            </span>
          )}
          <button
            onClick={onNavigateToLoadout}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#162131] hover:bg-[#202f45] border border-cyan-500/60 text-cyan-300 text-xs font-bold font-hud uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span>CUSTOMIZE LOADOUT</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* MAIN TWO-COLUMN COMMANDERS INTERFACE */}
      <div className="relative z-10 grid grid-cols-12 gap-4 flex-1 min-h-0 items-stretch mb-2">
        {/* LEFT COLUMN: COMMANDER ROSTER LIST */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 min-h-0">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-[#1a2538] pb-1">
            <span className="text-amber-400 font-bold uppercase">FLEET COMMAND ROSTER</span>
            <span>{commanders.length} COMMANDERS</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-[280px]">
            {commanders.map((cmd) => {
              const isSelected = selectedCommander.id === cmd.id;
              const isAssigned = profile.activeCommanderId === cmd.id;
              const cmdBadge = getSpecialtyBadge(cmd.specialty);

              return (
                <button
                  key={cmd.id}
                  onClick={() => {
                    setSelectedCommanderId(cmd.id);
                    setSelectedTraitIndex(0);
                  }}
                  className={`w-full p-2.5 text-left transition-all cursor-pointer border relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#17253b] to-[#0f1a2a] border-amber-400 shadow-[0_0_15px_rgba(245,197,24,0.3)]'
                      : 'bg-[#0b101c] border-[#1c283a] hover:bg-[#121a28] hover:border-slate-500'
                  }`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                  }}
                >
                  {isSelected && (
                    <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-amber-400 shadow-[0_0_10px_#f59e0b]" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-10 h-10 flex items-center justify-center font-hud font-black text-sm text-white shadow-md border relative"
                        style={{
                          backgroundColor: `${cmd.colorHex}33`,
                          borderColor: cmd.accentHex,
                        }}
                      >
                        {cmd.specialty === 'SEA_SUPREMACY' ? (
                          <Waves className="w-5 h-5 text-sky-400" />
                        ) : cmd.specialty === 'LAND_FORTRESS' ? (
                          <Shield className="w-5 h-5 text-orange-400" />
                        ) : (
                          <Zap className="w-5 h-5 text-emerald-400" />
                        )}
                      </div>

                      <div>
                        <div className="text-xs sm:text-sm font-hud font-black text-white uppercase tracking-wide">
                          {cmd.name}
                        </div>
                        <div className="text-[10px] font-mono text-cyan-400">
                          {cmd.title}
                        </div>
                      </div>
                    </div>

                    {isAssigned && (
                      <span className="px-2 py-0.5 bg-amber-400 text-black text-[9px] font-black font-hud uppercase tracking-wider flex items-center gap-1">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>

                  {/* Commander Aura Summary */}
                  <div className="mt-2 pt-1.5 border-t border-[#172233] flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-400">CLEARANCE: LV.{cmd.level} / {cmd.maxLevel}</span>
                    <span className="text-amber-300 font-bold">{cmd.synergyBuffs.globalAuraBonus}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: 3D COMMANDER PEDESTAL + DEDICATED BUFF/BONUS PREVIEW AREA */}
        <div className="col-span-12 lg:col-span-8 flex flex-col justify-between gap-3 min-h-0">
          {/* Top 3D Commander Showcase & Pedestal */}
          <div
            className="bg-gradient-to-b from-[#131f32] via-[#0d1624] to-[#070c14] border border-[#22354c] p-4 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[250px]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
            }}
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ backgroundColor: selectedCommander.colorHex }}
            />

            {/* Top Bar on Card */}
            <div className="relative z-10 flex items-center justify-between border-b border-[#1e2d42] pb-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-[10px] font-hud font-black uppercase border ${specialtyInfo.color}`}>
                  {specialtyInfo.label}
                </span>
                <span className="px-2 py-0.5 bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold uppercase">
                  CLEARANCE LV.{selectedCommander.level}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setModelRotation((prev) => (prev + 45) % 360)}
                  className="p-1 bg-[#162233] hover:bg-[#203048] border border-[#2b3d56] text-slate-300 text-xs font-mono flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>ROTATE 3D</span>
                </button>
              </div>
            </div>

            {/* Center 3D Commander Model */}
            <div className="relative z-10 flex flex-col items-center justify-center my-2">
              <div
                className="relative flex items-center justify-center transition-all duration-500 hover:scale-105 cursor-pointer"
                style={{
                  transform: `perspective(600px) rotateY(${modelRotation}deg)`,
                }}
              >
                <div
                  className="w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center text-white border-2 shadow-2xl relative"
                  style={{
                    backgroundColor: `${selectedCommander.colorHex}33`,
                    borderColor: selectedCommander.accentHex,
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    boxShadow: `0 0 35px ${selectedCommander.colorHex}66`,
                  }}
                >
                  {selectedCommander.specialty === 'SEA_SUPREMACY' ? (
                    <Waves className="w-14 h-14 text-cyan-300 animate-pulse" />
                  ) : selectedCommander.specialty === 'LAND_FORTRESS' ? (
                    <Shield className="w-14 h-14 text-orange-300 animate-pulse" />
                  ) : (
                    <Zap className="w-14 h-14 text-emerald-300 animate-pulse" />
                  )}
                </div>
              </div>

              <div className="text-center mt-2">
                <h3 className="text-lg sm:text-xl font-black italic uppercase font-hud text-white tracking-wide">
                  {selectedCommander.name}
                </h3>
                <p className="text-xs text-amber-300 font-mono italic">
                  "{selectedCommander.quote}"
                </p>
              </div>
            </div>

            {/* Action Bar on 3D Stage: Promote / Assign */}
            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[#1b2a3f]">
              <button
                onClick={handleUpgradeCommander}
                disabled={selectedCommander.level >= selectedCommander.maxLevel}
                className="px-3 py-1.5 bg-[#172336] hover:bg-[#22334d] border border-amber-500/60 text-amber-300 font-hud font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
              >
                <ArrowUpCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>PROMOTE (LV.{selectedCommander.level + 1} - {selectedCommander.level * 600} CR)</span>
              </button>

              <button
                onClick={() => handleEquipCommander(selectedCommander.id)}
                className={`px-5 py-2 font-hud font-black italic text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                  isEquipped
                    ? 'bg-amber-400 text-black shadow-[0_0_15px_#f59e0b]'
                    : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:brightness-110 shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <span style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-1.5">
                  {isEquipped ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>CURRENTLY ACTIVE</span>
                    </>
                  ) : (
                    <>
                      <Award className="w-4 h-4" />
                      <span>ASSIGN COMMANDER</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* DEDICATED BUFF & BONUS PREVIEW AREA */}
          {/* ========================================================================= */}
          <div className="bg-[#0b101a] border border-[#1f2b3e] p-3 flex flex-col justify-between">
            {/* Header & Domain Simulator Controls */}
            <div className="flex items-center justify-between border-b border-[#1a2538] pb-1.5 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-hud font-bold text-cyan-300 uppercase">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>COMMANDER BUFF & BONUS PREVIEW AREA</span>
              </div>

              {/* Domain Test Switcher */}
              <div className="flex items-center gap-1 bg-[#121927] p-0.5 border border-[#202f45]">
                {(['SEA', 'LAND', 'AMPHIBIOUS'] as const).map((domain) => (
                  <button
                    key={domain}
                    onClick={() => setPreviewingDomain(domain)}
                    className={`px-2 py-0.5 text-[10px] font-hud font-bold uppercase transition-all cursor-pointer ${
                      previewingDomain === domain
                        ? 'bg-cyan-400 text-black font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {domain}
                  </button>
                ))}
              </div>
            </div>

            {/* Trait Selector Tabs */}
            <div className="grid grid-cols-3 gap-2 mb-2">
              {selectedCommander.bonusTraits.map((trait, idx) => {
                const isTraitSelected = selectedTraitIndex === idx;
                return (
                  <button
                    key={trait.id}
                    onClick={() => setSelectedTraitIndex(idx)}
                    className={`p-2 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                      isTraitSelected
                        ? 'bg-[#18263a] border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                        : 'bg-[#0e1420] border-[#1f2b3e] hover:bg-[#141d2c]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-mono text-amber-400 font-bold uppercase">
                        TRAIT 0{idx + 1} // {trait.category}
                      </span>
                      {isTraitSelected && <Check className="w-3 h-3 text-cyan-400" />}
                    </div>

                    <div className="text-[11px] font-hud font-bold text-white line-clamp-1">
                      {trait.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Trait Preview Showcase Details */}
            <div className="bg-[#101726] p-2.5 border border-cyan-500/40">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-cyan-400 text-black text-[9px] font-hud font-black uppercase">
                    {currentTrait.category} BUFF MATRIX
                  </span>
                  <span className="text-xs font-hud font-black text-white uppercase">
                    {currentTrait.name}
                  </span>
                </div>

                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  ACTIVE IN COMBAT
                </span>
              </div>

              <p className="text-[11px] text-slate-300 font-mono leading-relaxed mt-1">
                {currentTrait.description}
              </p>

              {/* Domain Multiplier Breakdown */}
              <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-[#1a2538] text-[10px] font-mono">
                <div className={`p-1.5 border ${previewingDomain === 'LAND' ? 'bg-orange-500/20 border-orange-400 text-orange-200' : 'bg-[#090f18] border-orange-500/20 text-slate-300'}`}>
                  <span className="text-orange-400 block font-bold text-[9px]">LAND MULTIPLIER</span>
                  <span className="font-bold">{currentTrait.landBoost}</span>
                </div>

                <div className={`p-1.5 border ${previewingDomain === 'SEA' ? 'bg-sky-500/20 border-sky-400 text-sky-200' : 'bg-[#090f18] border-sky-500/20 text-slate-300'}`}>
                  <span className="text-sky-400 block font-bold text-[9px]">SEA MULTIPLIER</span>
                  <span className="font-bold">{currentTrait.seaBoost}</span>
                </div>

                <div className={`p-1.5 border ${previewingDomain === 'AMPHIBIOUS' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-[#090f18] border-emerald-500/20 text-slate-300'}`}>
                  <span className="text-emerald-400 block font-bold text-[9px]">AMPHIBIOUS MULTIPLIER</span>
                  <span className="font-bold">{currentTrait.amphibiousBoost}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
