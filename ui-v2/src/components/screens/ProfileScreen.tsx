import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Copy,
  Check,
  Shield,
  Trophy,
  Award,
  Swords,
  Flame,
  Zap,
  Clock,
  ChevronRight,
  TrendingUp,
  Crosshair,
  BarChart2,
} from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { FilterTabs } from '../common/FilterTabs';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { RankIcon } from '../common/RankIcon';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { PlayerProfile, MatchRecord } from '../../types';
import { MATCH_HISTORY_DATA } from '../../data/mockData';

export interface ProfileScreenProps {
  player: PlayerProfile;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ player }) => {
  const [copiedUid, setCopiedUid] = useState(false);
  const [activeTab, setActiveTab] = useState<'history' | 'medals' | 'fleet'>('history');

  const playerUid = player.userId || '100004135';

  const handleCopyUid = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(playerUid);
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  const medals = [
    { title: 'HEX DOMINATOR', desc: 'Won 100 Skirmish matches with over 70% winrate', icon: '🏆', rarity: 'LEGENDARY' },
    { title: 'FIRST STRIKE ACE', desc: 'Secured first blood in round 1 for 50 consecutive battles', icon: '⚡', rarity: 'EPIC' },
    { title: 'IRON BASTION', desc: 'Defended flagships taking zero hull breaches', icon: '🛡️', rarity: 'EPIC' },
    { title: 'ABYSSAL GHOST', desc: 'Eliminated 30 capital ships from submerged stealth', icon: '🌊', rarity: 'RARE' },
  ];

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white">
              OPERATIVE DOSSIER
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5">
            COMBAT TELEMETRY & PILOT RECORD
          </p>
        </div>
      </div>

      {/* Operative Identity Dossier Card */}
      <div className="relative z-20 mb-5">
        <div className="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Avatar & Callsign */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#131B27] border-2 border-[#4DD9FF] clip-chamfer-md flex items-center justify-center text-2xl font-black font-display text-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.4)]">
                {player.name.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1">
                <RankIcon rank="apex" size="sm" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] text-[10px] font-tech font-extrabold uppercase clip-chamfer-sm">
                  {player.bannerTag}
                </span>
                <button
                  onClick={handleCopyUid}
                  className="flex items-center gap-1 text-[10px] font-tech font-bold text-slate-500 hover:text-[#1A2332] dark:hover:text-white bg-[#CBD5E1] dark:bg-[#1E2B3E] px-2 py-0.5 rounded cursor-pointer transition-colors"
                >
                  <span>UID: {playerUid}</span>
                  {copiedUid ? <Check className="w-3 h-3 text-[#10b981]" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white">
                {player.name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <RankIcon rank="apex" size="xs" />
                <p className="text-xs font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase">
                  {player.title} • APEX (RANK #2)
                </p>
              </div>

              {/* XP Progress Bar */}
              <div className="w-full sm:w-64 mt-2">
                <div className="flex justify-between text-[9px] font-tech font-bold text-slate-600 dark:text-slate-300 mb-1">
                  <span>LEVEL {player.level}</span>
                  <span>{player.exp} / {player.maxExp} XP</span>
                </div>
                <div className="w-full h-1.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0284C7] dark:bg-[#4DD9FF]"
                    style={{ width: `${(player.exp / player.maxExp) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            <div className="p-3 bg-[#131B27] text-white clip-chamfer-sm text-center min-w-[100px]">
              <span className="text-[9px] font-tech font-bold text-slate-400 uppercase block">WIN RATE</span>
              <span className="text-xl font-display font-black text-[#10b981]">{player.winRate}%</span>
            </div>
            <div className="p-3 bg-[#131B27] text-white clip-chamfer-sm text-center min-w-[100px]">
              <span className="text-[9px] font-tech font-bold text-slate-400 uppercase block">COMBAT RR</span>
              <span className="text-xl font-display font-black text-[#4DD9FF]">3,385</span>
            </div>
            <div className="p-3 bg-[#131B27] text-white clip-chamfer-sm text-center min-w-[100px]">
              <span className="text-[9px] font-tech font-bold text-slate-400 uppercase block">TOTAL MATCHES</span>
              <span className="text-xl font-display font-black text-white">388</span>
            </div>
            <div className="p-3 bg-[#131B27] text-white clip-chamfer-sm text-center min-w-[100px]">
              <span className="text-[9px] font-tech font-bold text-slate-400 uppercase block">MVP HONORS</span>
              <span className="text-xl font-display font-black text-[#F59E0B]">142</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Sub-views (Unified FilterTabs) */}
      <div className="relative z-20 mb-4">
        <FilterTabs
          tabs={[
            { key: 'history' as const, label: 'MATCH LEDGER REPLAYS' },
            { key: 'medals' as const, label: 'MEDALS & BADGES (4)' },
            { key: 'fleet' as const, label: 'DOCTRINE EFFICIENCY' },
          ]}
          active={activeTab}
          onChange={(k) => setActiveTab(k as 'history' | 'medals' | 'fleet')}
          size="sm"
        />
      </div>

      {/* Match History Ledger */}
      {activeTab === 'history' && (
        <div className="relative z-20 flex flex-col gap-2.5">
          {MATCH_HISTORY_DATA.map((match) => {
            const isVictory = match.result === 'VICTORY';

            return (
              <motion.div
                key={match.id}
                whileHover={{ scale: 1.005, x: 2 }}
                className={`
                  p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3
                  clip-chamfer-sm border-2 transition-all
                  ${
                    isVictory
                      ? 'bg-[#E8ECF0] dark:bg-[#0E1522] border-[#10b981]/50 hover:border-[#10b981]'
                      : 'bg-[#E8ECF0] dark:bg-[#0E1522] border-[#ef4444]/40 hover:border-[#ef4444]'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  {/* Result Badge */}
                  <div
                    className={`w-20 py-2 rounded text-center font-display font-black text-xs uppercase tracking-wider ${
                      isVictory
                        ? 'bg-[#10b981] text-white shadow-[0_0_8px_rgba(16,185,129,0.4)]'
                        : 'bg-[#ef4444] text-white'
                    }`}
                  >
                    {match.result}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white">
                        {match.gameMode} — {match.mapName}
                      </h4>
                      {match.mvp && (
                        <span className="px-1.5 py-0.2 bg-[#F59E0B] text-black text-[8px] font-black font-tech uppercase rounded">
                          MVP
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-tech text-slate-500 dark:text-slate-400 font-bold mt-0.5">
                      COMMANDER: {match.commanderUsed} • DURATION: {match.duration}
                    </p>
                  </div>
                </div>

                {/* Score & RR Change */}
                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="font-display font-black text-base text-[#1A2332] dark:text-white">
                      {match.score}
                    </span>
                    <span className="text-[10px] font-tech text-slate-400 block uppercase">
                      {match.unitsDestroyed} UNITS KILLED
                    </span>
                  </div>

                  <div className="text-right min-w-[70px]">
                    <span
                      className={`font-tech font-extrabold text-sm ${
                        match.rrChange > 0
                          ? 'text-[#10b981]'
                          : match.rrChange < 0
                          ? 'text-[#ef4444]'
                          : 'text-slate-500'
                      }`}
                    >
                      {match.rrChange > 0 ? `+${match.rrChange}` : match.rrChange} RR
                    </span>
                    <span className="text-[9px] font-tech text-slate-400 block uppercase">
                      {match.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Medals Showcase */}
      {activeTab === 'medals' && (
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {medals.map((m, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-tr flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{m.icon}</span>
                  <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[8px] font-tech font-bold uppercase rounded">
                    {m.rarity}
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white">
                  {m.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-normal mt-1 leading-relaxed">
                  {m.desc}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-300 dark:border-slate-700 text-[10px] font-tech text-[#10b981] font-bold uppercase">
                UNLOCKED // EARNED IN S04
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Doctrine Efficiency */}
      {activeTab === 'fleet' && (
        <div className="relative z-20 p-5 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md">
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#1A2332] dark:text-white mb-3">
            DOCTRINE USAGE & VICTORY EFFICIENCY
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded">
              <span className="text-xs font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block">MOST DEPLOYED</span>
              <span className="text-base font-display font-black text-[#1A2332] dark:text-white">Vale // Tactical Blitz</span>
              <span className="text-xs font-tech text-[#10b981] block mt-1">74.2% WINRATE (182 MATCHES)</span>
            </div>
            <div className="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded">
              <span className="text-xs font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block">HIGHEST SURVIVAL</span>
              <span className="text-base font-display font-black text-[#1A2332] dark:text-white">Brann // Aegis Fortress</span>
              <span className="text-xs font-tech text-[#0284C7] dark:text-[#4DD9FF] block mt-1">82.0% INTEGRITY PRESERVATION</span>
            </div>
            <div className="p-3 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded">
              <span className="text-xs font-tech font-bold text-slate-500 dark:text-slate-400 uppercase block">AVERAGE COMBAT DURATION</span>
              <span className="text-base font-display font-black text-[#1A2332] dark:text-white">16M 42S</span>
              <span className="text-xs font-tech text-slate-500 dark:text-slate-400 block mt-1">FAST ENGAGEMENT TEMPO</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
