import React, { useState, useEffect } from 'react';
import { PlayerProfile, PlayerLoadout } from '../types';
import { getCommanderById } from '../data/commandersData';
import { getVehicleById } from '../data/loadoutData';
import { getRankTierByRr } from '../data/rankTiers';
import { HeroCharacterGraphic } from './HeroCharacterGraphic';
import { RankInsignia } from './RankInsignia';
import {
  Shield,
  Zap,
  Waves,
  Radio,
  Sparkles,
  ChevronRight,
  AlertTriangle,
  Skull,
  Crosshair,
} from 'lucide-react';

export interface AICommanderOpponent {
  name: string;
  title: string;
  avatarIcon: string;
  colorHex: string;
  specialty: string;
  commanderSkill: string;
  landVehicle: string;
  seaVehicle: string;
  amphibiousVehicle: string;
  powerLevel: number;
  difficulty: 'STANDARD' | 'VETERAN' | 'ELITE' | 'NIGHTMARE';
}

interface VSLoadingScreenProps {
  profile: PlayerProfile;
  loadout: PlayerLoadout;
  opponent: AICommanderOpponent;
  onLoadingComplete: () => void;
}

const LOADING_STATUS_MESSAGES = [
  'SYNCHRONIZING TACTICAL HERO SYSTEMS...',
  'CALIBRATING ARCHIPELAGO OCEANIC HEX GRID...',
  'DEPLOYING COMBAT FLOTILLA & SIEGE ENGINES...',
  'OPTIMIZING HIGH-ENERGY PASSIVE DOCTRINES...',
  'TACTICAL ARENA READY // COMMENCE ENGAGEMENT...',
];

