import React from 'react';
import { RankInsignia } from './RankInsignia';
import { getRankTierByRr, getNextRankTier, getRankProgressPercent } from '../data/rankTiers';
import { Shield, ChevronRight, Award, Trophy } from 'lucide-react';

interface SeasonCardProps {
  seasonTitle: string;
  rankRating: number;
  showRankingView?: boolean;
  onClick?: () => void;
  onOpenRankingModal?: () => void;
}

export const SeasonCard: React.FC<SeasonCardProps> = ({
  seasonTitle,
  rankRating,
  showRankingView = true,
  onClick,
  onOpenRankingModal,
}) => {
  const currentTier = getRankTierByRr(rankRating);
  const nextTier = getNextRankTier(currentTier);
  const progressPercent = getRankProgressPercent(rankRating, currentTier);

  return (
    <div className="flex flex-col w-full h-full select-none">
      {/* Top Header Label */}
      <div className="px-3 py-1.5 bg-[#dbe3eb]/90 border-b border-[#cbd5e1] flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#475569] font-hud">
          {seasonTitle}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (onOpenRankingModal) onOpenRankingModal();
            else if (onClick) onClick();
          }}
          className="flex items-center gap-1 text-[10px] font-black uppercase text-cyan-600 hover:text-cyan-800 font-hud tracking-wide cursor-pointer"
        >
          <Trophy className="w-3 h-3" />
          <span>TIER LADDER</span>
        </button>
      </div>

      {/* Main Card with Angular HUD Style */}
      <div
        id="season-data-card"
        onClick={onClick}
        className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-gradient-to-b from-[#182333] via-[#101926] to-[#0a1019] border border-[#27384f] flex flex-col justify-between p-4 overflow-hidden cursor-pointer group transition-all"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)',
        }}
      >
        {/* Dynamic Background Halo based on rank color */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-500"
          style={{ backgroundColor: currentTier.theme.glowHex }}
        />

        {/* Background Comic Shards & Silhouette */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div
            className="absolute bottom-0 left-0 right-0 h-40 bg-[#070b12]"
            style={{
              clipPath: 'polygon(0 100%, 0 50%, 25% 35%, 50% 60%, 75% 30%, 100% 55%, 100% 100%)',
            }}
          />
          <div
            className="absolute top-8 left-4 w-10 h-16 bg-white/10"
            style={{ clipPath: 'polygon(50% 0, 100% 30%, 80% 100%, 20% 80%, 0 40%)' }}
          />
        </div>

        {/* Top Rank Badge Header */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <div
            className="px-2.5 py-0.5 text-[11px] font-black uppercase font-hud tracking-wider shadow"
            style={{
              backgroundColor: currentTier.theme.primaryHex,
              color: '#000000',
              transform: 'skewX(-10deg)',
            }}
          >
            <span style={{ transform: 'skewX(10deg)' }} className="inline-block">
              {currentTier.tierCode} ◈ {currentTier.shortName}
            </span>
          </div>

          <span className="text-xs font-mono font-bold text-cyan-400 bg-[#0d1520] px-2 py-0.5 border border-[#1e2e42]">
            {rankRating} RR
          </span>
        </div>

        {/* Center Rank Insignia Crest */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto py-2">
          <div className="relative group-hover:scale-105 transition-transform duration-300">
            <RankInsignia
              tierNumber={currentTier.tierNumber}
              size="lg"
              animated
              className="drop-shadow-[0_0_16px_rgba(255,255,255,0.25)]"
            />
          </div>

          {/* Rank Title Metallic Banner */}
          <div
            id="season-data-banner"
            className="relative mt-3 px-5 py-1.5 bg-[#0e1724]/95 border shadow-xl group-hover:border-cyan-400 transition-colors"
            style={{
              borderColor: currentTier.theme.borderHex,
              transform: 'skewX(-10deg)',
            }}
          >
            <div style={{ transform: 'skewX(10deg)' }} className="flex items-center gap-1.5">
              <span
                className="text-base sm:text-lg font-black italic tracking-wider font-hud drop-shadow"
                style={{ color: currentTier.theme.primaryHex }}
              >
                {currentTier.name}
              </span>
            </div>
          </div>

          {/* Clearance Level */}
          <span className="text-[10px] text-slate-400 font-hud uppercase tracking-widest mt-1.5">
            {currentTier.clearance}
          </span>
        </div>

        {/* Bottom Tier RR Progression Bar */}
        <div className="relative z-10 w-full space-y-1 bg-[#090e17]/80 p-2.5 border border-[#1b283a]">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400 font-bold">RR PROGRESSION</span>
            {nextTier ? (
              <span className="text-cyan-400 font-bold">
                {nextTier.minRr - rankRating} RR to {nextTier.name}
              </span>
            ) : (
              <span className="text-amber-400 font-bold">MAX RANK REACHED</span>
            )}
          </div>

          <div className="w-full h-1.5 bg-[#141f2d] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
            <span className="font-mono">{currentTier.minRr} RR</span>
            <span className="font-hud uppercase text-slate-300 font-bold truncate max-w-[130px]">
              Reward: {currentTier.seasonReward}
            </span>
            <span className="font-mono">{nextTier ? nextTier.minRr : 'MAX'}</span>
          </div>
        </div>

        {/* Bottom Left Comic Decal Corner Bracket */}
        <div
          className="absolute bottom-2 left-2 w-5 h-5 bg-cyan-400 pointer-events-none"
          style={{ clipPath: 'polygon(0 100%, 0 0, 30% 0, 30% 70%, 100% 70%, 100% 100%)' }}
        />
      </div>
    </div>
  );
};
