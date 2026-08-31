import React from 'react';
import { CareerTab, PlayerProfile, PlayerStats } from '../types';
import { RANK_TIERS, getRankTierByRr } from '../data/rankTiers';
import { RankInsignia } from './RankInsignia';
import { Trophy, BarChart3, Video, Clock, Palette, ArrowLeft, Shield, Sparkles, Award } from 'lucide-react';

interface OtherTabsViewProps {
  activeTab: CareerTab;
  onBackToOverview: () => void;
  profile: PlayerProfile;
  stats: PlayerStats;
  onOpenRankingModal?: () => void;
}

export const OtherTabsView: React.FC<OtherTabsViewProps> = ({
  activeTab,
  onBackToOverview,
  profile,
  stats,
  onOpenRankingModal,
}) => {
  const currentTier = getRankTierByRr(profile.rankRating);

  return (
    <div className="flex-1 w-full p-4 sm:p-6 flex flex-col items-center justify-start select-none animate-in fade-in duration-150 overflow-y-auto">
      <div className="w-full max-w-5xl bg-[#141b26]/95 border border-[#2b394f] p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        {/* Tab Header Banner */}
        <div className="flex items-center justify-between border-b border-[#2b394f] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center">
              {activeTab === 'STATISTICS' && <BarChart3 className="w-5 h-5" />}
              {activeTab === 'HISTORY' && <Clock className="w-5 h-5" />}
              {activeTab === 'HIGHLIGHTS' && <Video className="w-5 h-5" />}
              {activeTab === 'LEADERBOARD' && <Trophy className="w-5 h-5" />}
              {activeTab === 'CUSTOMIZE' && <Palette className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black italic uppercase tracking-wider text-white font-hud">
                {activeTab}
              </h2>
              <p className="text-xs text-slate-400 font-mono uppercase">
                Profile: {profile.name} • {profile.selectedSeason} • {profile.rankRating} RR ({currentTier.name})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'LEADERBOARD' && (
              <button
                onClick={onOpenRankingModal}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#f5c518] hover:bg-[#fed330] text-black font-black uppercase text-xs font-hud transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>INSPECT TIERS</span>
              </button>
            )}
            <button
              onClick={onBackToOverview}
              className="flex items-center gap-2 px-4 py-1.5 bg-[#1f2838] hover:bg-[#2e3b52] border border-[#3b475e] text-xs font-bold text-slate-200 uppercase font-hud transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Overview</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        {activeTab === 'STATISTICS' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-[#0d131c] border border-[#243042]">
                <span className="text-xs font-bold text-slate-400 font-hud">WIN RATE</span>
                <p className="text-2xl font-black text-white font-hud mt-1">
                  {stats.matchesPlayed > 0 ? `${Math.round((stats.wins / stats.matchesPlayed) * 100)}%` : '0.0%'}
                </p>
              </div>
              <div className="p-4 bg-[#0d131c] border border-[#243042]">
                <span className="text-xs font-bold text-slate-400 font-hud">K/D RATIO</span>
                <p className="text-2xl font-black text-white font-hud mt-1">
                  {stats.matchesPlayed > 0 ? (stats.kos / Math.max(1, stats.matchesPlayed - stats.wins)).toFixed(2) : '0.00'}
                </p>
              </div>
              <div className="p-4 bg-[#0d131c] border border-[#243042]">
                <span className="text-xs font-bold text-slate-400 font-hud">RANK RATING</span>
                <p className="text-2xl font-black text-amber-400 font-hud mt-1">{profile.rankRating} RR</p>
              </div>
              <div className="p-4 bg-[#0d131c] border border-[#243042]">
                <span className="text-xs font-bold text-slate-400 font-hud">CURRENT TIER</span>
                <p className="text-2xl font-black text-cyan-400 font-hud mt-1">{currentTier.shortName}</p>
              </div>
            </div>

            <div className="p-4 bg-[#0b1019] border border-[#223249] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RankInsignia tierNumber={currentTier.tierNumber} size="md" />
                <div>
                  <h4 className="text-base font-black italic uppercase font-hud" style={{ color: currentTier.theme.primaryHex }}>
                    {currentTier.name} • {currentTier.tierCode}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">
                    Security Clearance: {currentTier.clearance}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold bg-[#141e2e] px-3 py-1 border border-[#283b54]">
                {currentTier.rrRangeText}
              </span>
            </div>
          </div>
        )}

        {activeTab === 'HISTORY' && (
          <div className="p-8 bg-[#0d131c] border border-[#243042] text-center text-slate-400">
            <Clock className="w-12 h-12 mx-auto mb-2 text-slate-600" />
            <p className="text-sm font-bold uppercase font-hud">No Match History Found</p>
            <p className="text-xs font-mono text-slate-500 mt-1">Play matches to log combat records and battle timelines.</p>
          </div>
        )}

        {activeTab === 'HIGHLIGHTS' && (
          <div className="p-8 bg-[#0d131c] border border-[#243042] text-center text-slate-400">
            <Video className="w-12 h-12 mx-auto mb-2 text-slate-600" />
            <p className="text-sm font-bold uppercase font-hud">No Battle Highlights Saved</p>
            <p className="text-xs font-mono text-slate-500 mt-1">Team wipes and MVP plays will be recorded automatically.</p>
          </div>
        )}

        {activeTab === 'LEADERBOARD' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {RANK_TIERS.map((tier) => {
                const isCurrent = tier.id === currentTier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={onOpenRankingModal}
                    className={`p-3 border transition-all cursor-pointer flex flex-col justify-between ${
                      isCurrent
                        ? 'bg-[#18263a] border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                        : 'bg-[#0c121d] hover:bg-[#121c2c] border-[#223249]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400 font-bold">{tier.tierCode}</span>
                      {isCurrent && (
                        <span className="px-1.5 py-0.2 bg-amber-400 text-black text-[9px] font-black font-hud">
                          YOU ARE HERE
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 my-2">
                      <RankInsignia tierNumber={tier.tierNumber} size="sm" />
                      <div>
                        <h4
                          className="text-sm font-black italic uppercase font-hud"
                          style={{ color: tier.theme.primaryHex }}
                        >
                          {tier.name}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400">{tier.rrRangeText}</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 font-hud truncate border-t border-white/5 pt-1.5">
                      Reward: <span className="text-slate-200">{tier.seasonReward}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'CUSTOMIZE' && (
          <div className="p-8 bg-[#0d131c] border border-[#243042] text-center text-slate-400">
            <Palette className="w-12 h-12 mx-auto mb-2 text-cyan-500/50" />
            <p className="text-sm font-bold uppercase font-hud">Custom Banners & Nameplates</p>
            <p className="text-xs font-mono text-slate-500 mt-1">Unlock titles, badges, and animated cards in Battle Pass.</p>
          </div>
        )}
      </div>
    </div>
  );
};
