import React from 'react';
import {
  TimePlayedIcon,
  MatchesPlayedIcon,
  WinsIcon,
  KOsIcon,
  AssistsIcon,
  BestKoStreakIcon,
  HonorHexagonBadge,
} from './HudIcons';
import { PlayerStats } from '../types';
import { Plus } from 'lucide-react';

interface BasicStatsPanelProps {
  stats: PlayerStats;
  badges: (string | null)[];
  honorTitle?: string;
  onSelectBadgeSlot?: (index: number) => void;
  onEditStats?: () => void;
}

export const BasicStatsPanel: React.FC<BasicStatsPanelProps> = ({
  stats,
  badges,
  honorTitle = 'Reliable',
  onSelectBadgeSlot,
  onEditStats,
}) => {
  return (
    <div className="flex flex-col w-full h-full bg-white/95 border border-[#cbd5e1] shadow-2xl overflow-hidden select-none">
      {/* Top Header: "BASIC STATS" */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#dbe3eb]/90 border-b border-[#cbd5e1]">
        <h3 className="text-sm font-black uppercase tracking-wider text-[#334155] font-hud">
          BASIC STATS
        </h3>
        <button
          onClick={onEditStats}
          className="text-[11px] font-bold text-slate-500 hover:text-slate-800 uppercase tracking-wider font-hud cursor-pointer"
        >
          Customize Stats
        </button>
      </div>

      {/* 3x2 Grid for the 6 Core Metrics */}
      <div className="grid grid-cols-3 divide-x divide-[#e2e8f0] border-b border-[#cbd5e1] bg-white">
        {/* Metric 1: Time Played */}
        <div
          id="stat-time-played"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors border-b border-[#e2e8f0]"
        >
          <div className="flex-shrink-0">
            <TimePlayedIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              Time Played
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
                {stats.timePlayedMins}
              </span>
              <span className="text-xs font-extrabold text-[#475569] font-hud uppercase">
                MINS
              </span>
            </div>
          </div>
        </div>

        {/* Metric 2: Matches Played */}
        <div
          id="stat-matches-played"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors border-b border-[#e2e8f0]"
        >
          <div className="flex-shrink-0">
            <MatchesPlayedIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              Matches Played
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
              {stats.matchesPlayed}
            </span>
          </div>
        </div>

        {/* Metric 3: Wins */}
        <div
          id="stat-wins"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors border-b border-[#e2e8f0]"
        >
          <div className="flex-shrink-0">
            <WinsIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              Wins
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
              {stats.wins}
            </span>
          </div>
        </div>

        {/* Metric 4: KOs */}
        <div
          id="stat-kos"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors"
        >
          <div className="flex-shrink-0">
            <KOsIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              KOs
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
              {stats.kos}
            </span>
          </div>
        </div>

        {/* Metric 5: Assists */}
        <div
          id="stat-assists"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors"
        >
          <div className="flex-shrink-0">
            <AssistsIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              Assists
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
              {stats.assists}
            </span>
          </div>
        </div>

        {/* Metric 6: Best KO Streak */}
        <div
          id="stat-best-ko-streak"
          className="p-4 sm:p-5 flex items-center gap-3.5 hover:bg-slate-50/80 transition-colors"
        >
          <div className="flex-shrink-0">
            <BestKoStreakIcon className="w-10 h-10 sm:w-11 sm:h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-[#64748b] font-hud tracking-wide">
              Best KO Streak
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#1e293b] font-hud tracking-tight leading-none">
              {stats.bestKoStreak}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Panels: ACHIEVEMENT BADGES & HONOR */}
      <div className="grid grid-cols-12 divide-x divide-[#cbd5e1] flex-1 bg-white">
        {/* Left Sub-Section: ACHIEVEMENT BADGES (cols 1-8) */}
        <div className="col-span-8 flex flex-col">
          <div className="px-4 py-1.5 bg-[#dbe3eb]/90 border-b border-[#cbd5e1]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#334155] font-hud">
              ACHIEVEMENT BADGES
            </h4>
          </div>

          <div className="flex-1 p-4 flex items-center justify-around gap-4 bg-white">
            {/* Slot 1 */}
            <div
              id="badge-slot-0"
              onClick={() => onSelectBadgeSlot && onSelectBadgeSlot(0)}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Diamond Outer with dashed border */}
                <div className="absolute inset-0 border-2 border-dashed border-[#94a3b8] group-hover:border-cyan-500 clip-badge-diamond bg-slate-50 transition-colors" />
                <div className="relative z-10 w-10 h-10 bg-slate-100/90 clip-badge-diamond flex items-center justify-center">
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400 font-mono tracking-widest">
                {badges[0] || '--'}
              </span>
            </div>

            {/* Divider between badge slots */}
            <div className="h-12 w-[1px] bg-[#e2e8f0]" />

            {/* Slot 2 */}
            <div
              id="badge-slot-1"
              onClick={() => onSelectBadgeSlot && onSelectBadgeSlot(1)}
              className="flex flex-col items-center gap-2 cursor-pointer group"
            >
              <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Diamond Outer with dashed border */}
                <div className="absolute inset-0 border-2 border-dashed border-[#94a3b8] group-hover:border-cyan-500 clip-badge-diamond bg-slate-50 transition-colors" />
                <div className="relative z-10 w-10 h-10 bg-slate-100/90 clip-badge-diamond flex items-center justify-center">
                  <Plus className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400 font-mono tracking-widest">
                {badges[1] || '--'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Sub-Section: HONOR (cols 9-12) */}
        <div className="col-span-4 flex flex-col">
          <div className="px-4 py-1.5 bg-[#dbe3eb]/90 border-b border-[#cbd5e1]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#334155] font-hud">
              HONOR
            </h4>
          </div>

          <div
            id="honor-badge-container"
            className="flex-1 p-3 flex flex-col items-center justify-center gap-1.5 bg-white"
          >
            <HonorHexagonBadge className="w-14 h-14" />
            <span
              id="honor-title"
              className="text-xs sm:text-sm font-black text-[#1e293b] font-hud tracking-wide"
            >
              {honorTitle}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