export const VSLoadingScreen: React.FC<VSLoadingScreenProps> = ({
  profile,
  loadout,
  opponent,
  onLoadingComplete,
}) => {
  const [progress, setProgress] = useState(18);
  const [statusIndex, setStatusIndex] = useState(0);

  const playerCommander = getCommanderById(profile.activeCommanderId);
  const playerLandVeh = getVehicleById(loadout.equippedLandVehicleId);
  const playerSeaVeh = getVehicleById(loadout.equippedSeaVehicleId);
  const playerAmphVeh = getVehicleById(loadout.equippedAmphibiousVehicleId);
  const rankTier = getRankTierByRr(profile.rankRating);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 20) + 10;
        return next > 100 ? 100 : next;
      });
    }, 400);

    const statusInterval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % LOADING_STATUS_MESSAGES.length);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(statusInterval);
    };
  }, []);

  // Auto-proceed when loading completes
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        onLoadingComplete();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [progress, onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between select-none overflow-hidden bg-[#070b12] text-white">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#223249_1px,transparent_1px),linear-gradient(to_bottom,#223249_1px,transparent_1px)] bg-[size:32px_32px]" />

      {/* ========================================================================= */}
      {/* TOP HEADER BAR */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249] shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
              COMBAT THEATER INSERTION // ARENA 07
            </h1>
            <p className="text-[11px] text-slate-400 font-mono">
              ARCHIPELAGO OCEANIC SECTOR 7-A // DOMINANCE PROTOCOL
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-[#090e17] px-3 py-1.5 border border-[#1b283b] text-cyan-300 font-bold hidden sm:flex items-center gap-2">
            <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
            <span>OBJECTIVE: <strong className="text-white">12 COMBAT PTS</strong></span>
          </div>
          <div className="bg-[#090e17] px-3 py-1.5 border border-[#1b283b] text-amber-300 font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>STATUS: <strong className="text-white">DEPLOYING FLOTILLA</strong></span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CENTER: DUAL OPERATOR CLASH STAGE */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex-1 grid grid-cols-12 gap-4 sm:gap-6 items-stretch p-4 sm:p-6 my-auto max-w-7xl w-full mx-auto">
        {/* ========================================================================= */}
        {/* LEFT: ALLIED OPERATOR & FLEET DECK (COLS 1-5) */}
        {/* ========================================================================= */}
        <div
          className="col-span-12 lg:col-span-5 bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col justify-between overflow-hidden"
          style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
        >
          {/* Card Top Strip */}
          <div className="px-5 py-2.5 bg-[#121826] border-b border-[#223249] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 inline-block" />
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                ALLIED EXPEDITIONARY FLEET
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">SECTOR BLUE</span>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            {/* Player Identity Strip */}
            <div className="flex items-center justify-between bg-[#090e17] p-3 border border-[#1b283b]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  <RankInsignia tierNumber={rankTier.tierNumber} size="sm" className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    OPERATOR // {profile.name}
                  </div>
                  <div className="text-sm font-black font-hud text-amber-400 uppercase tracking-wide flex items-center gap-2">
                    <span>{rankTier.name}</span>
                    <span className="text-xs font-mono text-cyan-300 font-normal">
                      ◈ {profile.rankRating} RR
                    </span>
                  </div>
                </div>
              </div>

              <span className="px-2 py-0.5 bg-[#121a28] border border-[#1f2b3e] text-slate-300 text-[10px] font-mono font-bold">
                {rankTier.tierCode}
              </span>
            </div>

            {/* Commander Showcase Box */}
            <div className="flex items-center gap-4 bg-[#090e17] p-4 border border-[#1b283b]">
              <HeroCharacterGraphic
                commanderId={playerCommander.id}
                name={playerCommander.name}
                specialty={playerCommander.specialty}
                colorHex={playerCommander.colorHex}
                size="lg"
                className="flex-shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="text-xl sm:text-2xl font-black uppercase text-white font-hud tracking-tight truncate">
                  {playerCommander.name}
                </div>
                <div className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                  {playerCommander.title}
                </div>
                <div className="text-[11px] font-mono text-amber-300 mt-2 flex items-center gap-1.5 bg-[#121826] p-1.5 border border-[#1e2a3c]">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span className="truncate">Aura: {playerCommander.synergyBuffs.globalAuraBonus}</span>
                </div>
              </div>
            </div>

            {/* Equipped Fleet Units */}
            <div className="space-y-1.5 border-t border-[#1b283b] pt-3 text-xs font-mono">
              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span>LAND: {playerLandVeh.name}</span>
                </span>
                <span className="text-slate-400 font-normal">{playerLandVeh.stats.hullHp} HP ◈ {playerLandVeh.stats.firepower} DPS</span>
              </div>

              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <Waves className="w-3.5 h-3.5 text-cyan-400" />
                  <span>SEA: {playerSeaVeh.name}</span>
                </span>
                <span className="text-slate-400 font-normal">{playerSeaVeh.stats.hullHp} HP ◈ {playerSeaVeh.stats.firepower} DPS</span>
              </div>

              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>AMPHIBIOUS: {playerAmphVeh.name}</span>
                </span>
                <span className="text-slate-400 font-normal">{playerAmphVeh.stats.hullHp} HP ◈ {playerAmphVeh.stats.firepower} DPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CENTER: TACTICAL VS PILLAR (COLS 6-7) */}
        {/* ========================================================================= */}
        <div className="col-span-12 lg:col-span-2 flex flex-col items-center justify-center text-center my-auto py-2">
          <div className="w-14 h-14 bg-[#121826] border border-[#223249] text-[#f5c518] font-hud font-black text-2xl flex items-center justify-center shadow-lg">
            VS
          </div>
          <div className="mt-2.5 px-2.5 py-0.5 bg-[#090e17] border border-[#1b283b] text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            SECTOR 07
          </div>
          <span className="text-[10px] font-mono text-amber-400 mt-1 uppercase font-bold">
            TACTICAL AI ENGAGED
          </span>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT: HOSTILE AI OVERLORD FLEET (COLS 8-12) */}
        {/* ========================================================================= */}
        <div
          className="col-span-12 lg:col-span-5 bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col justify-between overflow-hidden"
          style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
        >
          {/* Card Top Strip */}
          <div className="px-5 py-2.5 bg-[#121826] border-b border-[#223249] flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-400">SECTOR RED</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                HOSTILE SECTOR OVERLORD
              </span>
              <span className="w-2 h-2 bg-rose-500 inline-block" />
            </div>
          </div>

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            {/* Enemy Threat Clearance Strip */}
            <div className="flex items-center justify-between bg-[#090e17] p-3 border border-[#1b283b]">
              <div className="flex items-center gap-2 text-xs font-mono text-rose-300 font-bold">
                <Skull className="w-4 h-4 text-rose-400" />
                <span>THREAT: <strong className="text-white uppercase font-hud">{opponent.difficulty}</strong></span>
              </div>
              <span className="px-2 py-0.5 bg-[#200a12] border border-rose-500/30 text-rose-300 text-[10px] font-mono font-bold uppercase">
                PWR: {opponent.powerLevel}
              </span>
            </div>

            {/* Enemy Commander Showcase Box */}
            <div className="flex items-center justify-between gap-4 bg-[#090e17] p-4 border border-[#1b283b] text-right">
              <div className="flex-1 min-w-0">
                <div className="text-xl sm:text-2xl font-black uppercase text-white font-hud tracking-tight truncate">
                  {opponent.name}
                </div>
                <div className="text-xs font-mono text-rose-300 uppercase tracking-wider">
                  {opponent.title}
                </div>
                <div className="text-[11px] font-mono text-amber-300 mt-2 flex items-center justify-end gap-1.5 bg-[#121826] p-1.5 border border-[#1e2a3c]">
                  <span className="truncate">Doctrine: {opponent.commanderSkill}</span>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                </div>
              </div>

              <HeroCharacterGraphic
                commanderId="hostile-overlord"
                name={opponent.name}
                specialty={opponent.specialty}
                colorHex={opponent.colorHex}
                size="lg"
                isEnemy={true}
                className="flex-shrink-0"
              />
            </div>

            {/* Enemy Fleet Breakdown */}
            <div className="space-y-1.5 border-t border-[#1b283b] pt-3 text-xs font-mono">
              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-400 font-normal">SIEGE CORPS</span>
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <span>{opponent.landVehicle}</span>
                  <Shield className="w-3.5 h-3.5 text-rose-400" />
                </span>
              </div>

              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-400 font-normal">WAR FLEET</span>
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <span>{opponent.seaVehicle}</span>
                  <Waves className="w-3.5 h-3.5 text-sky-400" />
                </span>
              </div>

              <div className="flex items-center justify-between bg-[#090e17] px-3 py-2 border border-[#1b283b]">
                <span className="text-slate-400 font-normal">ASSAULT CORPS</span>
                <span className="text-slate-300 font-bold flex items-center gap-2">
                  <span>{opponent.amphibiousVehicle}</span>
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM: LOADING STATUS & INSERTION BAR */}
      {/* ========================================================================= */}
      <div className="relative z-10 flex flex-col gap-2.5 px-6 py-3.5 bg-[#121826] border-t border-[#223249] shadow-2xl">
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2.5 text-slate-300">
            <div className="w-3.5 h-3.5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
            <span className="tracking-wide text-cyan-300 font-bold">
              {LOADING_STATUS_MESSAGES[statusIndex]}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-bold font-mono text-sm">
              {progress}%
            </span>
            {progress >= 30 && (
              <button
                onClick={onLoadingComplete}
                className="px-5 py-1.5 bg-[#f5c518] hover:bg-[#eab308] text-black font-black uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer shadow flex items-center gap-1.5"
              >
                <span>LAUNCH INSERTION</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Progress Line */}
        <div className="w-full h-1.5 bg-[#090e17] border border-[#1b283b] overflow-hidden">
          <div
            className="h-full bg-[#f5c518] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
