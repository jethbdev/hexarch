import React, { useState } from 'react';
import { PlayerProfile, PlayerStats, MatchHistoryItem } from '../types';
import { SeasonCard } from './SeasonCard';
import { BasicStatsPanel } from './BasicStatsPanel';
import { HeroStage } from './HeroStage';
import { PlayerProfileBar } from './PlayerProfileBar';
import { MOCK_MATCH_HISTORY } from '../data/matchHistoryData';
import {
  History,
  BarChart3,
  User,
  Shield,
  Swords,
  Trophy,
  Flame,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Filter,
  X,
  Crosshair,
  Heart,
  Eye,
} from 'lucide-react';

interface ProfileViewProps {
  profile: PlayerProfile;
  stats: PlayerStats;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onOpenEditModal: () => void;
  onOpenRankingModal: () => void;
  onSelectBadgeSlot: (index: number) => void;
}

type ProfileSubSection = 'MATCH_HISTORY' | 'BASIC_STATS' | 'HERO_STAGE';
type MatchOutcomeFilter = 'ALL' | 'VICTORIES' | 'DEFEATS';

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  stats,
  onUpdateProfile,
  onOpenEditModal,
  onOpenRankingModal,
  onSelectBadgeSlot,
}) => {
  const [activeSection, setActiveSection] = useState<ProfileSubSection>('MATCH_HISTORY');
  const [outcomeFilter, setOutcomeFilter] = useState<MatchOutcomeFilter>('ALL');
  const [selectedMatch, setSelectedMatch] = useState<MatchHistoryItem | null>(null);

  const filteredMatches = MOCK_MATCH_HISTORY.filter((match) => {
    if (outcomeFilter === 'VICTORIES') return match.outcome === 'VICTORY';
    if (outcomeFilter === 'DEFEATS') return match.outcome === 'DEFEAT';
    return true;
  });

  return (
    <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-hidden select-none">
      {/* Sub Filter Toolbar (Seasons, Modes & Rank Quick Status) */}
      <PlayerProfileBar
        profile={profile}
        onUpdateProfile={onUpdateProfile}
        onOpenEditModal={onOpenEditModal}
        onToggleHeroView={onOpenEditModal}
        onOpenRankingModal={onOpenRankingModal}
      />

      {/* Main Profile Grid Layout */}
      <div className="flex-1 w-full px-4 sm:px-6 py-2 grid grid-cols-12 gap-4 items-stretch min-h-0 overflow-hidden">
        {/* Left Column (Cols 1-4 lg: 1-3): Season Card with Rank Insignia & Clearance */}
        <div className="col-span-12 md:col-span-4 lg:col-span-3 flex flex-col min-h-0 shadow-lg">
          <SeasonCard
            rankRating={profile.rankRating}
            onOpenRankModal={onOpenRankingModal}
            seasonName={profile.selectedSeason}
          />
        </div>

        {/* Right / Center Column (Cols 4-12 lg: 4-12): Profile Dossier Hub with Sub-Tabs */}
        <div className="col-span-12 md:col-span-8 lg:col-span-9 flex flex-col min-h-0 bg-[#0c121e]/90 border border-[#1f2d42] shadow-2xl overflow-hidden">
          {/* Sub Navigation Tabs */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#0f1726] border-b border-[#22334a]">
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setActiveSection('MATCH_HISTORY')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer ${
                  activeSection === 'MATCH_HISTORY'
                    ? 'bg-[#f5c518] text-black shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <History className="w-3.5 h-3.5" style={{ transform: 'skewX(8deg)' }} />
                <span style={{ transform: 'skewX(8deg)' }}>MATCH HISTORY ({MOCK_MATCH_HISTORY.length})</span>
              </button>

              <button
                onClick={() => setActiveSection('BASIC_STATS')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer ${
                  activeSection === 'BASIC_STATS'
                    ? 'bg-cyan-400 text-black shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <BarChart3 className="w-3.5 h-3.5" style={{ transform: 'skewX(8deg)' }} />
                <span style={{ transform: 'skewX(8deg)' }}>CAREER METRICS</span>
              </button>

              <button
                onClick={() => setActiveSection('HERO_STAGE')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer ${
                  activeSection === 'HERO_STAGE'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <User className="w-3.5 h-3.5" style={{ transform: 'skewX(8deg)' }} />
                <span style={{ transform: 'skewX(8deg)' }}>HERO STAGE</span>
              </button>
            </div>

            {/* If in Match History: Outcome filters */}
            {activeSection === 'MATCH_HISTORY' && (
              <div className="flex items-center gap-1 text-[11px] font-mono">
                {(['ALL', 'VICTORIES', 'DEFEATS'] as MatchOutcomeFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setOutcomeFilter(f)}
                    className={`px-2 py-0.5 border cursor-pointer uppercase ${
                      outcomeFilter === f
                        ? 'bg-slate-200 text-black border-white font-bold'
                        : 'bg-[#141d2d] text-slate-400 border-[#26374f] hover:text-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Body Content */}
          <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4">
            {activeSection === 'MATCH_HISTORY' ? (
              <div className="flex flex-col gap-2.5">
                {/* Recent Performance Summary Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#080d16] p-2.5 border border-[#1c293d] text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400">LAST 20 WIN RATE</span>
                    <div className="text-base font-black font-hud text-emerald-400">71.4% (5W - 2L)</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">AVERAGE K/D/A</span>
                    <div className="text-base font-black font-mono text-cyan-300">22.1 / 4.0 / 14.8</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">NET RR DELTA</span>
                    <div className="text-base font-black font-mono text-amber-400">+88 RR GAINED</div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">MOST PLAYED HERO</span>
                    <div className="text-base font-black font-hud text-white">Iron Man (3 Matches)</div>
                  </div>
                </div>

                {/* Match Cards List */}
                <div className="space-y-2">
                  {filteredMatches.map((match) => {
                    const isWin = match.outcome === 'VICTORY';
                    return (
                      <div
                        key={match.id}
                        onClick={() => setSelectedMatch(match)}
                        className={`relative p-3 border transition-all duration-150 cursor-pointer flex items-center justify-between flex-wrap gap-3 ${
                          isWin
                            ? 'bg-[#0f1b2b]/95 hover:bg-[#15243a] border-emerald-500/40 hover:border-emerald-400'
                            : 'bg-[#1a1219]/95 hover:bg-[#261822] border-rose-500/40 hover:border-rose-400'
                        }`}
                        style={{
                          clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
                        }}
                      >
                        {/* Left Side: Outcome Indicator & Hero Info */}
                        <div className="flex items-center gap-3">
                          {/* Outcome Flag */}
                          <div
                            className={`w-20 py-1.5 flex flex-col items-center justify-center font-hud font-black italic text-xs tracking-wider ${
                              isWin ? 'bg-emerald-500 text-black' : 'bg-rose-600 text-white'
                            }`}
                          >
                            <span>{match.outcome}</span>
                            <span className="text-[9px] font-mono font-bold not-italic">{match.score}</span>
                          </div>

                          {/* Hero Avatar & Role */}
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-10 h-10 flex items-center justify-center font-hud font-black text-xs text-white shadow"
                              style={{ backgroundColor: match.heroAvatarColor }}
                            >
                              {match.heroName.slice(0, 2).toUpperCase()}
                            </div>

                            <div className="flex flex-col text-left">
                              <div className="flex items-center gap-2">
                                <span className="font-hud font-black text-sm text-white">{match.heroName}</span>
                                {match.isMvp && (
                                  <span className="px-1.5 py-0.2 bg-amber-400 text-black text-[8px] font-black font-hud uppercase">
                                    MVP
                                  </span>
                                )}
                                {match.isSvp && (
                                  <span className="px-1.5 py-0.2 bg-slate-300 text-black text-[8px] font-black font-hud uppercase">
                                    SVP
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-slate-400">
                                {match.gameMode} ◈ {match.mapName}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Center Stats: K/D/A & Combat Output */}
                        <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs">
                          <div className="flex flex-col text-center">
                            <span className="text-[10px] text-slate-400">K / D / A</span>
                            <span className="font-bold text-slate-200">
                              {match.kills} / <span className="text-rose-400">{match.deaths}</span> / {match.assists}
                            </span>
                          </div>

                          <div className="flex flex-col text-center hidden sm:flex">
                            <span className="text-[10px] text-slate-400">DMG DEALT</span>
                            <span className="font-bold text-amber-300">{match.damageDealt.toLocaleString()}</span>
                          </div>

                          <div className="flex flex-col text-center hidden md:flex">
                            <span className="text-[10px] text-slate-400">DURATION</span>
                            <span className="text-slate-300">{match.duration}</span>
                          </div>
                        </div>

                        {/* Right Side: RR Delta & Time */}
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col text-right">
                            <span
                              className={`text-sm font-black font-mono ${
                                match.rrChange > 0 ? 'text-emerald-400' : 'text-rose-400'
                              }`}
                            >
                              {match.rrChange > 0 ? `+${match.rrChange}` : match.rrChange} RR
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">{match.timeAgo}</span>
                          </div>

                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : activeSection === 'BASIC_STATS' ? (
              <div className="h-full">
                <BasicStatsPanel
                  stats={stats}
                  badges={profile.equippedBadges}
                  honorTitle={profile.honorRank}
                  onSelectBadgeSlot={onSelectBadgeSlot}
                  onEditStats={onOpenEditModal}
                />
              </div>
            ) : (
              <div className="h-full min-h-[380px]">
                <HeroStage onSelectHero={() => {}} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MATCH DETAILS POPUP DRAWER */}
      {/* TACTICAL MATCH SCORECARD MODAL */}
      {selectedMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
          <div
            className="relative w-full max-w-lg bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
            }}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                    TACTICAL MATCH SCORECARD
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Match Record // {selectedMatch.mapName}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedMatch(null)}
                className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-6 bg-[#0d131f] space-y-4">
              <div className="flex items-center justify-between bg-[#090e17] p-4 border border-[#1b283b]">
                <div>
                  <div className="text-lg font-black font-hud text-white uppercase">{selectedMatch.heroName}</div>
                  <div className="text-xs font-mono text-slate-400">{selectedMatch.mapName} ◈ {selectedMatch.date}</div>
                </div>
                <div
                  className={`px-3 py-1 font-hud font-black text-xs uppercase border ${
                    selectedMatch.outcome === 'VICTORY'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  }`}
                >
                  {selectedMatch.outcome} ({selectedMatch.score})
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] text-slate-400 uppercase block">K / D / A</span>
                  <div className="text-sm font-bold text-white mt-1">
                    {selectedMatch.kills} / {selectedMatch.deaths} / {selectedMatch.assists}
                  </div>
                </div>
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] text-slate-400 uppercase block">DAMAGE DEALT</span>
                  <div className="text-sm font-bold text-amber-300 mt-1">
                    {selectedMatch.damageDealt.toLocaleString()}
                  </div>
                </div>
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] text-slate-400 uppercase block">RR RATING DELTA</span>
                  <div className={`text-sm font-black mt-1 ${selectedMatch.rrChange > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {selectedMatch.rrChange > 0 ? `+${selectedMatch.rrChange}` : selectedMatch.rrChange} RR
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-end">
              <button
                onClick={() => setSelectedMatch(null)}
                className="px-4 py-1.5 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                DISMISS SCORECARD
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
