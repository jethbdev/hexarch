import React, { useState } from 'react';
import { RankTier } from '../types';
import { RANK_TIERS, getRankTierByRr, getRankProgressPercent, getNextRankTier } from '../data/rankTiers';
import { RankInsignia } from './RankInsignia';
import {
  X,
  Lock,
  CheckCircle2,
  Shield,
  Award,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Sliders,
  Gift,
  Zap,
} from 'lucide-react';

interface RankProgressionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRr: number;
  onUpdateRr: (newRr: number) => void;
}

export const RankProgressionModal: React.FC<RankProgressionModalProps> = ({
  isOpen,
  onClose,
  currentRr,
  onUpdateRr,
}) => {
  const currentTier = getRankTierByRr(currentRr);
  const [selectedTier, setSelectedTier] = useState<RankTier>(currentTier);
  const nextTier = getNextRankTier(currentTier);
  const progressPercent = getRankProgressPercent(currentRr, currentTier);

  if (!isOpen) return null;

  const isTierUnlocked = (tier: RankTier) => currentRr >= tier.minRr;
  const isCurrentTier = (tier: RankTier) => tier.id === currentTier.id;

  const getRewardIcon = (type: RankTier['rewardType']) => {
    switch (type) {
      case 'DECAL':
      case 'CAMO':
        return <Shield className="w-4 h-4 text-cyan-400" />;
      case 'WEAPON_TRIM':
      case 'HULL_PLATING':
        return <Zap className="w-4 h-4 text-emerald-400" />;
      case 'CREST_SFX':
      case 'AURA_TITLE':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'BANNER':
      case 'HOLO_AVATAR':
        return <Award className="w-4 h-4 text-amber-400" />;
      default:
        return <Gift className="w-4 h-4 text-yellow-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        }}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center text-black font-black font-hud text-base">
              ◈
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud flex items-center gap-2">
                FLEET RANKING PROTOCOL
                <span className="text-xs font-bold px-2 py-0.5 bg-[#1e2a3d] text-cyan-400 border border-cyan-500/30 rounded-none font-mono">
                  SEASON 01
                </span>
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Naval Command Rating (RR) & Seasonal Progression Clearance Ladder
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Two-Column Layout */}
        <div className="flex-1 grid grid-cols-12 gap-0 overflow-hidden min-h-0">
          {/* Left Column: 8-Tier Ladder Carousel / List (Cols 1-7) */}
          <div className="col-span-12 lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#223249] bg-[#090e17] overflow-y-auto p-4 space-y-2.5">
            <div className="flex items-center justify-between pb-1 border-b border-[#1e2c40] px-1">
              <span className="text-xs font-black uppercase text-slate-400 font-hud tracking-wider">
                NAVAL TIER PROGRESSION LADDER
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                CURRENT: {currentRr} RR ({currentTier.name})
              </span>
            </div>

            {RANK_TIERS.map((tier) => {
              const unlocked = isTierUnlocked(tier);
              const isCurrent = isCurrentTier(tier);
              const isSelected = selectedTier.id === tier.id;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier)}
                  className={`relative p-3 transition-all cursor-pointer border flex items-center gap-3.5 group ${
                    isSelected
                      ? 'bg-[#152336] border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                      : isCurrent
                      ? 'bg-[#111e2f] border-amber-500/80 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                      : unlocked
                      ? 'bg-[#0e1622] hover:bg-[#131d2c] border-[#1f2d42]'
                      : 'bg-[#080d15] hover:bg-[#0d1420] border-[#172233] opacity-80'
                  }`}
                  style={{
                    clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)',
                  }}
                >
                  {/* Left Tier Insignia */}
                  <div className="relative flex-shrink-0 w-12 h-12 flex items-center justify-center bg-[#070b12] border border-[#1e2a3c]">
                    <RankInsignia tierNumber={tier.tierNumber} size="md" />
                    {isCurrent && (
                      <div className="absolute -top-1.5 -left-1.5 px-1 py-0.2 bg-amber-400 text-black text-[9px] font-black font-hud tracking-tighter">
                        ACTIVE
                      </div>
                    )}
                  </div>

                  {/* Tier Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 font-mono">
                          {tier.tierCode}
                        </span>
                        {isCurrent ? (
                          <span className="px-1.5 py-0.2 bg-amber-500/20 border border-amber-400/60 text-amber-300 text-[10px] font-black font-hud uppercase tracking-wider">
                            CURRENT RANK
                          </span>
                        ) : unlocked ? (
                          <span className="flex items-center gap-0.5 text-[10px] text-emerald-400 font-bold font-hud">
                            <CheckCircle2 className="w-3 h-3" /> UNLOCKED
                          </span>
                        ) : (
                          <span className="flex items-center gap-0.5 text-[10px] text-slate-500 font-mono font-bold">
                            <Lock className="w-3 h-3" /> {tier.requiredRrText}
                          </span>
                        )}
                      </div>

                      <span className="text-xs font-mono font-bold text-slate-300">
                        {tier.rrRangeText}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between mt-0.5">
                      <h4
                        className="text-base font-black italic uppercase tracking-wide font-hud drop-shadow"
                        style={{ color: tier.theme.primaryHex }}
                      >
                        {tier.name}
                      </h4>
                      <span className="text-[11px] text-slate-400 font-hud truncate max-w-[200px]">
                        Reward: {tier.seasonReward}
                      </span>
                    </div>
                  </div>

                  {/* Chevron Right indicator */}
                  <ChevronRight
                    className={`w-4 h-4 flex-shrink-0 transition-transform ${
                      isSelected ? 'text-cyan-400 translate-x-1' : 'text-slate-600 group-hover:text-slate-400'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Right Column: Selected Tier Showcase & Live RR Simulator (Cols 8-12) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between p-5 bg-[#0e1522] overflow-y-auto">
            {/* Selected Rank Inspector Card */}
            <div className="space-y-4">
              {/* Card Banner */}
              <div
                className={`relative p-5 border shadow-2xl overflow-hidden`}
                style={{
                  background: `linear-gradient(145deg, ${selectedTier.theme.cardBg} 0%, #0c121c 100%)`,
                  borderColor: selectedTier.theme.borderHex,
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
                }}
              >
                {/* Background Halo Glow */}
                <div
                  className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
                  style={{ backgroundColor: selectedTier.theme.glowHex }}
                />

                {/* Top Badge: Tier & Clearance */}
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div
                    className="px-2.5 py-0.5 text-xs font-black italic uppercase font-hud tracking-wider"
                    style={{
                      backgroundColor: selectedTier.theme.primaryHex,
                      color: '#000000',
                      transform: 'skewX(-10deg)',
                    }}
                  >
                    <span style={{ transform: 'skewX(10deg)' }} className="inline-block">
                      {selectedTier.tierCode} ◈ {selectedTier.name}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400">
                    {selectedTier.rrRangeText}
                  </span>
                </div>

                {/* Center Giant Insignia Showcase */}
                <div className="py-4 flex flex-col items-center justify-center relative z-10">
                  <RankInsignia
                    tierNumber={selectedTier.tierNumber}
                    size="xl"
                    animated
                    className="drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  />
                  <h3
                    className="text-2xl sm:text-3xl font-black italic tracking-wide uppercase font-hud mt-2 drop-shadow-md"
                    style={{ color: selectedTier.theme.primaryHex }}
                  >
                    {selectedTier.name}
                  </h3>
                  <p className="text-xs text-center text-slate-300 font-hud max-w-sm mt-1 leading-relaxed">
                    {selectedTier.description}
                  </p>
                </div>

                {/* Clearance Badge Section */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between relative z-10">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-hud">
                      SECURITY CLEARANCE
                    </span>
                    <span className="text-xs font-black text-white font-hud tracking-wider">
                      {selectedTier.clearance}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-black/40 border border-white/10 text-xs font-mono text-cyan-300">
                    <Shield className="w-3.5 h-3.5 text-cyan-400" />
                    <span>LEVEL {selectedTier.tierNumber}</span>
                  </div>
                </div>

                {/* Season Exclusive Reward Section */}
                <div className="mt-3 p-3 bg-black/50 border border-white/10 flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 bg-slate-900 border border-white/20 flex items-center justify-center clip-badge-diamond flex-shrink-0">
                    {getRewardIcon(selectedTier.rewardType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-amber-400 uppercase font-hud flex items-center gap-1">
                      <Gift className="w-3 h-3" /> SEASON 01 EXCLUSIVE REWARD
                    </span>
                    <p className="text-xs font-black text-white font-hud truncate">
                      {selectedTier.seasonReward}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Interactive RR Simulator Controls */}
            <div className="mt-4 pt-4 border-t border-[#223249] bg-[#0b1019] p-3 border border-[#1e2a3c]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-cyan-400 font-hud tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" /> LIVE RR SIMULATOR & TESTER
                </span>
                <span className="text-xs font-mono font-bold text-white bg-[#192333] px-2 py-0.5 border border-[#2b3c54]">
                  {currentRr} RR
                </span>
              </div>

              {/* Progress Slider */}
              <input
                type="range"
                min={0}
                max={3200}
                step={25}
                value={currentRr}
                onChange={(e) => onUpdateRr(parseInt(e.target.value) || 0)}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 mb-2"
              />

              {/* Quick Preset Buttons for Every Tier */}
              <div className="grid grid-cols-4 gap-1.5 mt-2">
                {RANK_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => {
                      onUpdateRr(tier.minRr);
                      setSelectedTier(tier);
                    }}
                    className={`px-1.5 py-1 text-[10px] font-black uppercase font-hud truncate transition-colors cursor-pointer border ${
                      currentTier.id === tier.id
                        ? 'bg-amber-500 text-black border-amber-300 font-black'
                        : 'bg-[#121a28] hover:bg-[#1d293d] text-slate-300 border-[#223249]'
                    }`}
                  >
                    T{tier.tierNumber} ({tier.minRr})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="px-6 py-2.5 bg-[#0a0f17] border-t border-[#223249] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-400 font-mono">
            <span>Active Rank:</span>
            <span className="font-bold text-white font-hud text-sm" style={{ color: currentTier.theme.primaryHex }}>
              {currentTier.name} ({currentRr} RR)
            </span>
            {nextTier && (
              <span className="text-slate-500">
                • {nextTier.minRr - currentRr} RR needed for {nextTier.name}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-[#f5c518] hover:bg-[#fed330] text-black font-black uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer shadow-lg"
          >
            CONFIRM & RETURN
          </button>
        </div>
      </div>
    </div>
  );
};
