import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Award,
  Flame,
  Users,
  Globe,
  Radio,
  Search,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Shield,
  Layers,
  Clock,
  Swords,
  Lock,
  Check,
} from 'lucide-react';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { FilterTabs } from '../common/FilterTabs';
import { RankIcon, RankTierKey } from '../common/RankIcon';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { LeaderboardEntry } from '../../types';
import { LEADERBOARD_DATA } from '../../data/mockData';

export interface LeaderboardScreenProps {
  onInspectPlayer?: (player: LeaderboardEntry) => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onInspectPlayer }) => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'tiers'>('leaderboard');
  const [searchQuery, setSearchQuery] = useState('');
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (delta: number) => {
    soundEngine.playClick();
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  const tabs = [
    { key: 'leaderboard' as const, label: '🏆 GLOBAL RANKINGS' },
    { key: 'tiers' as const, label: '◈ RANK TIERS & RR MATRIX' },
  ];

  const top3 = LEADERBOARD_DATA.filter((e) => e.rank <= 3).sort((a, b) => a.rank - b.rank);
  const podiumOrder = [top3[1], top3[0], top3[2]]; // Silver, Gold, Bronze
  const currentUser = LEADERBOARD_DATA.find((e) => e.isCurrentUser) || LEADERBOARD_DATA[1];

  const myRR = 3385;

  const RANK_TIERS_MATRIX: Array<{
    id: string;
    tier: number;
    name: string;
    wingStructure: string;
    rankKey: RankTierKey;
    minRR: number;
    maxRR: number;
    colorHex: string;
    clearance: string;
    description: string;
    rewards: string;
  }> = [
    {
      id: 'initiate',
      tier: 1,
      name: 'Initiate',
      wingStructure: 'Single Core Prism',
      rankKey: 'initiate',
      minRR: 0,
      maxRR: 499,
      colorHex: '#2DD4BF',
      clearance: 'NEURAL SYNC 20% // SIMULATOR CALIBRATOR',
      description: 'Entry-level pilot calibrating neural link and awakening the baseline core shard.',
      rewards: 'Recruit Core Emblem & 100 Nanites',
    },
    {
      id: 'vanguard',
      tier: 2,
      name: 'Vanguard',
      wingStructure: 'Dual Aero Wings',
      rankKey: 'vanguard',
      minRR: 500,
      maxRR: 999,
      colorHex: '#38BDF8',
      clearance: 'NEURAL SYNC 40% // FRONTLINE BLADE',
      description: 'Frontline operative with awakened twin aero wings for high-velocity hex maneuvers.',
      rewards: 'Vanguard Blade Plate & 250 Nanites',
    },
    {
      id: 'striker',
      tier: 3,
      name: 'Striker',
      wingStructure: 'Tri-Delta Shard',
      rankKey: 'striker',
      minRR: 1000,
      maxRR: 1499,
      colorHex: '#6366F1',
      clearance: 'NEURAL SYNC 60% // SUPERSONIC PILOT',
      description: 'High-tempo strike pilot commanding triple supersonic blade wings and pulse lasers.',
      rewards: 'Striker Rail Skin & 500 Nanites',
    },
    {
      id: 'sentinel',
      tier: 4,
      name: 'Sentinel',
      wingStructure: 'Quad Barrier Prism',
      rankKey: 'sentinel',
      minRR: 1500,
      maxRR: 1999,
      colorHex: '#A855F7',
      clearance: 'NEURAL SYNC 75% // FORTRESS AEGIS',
      description: 'Master of heavy area dominance deploying 4-winged fortified diamond shield matrices.',
      rewards: 'Aegis Barrier Board & 800 Nanites',
    },
    {
      id: 'archon',
      tier: 5,
      name: 'Archon',
      wingStructure: '5-Point Corona Diadem',
      rankKey: 'archon',
      minRR: 2000,
      maxRR: 2499,
      colorHex: '#F43F5E',
      clearance: 'NEURAL SYNC 85% // WARGROUP STRATEGIST',
      description: 'Crowned combat director commanding grand swept archon wings and orbital halo discs.',
      rewards: 'Archon Diadem Aura & 1,200 Nanites',
    },
    {
      id: 'ascendant',
      tier: 6,
      name: 'Ascendant',
      wingStructure: '4-Wing Seraph Halo',
      rankKey: 'ascendant',
      minRR: 2500,
      maxRR: 2999,
      colorHex: '#FACC15',
      clearance: 'NEURAL SYNC 95% // SOLAR OVERCLOCK',
      description: 'Radiant 4-winged Seraph directing theater maneuvers with glowing solar halo energy.',
      rewards: 'Solar Seraph Helm & 1,800 Nanites',
    },
    {
      id: 'sovereign',
      tier: 7,
      name: 'Sovereign',
      wingStructure: '6-Wing Crimson Nova',
      rankKey: 'sovereign',
      minRR: 3000,
      maxRR: 3499,
      colorHex: '#EF4444',
      clearance: 'NEURAL SYNC 99% // HIGH COUNCIL PARAGON',
      description: 'Pinnacle high-tier paragon commanding grand 6-winged Crimson Nova archon wings.',
      rewards: 'Crimson Nova Matrix & 2,500 Nanites',
    },
    {
      id: 'apex',
      tier: 8,
      name: 'Apex',
      wingStructure: '8-Wing Celestial Archon',
      rankKey: 'apex',
      minRR: 3500,
      maxRR: 9999,
      colorHex: '#F59E0B',
      clearance: 'NEURAL SINGULARITY // TOP 0.1% GLOBAL',
      description: 'The supreme highest singularity. 8-winged celestial archon commanding infinite resonance.',
      rewards: 'Apex Singularity Frame & 5,000 Nanites',
    },
  ];

  const currentTier = RANK_TIERS_MATRIX.find((t) => myRR >= t.minRR && myRR <= t.maxRR) || RANK_TIERS_MATRIX[6];
  const nextTier = RANK_TIERS_MATRIX[RANK_TIERS_MATRIX.indexOf(currentTier) + 1] || null;
  const rrToNext = nextTier ? Math.max(0, nextTier.minRR - myRR) : 0;
  const currentProgress = nextTier
    ? Math.min(100, Math.max(0, ((myRR - currentTier.minRR) / (nextTier.minRR - currentTier.minRR)) * 100))
    : 100;

  const filteredEntries = LEADERBOARD_DATA.filter((e) =>
    e.playerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.favoriteCommander.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white">
              COMPETITIVE PROTOCOL
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5">
            SEASON 04 // STANDINGS & TIER CLASSIFICATION
          </p>
        </div>

        {/* Sub-Nav Filter Tabs */}
        <FilterTabs
          tabs={tabs}
          active={activeTab}
          onChange={(k) => setActiveTab(k as 'leaderboard' | 'tiers')}
          size="sm"
        />
      </div>

      {/* TAB 1: Global Leaderboard & Top 3 Podium */}
      {activeTab === 'leaderboard' ? (
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          {/* Main Left Stage: Podium + Table */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Holographic Top 3 Podium */}
            <div className="p-4 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr shadow-md flex flex-col gap-3">
              <span className="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider">
                // TOP FLEET ACES
              </span>

              <div className="flex items-end justify-center gap-4 sm:gap-8 pt-4 pb-2">
                {podiumOrder.map((entry, idx) => {
                  const isFirst = idx === 1;
                  const isSecond = idx === 0;
                  const rankNum = isFirst ? 1 : isSecond ? 2 : 3;
                  const height = isFirst ? 'h-36' : isSecond ? 'h-28' : 'h-24';
                  const borderColor = isFirst
                    ? 'border-[#4DD9FF]'
                    : isSecond
                    ? 'border-[#CBD5E1] dark:border-[#26374F]'
                    : 'border-[#CD7F32]';
                  const rankColor = isFirst
                    ? 'text-[#0284C7] dark:text-[#4DD9FF]'
                    : isSecond
                    ? 'text-slate-600 dark:text-slate-300'
                    : 'text-[#CD7F32]';

                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5 min-w-[80px] sm:min-w-[110px]">
                      <div className="relative mb-1">
                        <RankIcon rank={isFirst ? 'apex' : isSecond ? 'sovereign' : 'ascendant'} size={isFirst ? 'lg' : 'md'} />
                      </div>

                      <h4 className="font-display font-black text-xs sm:text-sm uppercase italic text-[#1A2332] dark:text-white truncate max-w-[100px] text-center">
                        {entry?.playerName}
                      </h4>
                      <span className="font-tech text-[10px] font-bold text-[#0284C7] dark:text-[#4DD9FF]">
                        {entry?.rating.toLocaleString()} RR
                      </span>

                      {/* Podium Pedestal Block */}
                      <div
                        className={`w-full ${height} ${borderColor} border-t-2 border-x-2 bg-gradient-to-b from-white dark:from-[#131C2A] to-[#DFE5EC] dark:to-[#0A0F18] flex items-center justify-center clip-chamfer-sm shadow-sm`}
                      >
                        <span className={`font-display font-black text-xl sm:text-2xl ${rankColor}`}>
                          #{rankNum}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Leaderboard Table */}
            <div className="bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md shadow-md overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[620px]">
                <thead>
                  <tr className="bg-[#DFE5EC] dark:bg-[#141D2B] text-slate-600 dark:text-slate-300 border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] text-[10px] font-tech font-extrabold uppercase tracking-wider">
                    <th className="py-3 px-4 w-16 text-center">RANK</th>
                    <th className="py-3 px-4">COMMANDER CALLSIGN</th>
                    <th className="py-3 px-4">TIER</th>
                    <th className="py-3 px-4 text-center">WIN%</th>
                    <th className="py-3 px-4 text-right">RATING (RR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBD5E1] dark:divide-[#1E2B3E] text-xs font-tech">
                  {filteredEntries.map((entry) => {
                    const isUser = entry.isCurrentUser;
                    return (
                      <tr
                        key={entry.rank}
                        className={`transition-colors ${
                          isUser
                            ? 'bg-[#0284C7]/20 font-bold border-l-4 border-l-[#0284C7] dark:border-l-[#4DD9FF]'
                            : 'hover:bg-white dark:hover:bg-[#152030]'
                        }`}
                      >
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-6 rounded font-display font-black text-xs ${
                              entry.rank === 1
                                ? 'bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] shadow-sm'
                                : entry.rank === 2
                                ? 'bg-[#CBD5E1] dark:bg-[#2B3B52] text-black dark:text-white'
                                : entry.rank === 3
                                ? 'bg-[#CD7F32] text-white'
                                : 'bg-[#131B27] text-white'
                            }`}
                          >
                            {entry.rank}
                          </span>
                        </td>

                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white">
                              {entry.playerName}
                            </span>
                            {isUser && (
                              <span className="px-1.5 py-0.2 bg-[#131B27] text-[#4DD9FF] text-[8px] font-bold rounded">
                                YOU
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <RankIcon
                              rank={
                                entry.tier.includes('Apex')
                                  ? 'apex'
                                  : entry.tier.includes('Sovereign')
                                  ? 'sovereign'
                                  : entry.tier.includes('Ascendant')
                                  ? 'ascendant'
                                  : 'sentinel'
                              }
                              size="xs"
                            />
                            <span className="font-display font-bold text-xs uppercase text-[#0284C7] dark:text-[#4DD9FF]">
                              {entry.tier}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-4 text-center font-bold text-[#10B981]">
                          {entry.winRate}%
                        </td>

                        <td className="py-3 px-4 text-right font-display font-black text-sm text-[#1A2332] dark:text-white">
                          {entry.rating.toLocaleString()} RR
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Sidebar: Your Standing + Season Stats + Gap to Top 5 */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Your Standing Card */}
            <div className="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md shadow-md text-center flex flex-col items-center gap-2">
              <span className="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
                YOUR STANDING
              </span>

              <div className="my-1">
                <RankIcon rank="sovereign" size="xl" />
              </div>

              <div className="font-display font-black text-4xl uppercase italic text-[#0284C7] dark:text-[#4DD9FF] leading-none">
                #2
              </div>

              <span className="font-display font-black text-xs uppercase tracking-wider text-[#1A2332] dark:text-white">
                SOVEREIGN // GLOBAL RANK
              </span>

              <div className="mt-1">
                <span className="font-display font-black text-2xl text-[#1A2332] dark:text-white">
                  {myRR.toLocaleString()} RR
                </span>
                <span className="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase">
                  RANK RATING
                </span>
              </div>

              <button
                onClick={() => setActiveTab('tiers')}
                className="w-full mt-3 py-2 bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] text-[#0284C7] dark:text-[#4DD9FF] border-2 border-[#CBD5E1] dark:border-[#26374F] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] text-xs font-display font-black uppercase tracking-wider clip-chamfer-sm transition-all cursor-pointer shadow-sm"
              >
                ◈ VIEW RANK TIERS & RR MATRIX ›
              </button>
            </div>

            {/* Season Telemetry Card */}
            <div className="p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-md">
              <span className="font-display font-black text-xs uppercase text-[#1A2332] dark:text-white block mb-2">
                SEASON TELEMETRY
              </span>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center">
                  <span className="text-base font-display font-black text-[#10B981]">265</span>
                  <span className="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5">WINS</span>
                </div>
                <div className="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center">
                  <span className="text-base font-display font-black text-[#EF4444]">123</span>
                  <span className="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5">LOSSES</span>
                </div>
                <div className="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center">
                  <span className="text-base font-display font-black text-[#0284C7] dark:text-[#4DD9FF]">68.4%</span>
                  <span className="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5">WIN RATE</span>
                </div>
                <div className="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-center">
                  <span className="text-base font-display font-black text-[#8B5CF6]">TIER 07</span>
                  <span className="block text-[9px] font-tech text-slate-500 dark:text-slate-400 uppercase mt-0.5">RANK TIER</span>
                </div>
              </div>
            </div>

            {/* Distance to Top 5 */}
            <div className="p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-md">
              <span className="font-display font-black text-xs uppercase text-[#1A2332] dark:text-white block mb-2">
                DISTANCE TO LEADERBOARD #1
              </span>
              <div className="space-y-1.5 text-xs font-tech">
                <div className="p-2 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between">
                  <span className="font-bold text-[#1A2332] dark:text-white">#1 NEXUS_VALKYRIE</span>
                  <span className="font-bold text-[#EF4444]">−35 RR GAP</span>
                </div>
                <div className="p-2 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between">
                  <span className="font-bold text-[#1A2332] dark:text-white">#3 COMMANDER_KORVIN</span>
                  <span className="font-bold text-[#10B981]">+95 RR AHEAD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: RANK TIERS & RR MATRIX (1-Line Horizontal Scrollable Roadmap Track) */
        <div className="relative z-20 flex flex-col gap-5 flex-1">
          {/* Top Player Tier Progression Header Banner */}
          <div className="p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#0284C7] dark:border-[#4DD9FF] clip-diagonal-dual shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <RankIcon rank="sovereign" size="lg" />
              </div>
              <div>
                <span className="font-tech text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
                  CURRENT COMPETITIVE RANK
                </span>
                <h3 className="font-display font-black text-2xl uppercase italic text-[#1A2332] dark:text-white">
                  {currentTier.name.toUpperCase()} <span className="text-sm text-slate-500 dark:text-slate-400 font-bold">// TIER 0{currentTier.tier} ({currentTier.wingStructure})</span>
                </h3>
                <p className="font-tech text-xs text-[#0284C7] dark:text-[#4DD9FF] font-bold uppercase mt-0.5">
                  {currentTier.clearance}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 min-w-[300px] w-full lg:w-auto">
              <div className="flex items-center justify-between text-xs font-tech">
                <div className="flex flex-col">
                  <span className="font-display font-black text-xl text-[#1A2332] dark:text-white">{myRR.toLocaleString()} RR</span>
                  <span className="text-[9px] text-slate-500 dark:text-slate-400 uppercase">CURRENT RR</span>
                </div>

                <div className="text-right">
                  {nextTier ? (
                    <>
                      <span className="font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] block uppercase">
                        NEXT: {nextTier.name.toUpperCase()} ({nextTier.wingStructure})
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                        Requires {nextTier.minRR} RR ({rrToNext} RR remaining)
                      </span>
                    </>
                  ) : (
                    <span className="font-display font-black text-sm text-[#0284C7] dark:text-[#4DD9FF] uppercase">
                      PINNACLE TIER ACHIEVED
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0284C7] dark:bg-[#4DD9FF] rounded-full transition-all duration-300"
                  style={{ width: `${currentProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Track Header & Controls */}
          <div className="flex items-center justify-between border-b-2 border-[#CBD5E1] dark:border-[#1E2B3E] pb-2">
            <div>
              <span className="font-tech text-xs font-black text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider block">
                // COMPETITIVE RANK ROADMAP
              </span>
              <span className="font-display font-bold text-xs text-slate-600 dark:text-slate-300 uppercase">
                NEURAL WING ROADMAP: TIER 01 SINGLE PRISM → TIER 08 CELESTIAL ARCHON SINGULARITY
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollTrack(-360)}
                title="Scroll Left"
                className="w-8 h-8 rounded bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] border border-[#CBD5E1] dark:border-[#26374F] text-[#1A2332] dark:text-white font-black flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              >
                ‹
              </button>
              <button
                onClick={() => scrollTrack(360)}
                title="Scroll Right"
                className="w-8 h-8 rounded bg-white dark:bg-[#131C2A] hover:bg-[#DFE5EC] dark:hover:bg-[#182333] border border-[#CBD5E1] dark:border-[#26374F] text-[#1A2332] dark:text-white font-black flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              >
                ›
              </button>
            </div>
          </div>

          {/* 8-Tier Horizontal Scrollable Roadmap Track */}
          <div
            ref={trackRef}
            className="flex-1 flex gap-4 overflow-x-auto pb-4 custom-scrollbar items-stretch"
          >
            {RANK_TIERS_MATRIX.map((tier) => {
              const isCurrent = currentTier.id === tier.id;
              const isAchieved = myRR >= tier.minRR && !isCurrent;

              return (
                <div
                  key={tier.id}
                  className={`
                    w-80 shrink-0 p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr shadow-md flex flex-col justify-between min-h-[500px] transition-all
                    ${
                      isCurrent
                        ? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#121A28] shadow-[0_0_24px_rgba(77,217,255,0.35)]'
                        : isAchieved
                        ? 'border-[#10B981]'
                        : 'border-[#CBD5E1] dark:border-[#1E2B3E]'
                    }
                  `}
                >
                  <div className="flex flex-col flex-1">
                    {/* Tier Number & Status Pill */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        TIER 0{tier.tier}
                      </span>
                      {isCurrent ? (
                        <span className="px-2 py-0.5 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase rounded shadow-sm">
                          ◈ CURRENT RANK
                        </span>
                      ) : isAchieved ? (
                        <span className="px-2 py-0.5 bg-[#10B981] text-white text-[9px] font-display font-black uppercase rounded shadow-sm">
                          ✓ ACHIEVED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] text-slate-600 dark:text-slate-400 text-[9px] font-tech font-bold uppercase rounded">
                          🔒 +{tier.minRR - myRR} RR
                        </span>
                      )}
                    </div>

                    {/* Large Emblem Showcase */}
                    <div className="flex flex-col items-center justify-center my-auto py-3">
                      <div className="mb-3 transition-transform hover:scale-105">
                        <RankIcon rank={tier.rankKey} size="xl" />
                      </div>
                      <h4 className="font-display font-black text-xl uppercase italic tracking-wide text-center" style={{ color: tier.colorHex }}>
                        {tier.name}
                      </h4>
                      <span className="text-[11px] font-tech font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
                        {tier.wingStructure}
                      </span>
                      <div className="px-3.5 py-1 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded text-xs font-tech font-black text-[#1A2332] dark:text-white mt-2 shadow-sm">
                        {tier.minRR} – {tier.maxRR === 9999 ? 'MAX' : tier.maxRR} RR
                      </div>
                    </div>

                    <p className="text-xs font-tech text-slate-600 dark:text-slate-300 mt-2 leading-relaxed text-center">
                      {tier.description}
                    </p>
                  </div>

                  {/* Rewards Footer */}
                  <div className="mt-4 pt-3.5 border-t border-[#CBD5E1] dark:border-[#1E2B3E] space-y-1.5 text-xs font-tech bg-white/50 dark:bg-[#070B12]/60 -mx-5 -mb-5 p-4 rounded-b">
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase block tracking-wider">SEASON REWARD</span>
                      <span className="font-bold text-[#1A2332] dark:text-white block truncate">{tier.rewards}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase block tracking-wider">CLEARANCE</span>
                      <span className="text-[10px] text-[#0284C7] dark:text-[#4DD9FF] font-bold truncate block">{tier.clearance}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
