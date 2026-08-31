import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Swords,
  Trophy,
  Shield,
  Sparkles,
  ChevronRight,
  Gift,
  Flame,
  Zap,
  Award,
  Layers,
  Crosshair,
  Radio,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { HeroSlot } from '../common/HeroSlot';
import { HudButton } from '../common/HudButton';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { GameModeType, HeroModel, PlayerProfile, ScreenType } from '../../types';

export interface MainMenuScreenProps {
  player: PlayerProfile;
  heroes: HeroModel[];
  activeHeroIndex: number;
  onHeroChange: (index: number) => void;
  onNavigate: (screen: ScreenType) => void;
  onOpenMatchmaking: () => void;
  onOpenModeSelect: () => void;
  selectedMode: GameModeType;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  player,
  heroes,
  activeHeroIndex,
  onHeroChange,
  onNavigate,
  onOpenMatchmaking,
  onOpenModeSelect,
  selectedMode,
}) => {
  const currentHero = heroes[activeHeroIndex] || heroes[0];

  const modeDetails: Record<
    GameModeType,
    { name: string; tag: string; desc: string; reward: string; power: string }
  > = {
    ranked: {
      name: 'RANKED 1v1 SKIRMISH',
      tag: 'COMPETITIVE RANKED',
      desc: 'Competitive battleframe matchmaking against tactical pilots. Earn Rank Rating (RR) and climb the ladder.',
      reward: '+120 RR & 250 NANITES',
      power: '3,385 RR',
    },
    classic: {
      name: 'STANDARD COMBAT ARENA',
      tag: 'STANDARD 5v5',
      desc: 'Standard tactical simulation requiring coordinated Strike, Aegis, and Artillery maneuvers.',
      reward: 'TACTICAL CRATE',
      power: 'UNRANKED',
    },
    brawl: {
      name: 'NANITE OVERDRIVE BRAWL',
      tag: 'FAST BRAWL',
      desc: 'Fast-paced single-corridor combat with rapid energy recharge and double Overdrive charges.',
      reward: '350 NANITES',
      power: 'ARCADE',
    },
    protocol_clash: {
      name: 'AEGIS BOSS CLASH',
      tag: 'ELITE TRIAL',
      desc: 'Face off against legendary Commander frames with supreme synergy bonuses and heavy armor.',
      reward: 'PILOT BLUEPRINT',
      power: 'HERO TRIAL',
    },
    custom: {
      name: 'SIMULATION PROVING GROUNDS',
      tag: 'PRACTICE LAB',
      desc: 'Test newly calibrated battleframes, beam weapons, and doctrine synergies in sandbox simulation.',
      reward: 'PRACTICE XP',
      power: 'CUSTOM',
    },
  };

  const activeModeInfo = modeDetails[selectedMode] || modeDetails.ranked;

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col justify-between select-none overflow-hidden bg-[#CBD5E1]">
      {/* Light silver-to-navy background scene with diagonal speed lines */}
      <SpeedLinesBackground intensity="normal" withParticles={true} />

      {/* Top Play Bar: Mode Selector Pill & Server Status (Light Theme) */}
      <div className="relative z-20 px-4 sm:px-8 pt-3 pb-1 flex items-center justify-between pointer-events-auto">
        {/* Mode Selector Pill Button */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-mono text-[10px] font-bold text-[#0284C7] tracking-widest uppercase">
            // ACTIVE THEATER OF WAR
          </span>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenModeSelect();
            }}
            className="flex items-center gap-2.5 px-3.5 py-1.5 bg-[#E8ECF0] hover:bg-white text-[#1A2332] border-2 border-[#CBD5E1] hover:border-[#0284C7] skew-x-[-10deg] cursor-pointer transition-all shadow-md"
          >
            <div className="w-2 h-2 rounded-full bg-[#0284C7] shadow-[0_0_6px_#0284C7] skew-x-[10deg]" />
            <span className="font-display font-black text-sm italic uppercase text-[#1A2332] skew-x-[10deg]">
              {activeModeInfo.name}
            </span>
            <span className="text-[10px] text-slate-500 skew-x-[10deg]">▾</span>
          </button>
        </div>

        {/* Server Status Pill */}
        <div className="flex items-center gap-2 px-3 py-1 bg-[#E8ECF0] border-2 border-[#CBD5E1] skew-x-[-10deg] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse skew-x-[10deg]" />
          <span className="font-tech text-[10px] font-bold text-slate-600 uppercase tracking-wide skew-x-[10deg]">
            SECTOR-07 ONLINE • 24MS
          </span>
        </div>
      </div>

      {/* Main 3-Column Center Stage (Light Theme) */}
      <div className="relative z-20 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center px-4 sm:px-8 py-2 gap-4">
        {/* Left Column: Selected Mode Dossier Card */}
        <div className="lg:col-span-3 flex flex-col gap-3 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 sm:p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-tr shadow-[0_12px_32px_rgba(13,20,31,0.12)] text-[#1A2332]"
          >
            {/* Dossier Header */}
            <div className="mb-2">
              <span className="font-mono text-[10px] font-bold text-[#0284C7] uppercase tracking-wider block">
                // {activeModeInfo.tag}
              </span>
              <h3 className="font-display font-black text-lg sm:text-xl uppercase italic text-[#1A2332] leading-tight mt-0.5">
                {activeModeInfo.name}
              </h3>
            </div>

            <p className="font-tech text-xs text-slate-600 leading-relaxed mb-4">
              {activeModeInfo.desc}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2 p-2.5 bg-white border border-[#CBD5E1] clip-chamfer-sm mb-4 shadow-sm">
              <div>
                <span className="text-[9px] font-tech text-slate-500 uppercase block">
                  VICTORY REWARD
                </span>
                <span className="font-display font-black text-xs text-[#F59E0B]">
                  {activeModeInfo.reward}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-tech text-slate-500 uppercase block">
                  COMBAT POWER
                </span>
                <span className="font-display font-black text-xs text-[#0284C7]">
                  {activeModeInfo.power}
                </span>
              </div>
            </div>

            {/* Change Game Mode Button */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenModeSelect();
              }}
              className="w-full py-2 px-3 bg-white hover:bg-[#DFE5EC] border border-[#CBD5E1] hover:border-[#0284C7] text-[#1A2332] flex items-center justify-between text-xs font-display font-black uppercase tracking-wider cursor-pointer transition-all clip-chamfer-sm shadow-sm"
            >
              <span>CHANGE GAME MODE</span>
              <span className="text-[#0284C7]">›</span>
            </button>
          </motion.div>
        </div>

        {/* Center Column: 3D Holographic Character & Matchmaking Action Dock */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px] pointer-events-none">
          {/* Top Unified Commander Identity & Switch Button */}
          <div className="relative z-30 pointer-events-auto mb-2">
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigate('commanders');
              }}
              title="Click to Switch Commander"
              className="flex items-center gap-3 px-4 py-2 bg-[#E8ECF0] border-2 border-[#CBD5E1] hover:border-[#0284C7] clip-chamfer-md cursor-pointer transition-all shadow-[0_8px_20px_rgba(13,20,31,0.12)] group"
            >
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0284C7] shadow-[0_0_6px_#0284C7]" />
                  <span className="text-[10px] font-tech font-bold text-slate-500 uppercase">
                    ACTIVE PROTOCOL
                  </span>
                </div>
                <h4 className="font-display font-black text-base uppercase text-[#1A2332] group-hover:text-[#0284C7] transition-colors leading-none mt-0.5">
                  {currentHero.name} // {currentHero.role}
                </h4>
              </div>

              <div className="pl-3 border-l border-slate-300 flex items-center gap-1 text-xs font-display font-bold text-[#0284C7]">
                <span>SWITCH</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>

          {/* 3D Character Hero Slot */}
          <div className="relative w-full h-[320px] sm:h-[400px] flex items-center justify-center pointer-events-auto">
            <HeroSlot
              heroes={heroes}
              activeHeroIndex={activeHeroIndex}
              onHeroChange={onHeroChange}
            />
          </div>

          {/* Center Bottom Matchmaking Action Bar */}
          <div className="relative z-30 pointer-events-auto mt-2">
            <HudButton
              variant="cta"
              size="xl"
              glow
              skew
              onClick={() => {
                soundEngine.playCta();
                onOpenMatchmaking();
              }}
              leftIcon={<Swords className="w-6 h-6 text-[#4DD9FF] animate-pulse" />}
              className="min-w-[240px] sm:min-w-[300px] text-xl sm:text-2xl font-black py-4 sm:py-5 border-2 border-[#4DD9FF] shadow-[0_0_40px_rgba(77,217,255,0.7),0_8px_0_#0D141F]"
            >
              START BATTLE
            </HudButton>
          </div>
        </div>

        {/* Right Column: Battle Readiness Telemetry Card */}
        <div className="lg:col-span-3 flex flex-col gap-3 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 sm:p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-[0_12px_32px_rgba(13,20,31,0.12)] text-[#1A2332]"
          >
            <div className="mb-3">
              <span className="font-mono text-[10px] font-bold text-[#0284C7] uppercase tracking-wider block">
                // BATTLEFRAME TELEMETRY
              </span>
              <h3 className="font-display font-black text-lg sm:text-xl uppercase italic text-[#1A2332] leading-tight mt-0.5">
                COMBAT READINESS
              </h3>
            </div>

            {/* Telemetry Progress Bars */}
            <div className="flex flex-col gap-3 mb-4">
              <div>
                <div className="flex items-center justify-between text-[10px] font-tech font-bold text-slate-600 mb-1">
                  <span>ASSAULT STRIKER WING</span>
                  <span className="text-[#10B981]">100% READY</span>
                </div>
                <div className="w-full h-2 bg-[#CBD5E1] rounded-full overflow-hidden">
                  <div className="h-full bg-[#10B981] rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10px] font-tech font-bold text-slate-600 mb-1">
                  <span>HEAVY AEGIS BULWARK</span>
                  <span className="text-[#0284C7]">85% ARMORED</span>
                </div>
                <div className="w-full h-2 bg-[#CBD5E1] rounded-full overflow-hidden">
                  <div className="h-full bg-[#0284C7] rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[10px] font-tech font-bold text-slate-600 mb-1">
                  <span>PHASE SHIFT INFILTRATORS</span>
                  <span className="text-[#F59E0B]">70% SYNC</span>
                </div>
                <div className="w-full h-2 bg-[#CBD5E1] rounded-full overflow-hidden">
                  <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: '70%' }} />
                </div>
              </div>
            </div>

            {/* Inspect Armory CTA */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigate('fleet');
              }}
              className="w-full py-2 px-3 bg-white hover:bg-[#DFE5EC] border border-[#CBD5E1] hover:border-[#0284C7] text-[#1A2332] flex items-center justify-between text-xs font-display font-black uppercase tracking-wider cursor-pointer transition-all clip-chamfer-sm shadow-sm"
            >
              <span>INSPECT MECHA ARMORY</span>
              <span className="text-[#0284C7]">›</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom HUD Bar (Light Theme) */}
      <footer className="relative z-20 px-4 sm:px-8 py-2 bg-[#DFE5EC] border-t border-[#CBD5E1] flex items-center justify-between text-xs font-tech text-slate-600 shadow-inner">
        <button
          onClick={() => {
            soundEngine.playClick();
            onNavigate('inbox');
          }}
          className="flex items-center gap-2 hover:text-[#0284C7] cursor-pointer transition-colors"
        >
          <div className="w-5 h-5 bg-[#CBD5E1] border border-slate-400 rounded flex items-center justify-center text-[10px] text-[#0284C7]">
            💬
          </div>
          <span>Press Enter To Open Comms Dispatch</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.2 bg-[#CBD5E1] border border-slate-400 rounded text-[10px] font-mono text-[#1A2332]">
            SECTOR-07
          </span>
          <span className="text-[11px] text-slate-500 font-bold">ASPIRANT HUD V2.0</span>
        </div>
      </footer>
    </div>
  );
};
