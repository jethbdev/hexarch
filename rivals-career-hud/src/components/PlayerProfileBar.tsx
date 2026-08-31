import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { RankInsignia } from './RankInsignia';
import { getRankTierByRr } from '../data/rankTiers';
import { ChevronDown, RefreshCw, Trophy, Filter, Shield } from 'lucide-react';

interface PlayerProfileBarProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onOpenEditModal: () => void;
  onToggleHeroView?: () => void;
  onOpenRankingModal?: () => void;
}

const SEASONS = [
  'ALL SEASONS',
  'SEASON 0: DAWN',
  'SEASON 1: ETERNAL NIGHT',
  'SEASON 2: CHRONO CLASH',
];

const MODES = [
  'ALL MODES',
  'QUICK MATCH',
  'COMPETITIVE',
  'CONQUEST',
  'DOMINATION',
  'CUSTOM GAME',
];

export const PlayerProfileBar: React.FC<PlayerProfileBarProps> = ({
  profile,
  onUpdateProfile,
  onOpenEditModal,
  onToggleHeroView,
  onOpenRankingModal,
}) => {
  const [seasonDropdownOpen, setSeasonDropdownOpen] = useState(false);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);

  const currentTier = getRankTierByRr(profile.rankRating);

  return (
    <div className="relative z-20 w-full px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3 select-none flex-wrap">
      {/* Left: Tactical Filters (Season & Match Mode) */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 uppercase tracking-wider mr-1 hidden sm:flex">
          <Filter className="w-3.5 h-3.5 text-cyan-400" />
          <span>FILTER:</span>
        </div>

        {/* Seasons Dropdown */}
        <div className="relative">
          <button
            id="filter-season-btn"
            onClick={() => {
              setSeasonDropdownOpen(!seasonDropdownOpen);
              setModeDropdownOpen(false);
            }}
            className="flex items-center justify-between gap-2.5 bg-[#141b28]/95 hover:bg-[#1f2a3d] border border-[#26374d] hover:border-cyan-400/70 px-3.5 py-1.5 min-w-[130px] sm:min-w-[150px] text-xs font-extrabold italic text-slate-200 uppercase tracking-wider transition-all font-hud cursor-pointer shadow"
            style={{ transform: 'skewX(-10deg)' }}
          >
            <span style={{ transform: 'skewX(10deg)' }} className="truncate">
              {profile.selectedSeason}
            </span>
            <ChevronDown style={{ transform: 'skewX(10deg)' }} className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {seasonDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 w-52 bg-[#101622] border border-[#2a384e] shadow-2xl py-1 z-50 rounded-none backdrop-blur-md">
              {SEASONS.map((season) => (
                <button
                  key={season}
                  onClick={() => {
                    onUpdateProfile({ selectedSeason: season });
                    setSeasonDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider font-hud transition-colors cursor-pointer ${
                    profile.selectedSeason === season
                      ? 'bg-[#f5c518] text-black'
                      : 'text-slate-300 hover:bg-[#1c2738] hover:text-white'
                  }`}
                >
                  {season}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modes Dropdown */}
        <div className="relative">
          <button
            id="filter-mode-btn"
            onClick={() => {
              setModeDropdownOpen(!modeDropdownOpen);
              setSeasonDropdownOpen(false);
            }}
            className="flex items-center justify-between gap-2.5 bg-[#141b28]/95 hover:bg-[#1f2a3d] border border-[#26374d] hover:border-cyan-400/70 px-3.5 py-1.5 min-w-[130px] sm:min-w-[150px] text-xs font-extrabold italic text-slate-200 uppercase tracking-wider transition-all font-hud cursor-pointer shadow"
            style={{ transform: 'skewX(-10deg)' }}
          >
            <span style={{ transform: 'skewX(10deg)' }} className="truncate">
              {profile.selectedMode}
            </span>
            <ChevronDown style={{ transform: 'skewX(10deg)' }} className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {modeDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 w-52 bg-[#101622] border border-[#2a384e] shadow-2xl py-1 z-50 rounded-none backdrop-blur-md">
              {MODES.map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    onUpdateProfile({ selectedMode: mode });
                    setModeDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider font-hud transition-colors cursor-pointer ${
                    profile.selectedMode === mode
                      ? 'bg-[#f5c518] text-black'
                      : 'text-slate-300 hover:bg-[#1c2738] hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Quick Rank Clearance Status & Hero Perspective Switcher */}
      <div className="flex items-center gap-2.5">
        {/* Quick Rank Badge / Clearance Button */}
        <button
          id="profile-bar-rank-badge"
          onClick={onOpenRankingModal}
          title="Open Naval Rank Progression Protocol"
          className="relative group flex items-center gap-2 bg-[#121926]/95 hover:bg-[#1c283a] border border-[#26374f] hover:border-amber-400/80 px-3 py-1 shadow transition-all cursor-pointer"
          style={{ transform: 'skewX(-10deg)' }}
        >
          <div style={{ transform: 'skewX(10deg)' }} className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center bg-[#0a0f17] border border-white/10">
              <RankInsignia tierNumber={currentTier.tierNumber} size="sm" className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="text-xs font-black italic tracking-wide font-hud uppercase"
                style={{ color: currentTier.theme.primaryHex }}
              >
                {currentTier.name}
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                {profile.rankRating} RR
              </span>
            </div>
            <Trophy className="w-3.5 h-3.5 text-amber-400 ml-1 group-hover:scale-110 transition-transform" />
          </div>
        </button>

        {/* Hero Perspective Toggle */}
        <button
          id="hero-switch-btn"
          onClick={onToggleHeroView}
          title="Toggle Character Stage View / Preset"
          className="relative group flex items-center justify-center w-8 h-8 bg-[#161c28]/95 hover:bg-[#253045] border border-[#2b394f] text-white shadow transition-all cursor-pointer"
          style={{ transform: 'skewX(-10deg)' }}
        >
          <div style={{ transform: 'skewX(10deg)' }} className="flex items-center justify-center">
            <RefreshCw className="w-3.5 h-3.5 text-slate-200 group-hover:rotate-180 transition-transform duration-300" />
          </div>
        </button>
      </div>
    </div>
  );
};

