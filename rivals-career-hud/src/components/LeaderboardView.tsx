import React, { useState } from 'react';
import { LeaderboardPlayer, PlayerProfile } from '../types';
import { MOCK_LEADERBOARD } from '../data/leaderboardData';
import { RankInsignia } from './RankInsignia';
import { getRankTierByNumber, getRankTierByRr } from '../data/rankTiers';
import {
  Trophy,
  Search,
  Filter,
  Flame,
  Globe,
  Shield,
  Swords,
  Crosshair,
  User,
  ExternalLink,
  X,
  Award,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface LeaderboardViewProps {
  profile: PlayerProfile;
  onOpenRankingModal: () => void;
}

type RegionFilter = 'GLOBAL' | 'AMERICAS' | 'EUROPE' | 'ASIA';
type RoleFilter = 'ALL' | 'VANGUARD' | 'DUELIST' | 'STRATEGIST';

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  profile,
  onOpenRankingModal,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('GLOBAL');
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedPlayer, setInspectedPlayer] = useState<LeaderboardPlayer | null>(null);

  const currentUserTier = getRankTierByRr(profile.rankRating);

  // Filter leaderboard
  const filteredPlayers = MOCK_LEADERBOARD.filter((player) => {
    const matchesRegion = selectedRegion === 'GLOBAL' || player.region === selectedRegion;
    const matchesRole = selectedRole === 'ALL' || player.role === selectedRole;
    const matchesSearch =
      searchQuery.trim() === '' ||
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.callsign.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.uid.includes(searchQuery);
    return matchesRegion && matchesRole && matchesSearch;
  });

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-hidden px-4 sm:px-6 py-3 select-none">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-radial-gradient from-[#101726]/40 via-transparent to-transparent pointer-events-none" />

      {/* TOP HEADER: Title + Filter Controls + Search Bar */}
      <div className="relative z-10 flex flex-col gap-3 mb-3 border-b border-[#1c283d] pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-[0_0_15px_rgba(245,197,24,0.4)]">
              <Trophy className="w-5 h-5 text-black" />
            </div>
            <div className="flex flex-col text-left">
              <h2 className="text-xl sm:text-2xl font-black italic tracking-wide text-white font-hud uppercase">
                GALACTIC FLEET RANKED LEADERBOARD
              </h2>
              <span className="text-[10px] font-mono text-cyan-400">
                SEASON 2: CHRONO CLASH // TOP 100 SOVEREIGN OPERATIVES
              </span>
            </div>
          </div>

          {/* Quick Rank Progression Link */}
          <button
            onClick={onOpenRankingModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#141d2c] hover:bg-[#1f2b3e] border border-[#2c3d54] text-amber-300 text-xs font-bold font-hud uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Award className="w-3.5 h-3.5" />
            <span>VIEW ALL 8 RANK TIERS & REWARDS</span>
          </button>
        </div>

        {/* Filters Bar: Region Switcher + Role Switcher + Search Input */}
        <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
          {/* Region Switcher */}
          <div className="flex items-center bg-[#0d121c] border border-[#223249] p-0.5 gap-0.5">
            {(['GLOBAL', 'AMERICAS', 'EUROPE', 'ASIA'] as RegionFilter[]).map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-3 py-1 text-xs font-extrabold font-hud uppercase tracking-wider transition-all cursor-pointer ${
                  selectedRegion === region
                    ? 'bg-[#f5c518] text-black shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <span style={{ transform: 'skewX(8deg)' }}>{region}</span>
              </button>
            ))}
          </div>

          {/* Role Filter Buttons */}
          <div className="flex items-center gap-1">
            {[
              { id: 'ALL' as RoleFilter, label: 'ALL ROLES' },
              { id: 'VANGUARD' as RoleFilter, label: 'VANGUARD' },
              { id: 'DUELIST' as RoleFilter, label: 'DUELIST' },
              { id: 'STRATEGIST' as RoleFilter, label: 'STRATEGIST' },
            ].map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`px-2.5 py-1 text-[11px] font-bold font-hud uppercase tracking-wide border transition-all cursor-pointer ${
                  selectedRole === role.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-[#101724] border-[#223246] text-slate-400 hover:text-slate-200'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative flex items-center min-w-[200px] sm:min-w-[240px]">
            <Search className="absolute left-2.5 w-3.5 h-3.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Callsign or UID..."
              className="w-full pl-8 pr-3 py-1 bg-[#0a0f18] border border-[#25364d] focus:border-amber-400 text-white text-xs font-mono outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAIN LEADERBOARD TABLE */}
      <div className="relative z-10 flex-1 overflow-y-auto min-h-0 bg-[#0a0e17]/95 border border-[#1e2a3c] shadow-2xl">
        <table className="w-full text-left border-collapse">
          {/* Table Header */}
          <thead className="sticky top-0 z-20 bg-[#0f1624] border-b border-[#23334a] text-[10px] sm:text-xs font-hud font-bold text-slate-400 uppercase tracking-wider">
            <tr>
              <th className="py-2.5 px-3 w-16 text-center">RANK</th>
              <th className="py-2.5 px-3">OPERATIVE / CALLSIGN</th>
              <th className="py-2.5 px-3">RANK TIER</th>
              <th className="py-2.5 px-3 text-right">RATING (RR)</th>
              <th className="py-2.5 px-3 text-center hidden md:table-cell">ROLE</th>
              <th className="py-2.5 px-3 hidden sm:table-cell">WIN RATE</th>
              <th className="py-2.5 px-3 text-center hidden lg:table-cell">K/D</th>
              <th className="py-2.5 px-3 text-center hidden lg:table-cell">STREAK</th>
              <th className="py-2.5 px-3 text-center">DOSSIER</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-[#172233] text-xs font-mono">
            {filteredPlayers.map((player) => {
              const tier = getRankTierByNumber(player.rankTierNumber);
              const isTop3 = player.rank <= 3;

              return (
                <tr
                  key={player.uid}
                  onClick={() => setInspectedPlayer(player)}
                  className={`hover:bg-[#152033] transition-colors cursor-pointer ${
                    player.rank === 1
                      ? 'bg-amber-500/5'
                      : player.rank === 2
                      ? 'bg-slate-300/5'
                      : player.rank === 3
                      ? 'bg-amber-700/5'
                      : ''
                  }`}
                >
                  {/* Rank Column */}
                  <td className="py-3 px-3 text-center">
                    {player.rank === 1 ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-amber-400 text-black font-hud font-black text-sm rounded shadow-[0_0_12px_rgba(245,197,24,0.6)]">
                        1
                      </span>
                    ) : player.rank === 2 ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-slate-300 text-black font-hud font-black text-sm rounded shadow">
                        2
                      </span>
                    ) : player.rank === 3 ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-amber-700 text-white font-hud font-black text-sm rounded shadow">
                        3
                      </span>
                    ) : (
                      <span className="text-slate-400 font-bold">#{player.rank}</span>
                    )}
                  </td>

                  {/* Operative Info */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 flex items-center justify-center bg-[#151e2d] border border-white/10 text-white font-hud font-black text-xs"
                        style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' }}
                      >
                        {player.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex flex-col text-left">
                        <div className="flex items-center gap-1.5">
                          <span className="font-hud font-extrabold text-sm text-white hover:text-amber-400 transition-colors">
                            {player.name}
                          </span>
                          <span className="text-[10px] text-slate-500 hidden sm:inline">[{player.callsign}]</span>
                        </div>
                        <span className="text-[10px] text-cyan-400">
                          MAIN: {player.mainHero} ◈ UID:{player.uid}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Rank Tier Column */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 flex items-center justify-center bg-[#0d121c] border border-white/10 p-0.5">
                        <RankInsignia tierNumber={tier.tierNumber} size="sm" className="w-5 h-5" />
                      </div>
                      <span
                        className="font-hud font-extrabold text-xs uppercase"
                        style={{ color: tier.theme.primaryHex }}
                      >
                        {tier.name}
                      </span>
                    </div>
                  </td>

                  {/* Rank Rating */}
                  <td className="py-3 px-3 text-right">
                    <span className="text-sm font-black font-mono text-cyan-300">
                      {player.rankRating.toLocaleString()} <span className="text-[10px] text-slate-400">RR</span>
                    </span>
                  </td>

                  {/* Role Column */}
                  <td className="py-3 px-3 text-center hidden md:table-cell">
                    <span
                      className={`px-2 py-0.5 text-[9px] font-hud font-bold uppercase tracking-wider ${
                        player.role === 'VANGUARD'
                          ? 'bg-purple-950/80 text-purple-300 border border-purple-500/50'
                          : player.role === 'DUELIST'
                          ? 'bg-rose-950/80 text-rose-300 border border-rose-500/50'
                          : 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/50'
                      }`}
                    >
                      {player.role}
                    </span>
                  </td>

                  {/* Win Rate Column */}
                  <td className="py-3 px-3 hidden sm:table-cell">
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-emerald-400 font-bold">{player.winRate}%</span>
                        <span className="text-slate-400">{player.wins}W / {player.losses}L</span>
                      </div>
                      <div className="w-24 h-1.5 bg-[#121927] overflow-hidden border border-[#233145]">
                        <div className="h-full bg-emerald-400" style={{ width: `${player.winRate}%` }} />
                      </div>
                    </div>
                  </td>

                  {/* K/D Ratio */}
                  <td className="py-3 px-3 text-center hidden lg:table-cell">
                    <span className="text-amber-300 font-bold">{player.kdRatio}</span>
                  </td>

                  {/* Win Streak */}
                  <td className="py-3 px-3 text-center hidden lg:table-cell">
                    <span className="inline-flex items-center gap-1 text-rose-400 font-bold">
                      <Flame className="w-3 h-3 text-rose-400" />
                      {player.winStreak}W
                    </span>
                  </td>

                  {/* Inspect Action */}
                  <td className="py-3 px-3 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setInspectedPlayer(player);
                      }}
                      className="p-1 text-slate-400 hover:text-cyan-300 transition-colors"
                      title="Inspect Combat Dossier"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* PINNED "YOUR RANKING" STATUS FOOTER */}
      <div className="relative z-10 mt-2 p-2.5 sm:p-3 bg-[#0e1624] border border-[#26374f] flex items-center justify-between flex-wrap gap-3 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">YOUR STANDING:</span>
            <span className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-hud font-black text-xs">
              #842 GLOBAL
            </span>
          </div>

          <div className="flex items-center gap-2 pl-3 border-l border-[#243347]">
            <RankInsignia tierNumber={currentUserTier.tierNumber} size="sm" className="w-5 h-5" />
            <span className="font-hud font-bold text-xs" style={{ color: currentUserTier.theme.primaryHex }}>
              {currentUserTier.name} ({profile.rankRating} RR)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
          <span>PROGRESS TO LIEUTENANT: <strong className="text-amber-400">+50 RR REQUIRED</strong></span>
          <button
            onClick={onOpenRankingModal}
            className="text-cyan-400 hover:underline font-hud font-bold text-xs uppercase"
          >
            VIEW PROMOTION PROTOCOL ➔
          </button>
        </div>
      </div>

      {/* INSPECTED PLAYER DOSSIER MODAL */}
      {inspectedPlayer && (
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
                    OPERATIVE DOSSIER
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {inspectedPlayer.name} // Region: {inspectedPlayer.region}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setInspectedPlayer(null)}
                className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-6 bg-[#0d131f] space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">GLOBAL RANKING</span>
                  <div className="text-2xl font-black font-hud text-amber-400">#{inspectedPlayer.rank}</div>
                  <span className="text-[10px] text-cyan-400 font-mono">REGION: {inspectedPlayer.region}</span>
                </div>

                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">RANK RATING</span>
                  <div className="text-2xl font-black font-mono text-white">{inspectedPlayer.rankRating} RR</div>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {getRankTierByNumber(inspectedPlayer.rankTierNumber).name}
                  </span>
                </div>
              </div>

              <div className="space-y-2 bg-[#090e17] p-4 border border-[#1b283b] text-xs font-mono text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">PRIMARY HERO:</span>
                  <span className="text-white font-bold">{inspectedPlayer.mainHero}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">COMBAT ROLE:</span>
                  <span className="text-cyan-400 font-bold">{inspectedPlayer.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">WIN RATE:</span>
                  <span className="text-emerald-400 font-bold">{inspectedPlayer.winRate}% ({inspectedPlayer.wins} Wins)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">K/D RATIO:</span>
                  <span className="text-amber-300 font-bold">{inspectedPlayer.kdRatio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">CURRENT WIN STREAK:</span>
                  <span className="text-rose-400 font-bold">{inspectedPlayer.winStreak} Matches</span>
                </div>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-end">
              <button
                onClick={() => setInspectedPlayer(null)}
                className="px-4 py-1.5 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                CLOSE DOSSIER
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
