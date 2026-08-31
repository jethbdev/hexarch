import React, { useState, useEffect } from 'react';
import { PlayerProfile, PlayerLoadout, Commander, CommanderBuffTrait } from '../types';
import { INITIAL_COMMANDERS, getCommanderById } from '../data/commandersData';
import { INITIAL_VEHICLES, getVehicleById } from '../data/loadoutData';
import { getRankTierByRr } from '../data/rankTiers';
import { HeroCharacterGraphic } from './HeroCharacterGraphic';
import { RankInsignia } from './RankInsignia';
import {
  Swords,
  Trophy,
  Shield,
  Zap,
  Target,
  Users,
  Radio,
  CheckCircle2,
  Clock,
  Flame,
  Volume2,
  Plus,
  Play,
  X,
  Sparkles,
  ChevronRight,
  Crosshair,
  Award,
  Waves,
  Cpu,
  RefreshCw,
  RotateCw,
  HelpCircle,
  BarChart2,
  Check,
  Star,
  Info,
  ChevronDown,
  Layers,
  AlertTriangle,
  Compass,
  Skull,
} from 'lucide-react';

interface MainMenuViewProps {
  profile: PlayerProfile;
  loadout: PlayerLoadout;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onNavigateToProfile: () => void;
  onNavigateToShop: () => void;
  onNavigateToCommanders: () => void;
  onNavigateToLoadout: () => void;
  onLaunchMatch?: (opponent: AICommanderOpponent) => void;
}

export type SinglePlayerModeId = 'SKIRMISH_RANKED' | 'CAMPAIGN_SIEGE' | 'COMMANDER_DUEL' | 'PROVING_GROUNDS';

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

const AI_OPPONENTS: AICommanderOpponent[] = [
  {
    name: 'ADMIRAL KORVIN',
    title: 'THE ABYSSAL ARCHON',
    avatarIcon: 'anchor',
    colorHex: '#0284c7',
    specialty: 'SEA SUPREMACY',
    commanderSkill: 'Sub-Surface Torpedo Saturation',
    landVehicle: 'T-99 Goliath Siege Tank',
    seaVehicle: 'Leviathan Battleship',
    amphibiousVehicle: 'Storm-Skimmer Hovercraft',
    powerLevel: 3200,
    difficulty: 'VETERAN',
  },
  {
    name: 'GENERAL VOLKOV',
    title: 'THE IRON BASTION',
    avatarIcon: 'shield-alert',
    colorHex: '#ea580c',
    specialty: 'LAND SIEGE',
    commanderSkill: 'Kinetic Concussion Cannonade',
    landVehicle: 'M-44 Mammoth Rail-Walker',
    seaVehicle: 'Aegis Missile Cruiser',
    amphibiousVehicle: 'Chimera Hydrofoil Breacher',
    powerLevel: 3450,
    difficulty: 'ELITE',
  },
  {
    name: 'COMMANDER TANYA',
    title: 'THE RECON VORTEX',
    avatarIcon: 'wind',
    colorHex: '#10b981',
    specialty: 'AMPHIBIOUS BLITZ',
    commanderSkill: 'Hover-Warp Flank Ambush',
    landVehicle: 'Vanguard Rapid Hunter',
    seaVehicle: 'Typhoon Torpedo Destroyer',
    amphibiousVehicle: 'Kraken Assault Carrier',
    powerLevel: 3100,
    difficulty: 'STANDARD',
  },
];

const SINGLE_PLAYER_MODES = [
  {
    id: 'SKIRMISH_RANKED' as SinglePlayerModeId,
    name: 'RANKED 1v1 SKIRMISH',
    shortName: 'RANKED 1v1',
    badge: 'COMPETITIVE RANKED',
    badgeColor: 'text-amber-400 border-amber-500/50 bg-amber-500/10',
    description: 'Single-Player Matchmaking against AI Fleet Commanders. Earn Rank Rating (RR) and climb the global ladder.',
    icon: <Trophy className="w-4 h-4 text-amber-400" />,
  },
  {
    id: 'CAMPAIGN_SIEGE' as SinglePlayerModeId,
    name: 'ARCHIPELAGO CAMPAIGN',
    shortName: 'CAMPAIGN',
    badge: 'STORY MISSIONS',
    badgeColor: 'text-cyan-400 border-cyan-500/50 bg-cyan-500/10',
    description: 'Sequential single-player combat scenarios requiring tactical Land, Sea, and Amphibious coordination.',
    icon: <Swords className="w-4 h-4 text-cyan-400" />,
  },
  {
    id: 'COMMANDER_DUEL' as SinglePlayerModeId,
    name: 'COMMANDER BOSS TRIAL',
    shortName: 'BOSS TRIAL',
    badge: 'ELITE BOSS TRIAL',
    badgeColor: 'text-purple-400 border-purple-500/50 bg-purple-500/10',
    description: 'Face off against legendary Overlords with supreme fleet synergy bonuses.',
    icon: <Award className="w-4 h-4 text-purple-400" />,
  },
  {
    id: 'PROVING_GROUNDS' as SinglePlayerModeId,
    name: 'SIMULATION PROVING GROUNDS',
    shortName: 'PROVING GROUNDS',
    badge: 'PRACTICE LAB',
    badgeColor: 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10',
    description: 'Test newly equipped tanks, warships, and commander bonus doctrines in a sandbox simulation.',
    icon: <Crosshair className="w-4 h-4 text-emerald-400" />,
  },
];

export const MainMenuView: React.FC<MainMenuViewProps> = ({
  profile,
  loadout,
  onUpdateProfile,
  onNavigateToProfile,
  onNavigateToShop,
  onNavigateToCommanders,
  onNavigateToLoadout,
  onLaunchMatch,
}) => {
  const [selectedMode, setSelectedMode] = useState<SinglePlayerModeId>('SKIRMISH_RANKED');
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [isSearchingMatch, setIsSearchingMatch] = useState(false);
  const [searchSeconds, setSearchSeconds] = useState(0);
  const [matchFound, setMatchFound] = useState(false);
  const [matchedOpponent, setMatchedOpponent] = useState<AICommanderOpponent>(AI_OPPONENTS[0]);
  const [acceptTimer, setAcceptTimer] = useState(10);
  const [modelRotation, setModelRotation] = useState(15);

  const playerCommander = getCommanderById(profile.activeCommanderId);
  const playerRankTier = getRankTierByRr(profile.rankRating);

  // Matchmaking simulation timer
  useEffect(() => {
    let interval: any = null;
    if (isSearchingMatch && !matchFound) {
      interval = setInterval(() => {
        setSearchSeconds((prev) => {
          if (prev >= 2) {
            const randomOpponent = AI_OPPONENTS[Math.floor(Math.random() * AI_OPPONENTS.length)];
            setMatchedOpponent(randomOpponent);
            setMatchFound(true);
            setAcceptTimer(10);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } else if (!isSearchingMatch) {
      setSearchSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isSearchingMatch, matchFound]);

  // Accept timer countdown
  useEffect(() => {
    let interval: any = null;
    if (matchFound) {
      interval = setInterval(() => {
        setAcceptTimer((prev) => {
          if (prev <= 1) {
            handleDeployToBattle();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [matchFound]);

  const handleStartSearch = () => {
    setMatchFound(false);
    setIsSearchingMatch(true);
    setShowModeSelector(false);
  };

  const handleCancelSearch = () => {
    setIsSearchingMatch(false);
    setMatchFound(false);
  };

  const handleDeployToBattle = () => {
    setIsSearchingMatch(false);
    setMatchFound(false);
    if (onLaunchMatch) {
      onLaunchMatch(matchedOpponent);
    }
  };

  const currentModeInfo =
    SINGLE_PLAYER_MODES.find((m) => m.id === selectedMode) || SINGLE_PLAYER_MODES[0];

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-y-auto px-4 sm:px-6 py-3 select-none">
      {/* Dynamic Background Grid & Atmosphere */}
      <div className="absolute inset-0 bg-radial-gradient from-[#0e1726]/60 via-transparent to-transparent pointer-events-none" />

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* MATCH FOUND MODAL (UNIFIED MENU MODAL SYSTEM) */}
      {/* ========================================================================= */}
      {matchFound && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
          <div
            className="relative w-full max-w-4xl bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
            style={{
              clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
            }}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
                  <Radio className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                    MATCH ENGAGEMENT LOCATED
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Arena 07 // Mode: {currentModeInfo.name} // Autodeploy in {acceptTimer}s
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
                  {acceptTimer}S REMAINING
                </span>
                <button
                  onClick={handleCancelSearch}
                  className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Decline match"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Countdown Progress Line */}
            <div className="w-full h-1.5 bg-[#050b14] overflow-hidden">
              <div
                className="h-full bg-[#f5c518] transition-all duration-1000 ease-linear"
                style={{ width: `${(acceptTimer / 10) * 100}%` }}
              />
            </div>

            {/* Body Content */}
            <div className="p-6 bg-[#0d131f] space-y-4">
              {/* Dual Hero Clash Showcase */}
              <div className="grid grid-cols-12 gap-4 items-stretch">
                {/* Allied Player Hero Card */}
                <div className="col-span-12 sm:col-span-5 bg-[#090e17] border border-[#1b283b] p-4 flex flex-col items-center text-center relative">
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider bg-[#0d1726] px-2.5 py-0.5 border border-cyan-500/30 mb-2">
                    ALLIED OPERATOR
                  </span>

                  <div className="my-2">
                    <HeroCharacterGraphic
                      commanderId={playerCommander.id}
                      name={playerCommander.name}
                      specialty={playerCommander.specialty}
                      colorHex={playerCommander.colorHex}
                      size="md"
                    />
                  </div>

                  <div className="text-lg font-black font-hud text-white uppercase tracking-tight truncate w-full">
                    {playerCommander.name}
                  </div>

                  {/* Rank & Rating with authentic RankInsignia */}
                  <div className="text-xs font-mono text-cyan-300 font-bold flex items-center justify-center gap-2 mt-1">
                    <RankInsignia tierNumber={playerRankTier.tierNumber} size="sm" className="w-4 h-4" />
                    <span className="text-amber-400 font-hud text-xs">{playerRankTier.name}</span>
                    <span>◈</span>
                    <span className="text-slate-300">{profile.rankRating} RR</span>
                  </div>

                  <div className="text-[10px] font-mono text-slate-400 mt-3 pt-2 border-t border-white/5 w-full truncate flex items-center justify-center gap-1.5">
                    <Waves className="w-3 h-3 text-cyan-400" />
                    <span>DECK: {getVehicleById(loadout.equippedSeaVehicleId).name}</span>
                  </div>
                </div>

                {/* VS Center Pillar */}
                <div className="col-span-12 sm:col-span-2 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-[#121826] border border-[#223249] text-[#f5c518] font-hud font-black text-xl flex items-center justify-center shadow">
                    VS
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase">SECTOR 07</span>
                </div>

                {/* Hostile AI Commander Card */}
                <div className="col-span-12 sm:col-span-5 bg-[#090e17] border border-[#1b283b] p-4 flex flex-col items-center text-center relative">
                  <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider bg-[#200a12] px-2.5 py-0.5 border border-rose-500/30 mb-2">
                    HOSTILE OVERLORD
                  </span>

                  <div className="my-2">
                    <HeroCharacterGraphic
                      commanderId="hostile-ai"
                      name={matchedOpponent.name}
                      specialty={matchedOpponent.specialty}
                      colorHex={matchedOpponent.colorHex}
                      size="md"
                      isEnemy={true}
                    />
                  </div>

                  <div className="text-lg font-black font-hud text-white uppercase tracking-tight truncate w-full">
                    {matchedOpponent.name}
                  </div>

                  <div className="text-xs font-mono text-rose-300 font-bold flex items-center justify-center gap-1.5 mt-1">
                    <Skull className="w-3.5 h-3.5 text-rose-400" />
                    <span className="text-rose-400 uppercase font-hud text-xs">{matchedOpponent.difficulty}</span>
                    <span>◈</span>
                    <span className="text-slate-300">PWR {matchedOpponent.powerLevel}</span>
                  </div>

                  <div className="text-[10px] font-mono text-slate-400 mt-3 pt-2 border-t border-white/5 w-full truncate flex items-center justify-center gap-1.5">
                    <Shield className="w-3 h-3 text-rose-400" />
                    <span>DECK: {matchedOpponent.seaVehicle}</span>
                  </div>
                </div>
              </div>

              {/* Tactical Location Summary Box */}
              <div className="p-3 bg-[#090e17] border border-[#1b283b] text-xs font-mono text-slate-300 flex flex-col sm:flex-row justify-between items-center gap-2">
                <div>
                  <span className="text-cyan-400 font-bold uppercase block font-hud text-xs">
                    THEATER: ARCHIPELAGO OCEANIC SECTOR 7-A
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Atmosphere: Storm Winds Active ◈ High Ground Platforms ◈ Salvo Warfare
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  SYSTEMS LINKED & READY
                </span>
              </div>
            </div>

            {/* Footer Bar / Actions */}
            <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-end gap-3">
              <button
                onClick={handleCancelSearch}
                className="px-4 py-2 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                DECLINE MATCH
              </button>

              <button
                onClick={handleDeployToBattle}
                className="flex items-center gap-2 px-6 py-2 bg-[#f5c518] hover:bg-[#eab308] text-black font-black uppercase text-xs sm:text-sm font-hud tracking-wider transition-colors cursor-pointer shadow"
              >
                <Play className="w-4 h-4 fill-black" />
                <span>ENTER COMBAT THEATER</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CENTER: GRAND 3D COMMANDER MODEL SHOWCASE STAGE */}
      {/* ========================================================================= */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center min-h-[360px] my-1">
        {/* Ambient Commander Color Aura */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none transition-all duration-700"
          style={{ backgroundColor: playerCommander.colorHex }}
        />

        {/* 3D Holographic Pedestal / Stage Rings */}
        <div className="relative w-full max-w-xl h-64 sm:h-80 flex flex-col items-center justify-center">
          {/* Hologram Projection Platform Rings */}
          <div
            className="absolute bottom-6 w-80 sm:w-96 h-36 rounded-full border-2 border-cyan-400/40 pointer-events-none"
            style={{
              transform: 'rotateX(72deg)',
              boxShadow: `0 0 50px ${playerCommander.colorHex}55`,
            }}
          />
          <div
            className="absolute bottom-8 w-64 sm:w-72 h-28 rounded-full border border-dashed border-cyan-300/30 pointer-events-none animate-spin"
            style={{
              transform: 'rotateX(72deg)',
              animationDuration: '24s',
            }}
          />

          {/* 3D COMMANDER MODEL REPRESENTATION */}
          <div
            className="relative z-10 flex flex-col items-center justify-center transition-transform duration-500 cursor-pointer group"
            onClick={() => setModelRotation((prev) => (prev + 45) % 360)}
            style={{
              transform: `perspective(700px) rotateY(${modelRotation}deg)`,
            }}
          >
            {/* Commander Large 3D Shield Crest */}
            <div
              className="w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center text-white font-hud font-black text-5xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border-2 transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundColor: `${playerCommander.colorHex}33`,
                borderColor: playerCommander.accentHex,
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                boxShadow: `0 0 40px ${playerCommander.colorHex}88`,
              }}
            >
              {playerCommander.specialty === 'SEA_SUPREMACY' ? (
                <Waves className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-300 animate-pulse" />
              ) : playerCommander.specialty === 'LAND_FORTRESS' ? (
                <Shield className="w-16 h-16 sm:w-20 sm:h-20 text-orange-300 animate-pulse" />
              ) : (
                <Zap className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-300 animate-pulse" />
              )}
            </div>

            {/* Clearance Level Tag */}
            <div className="absolute -bottom-3 px-3 py-0.5 bg-black/90 border border-cyan-400 text-cyan-300 font-mono text-[10px] font-bold shadow-lg">
              ★ CLEARANCE LV.{playerCommander.level}
            </div>
          </div>

          {/* Commander Identity Header directly below Model */}
          <div className="relative z-20 text-center mt-6 flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span
                className="px-2 py-0.5 text-[10px] font-hud font-black uppercase tracking-wider border shadow"
                style={{
                  color: playerCommander.accentHex,
                  borderColor: `${playerCommander.colorHex}88`,
                  backgroundColor: `${playerCommander.colorHex}22`,
                }}
              >
                {playerCommander.specialty.replace('_', ' ')}
              </span>

              <button
                onClick={onNavigateToCommanders}
                className="text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>CHANGE COMMANDER</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black italic uppercase font-hud text-white tracking-wide mt-1">
              {playerCommander.name}
            </h1>
            <p className="text-xs text-cyan-300 font-mono font-bold">
              {playerCommander.title}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* BOTTOM SECTION: FIND MATCH CTA FLANKED BY TACTICAL OPERATION ACCENT BUTTON */}
      {/* ========================================================================= */}
      <div className="relative z-30 pt-3 border-t border-[#1b263a] flex flex-col items-center">
        {/* Mode Selector Popover / Flyout Drawer */}
        {showModeSelector && (
          <div
            className="w-full max-w-2xl bg-[#080f1a] border-3 border-cyan-400 shadow-[0_0_40px_rgba(0,245,255,0.4)] p-4 mb-2 animate-in fade-in slide-in-from-bottom-2 overflow-hidden relative"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
            }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rotate-45 pointer-events-none" />

            <div className="flex items-center justify-between border-b-2 border-[#182638] pb-2 mb-3">
              <div
                className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#ffe600] text-black font-hud font-black text-xs uppercase tracking-wider shadow-[0_0_15px_#ffe600] border border-black"
                style={{ transform: 'skewX(-10deg)' }}
              >
                <div style={{ transform: 'skewX(10deg)' }} className="flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-black stroke-[3]" />
                  <span>SELECT TACTICAL OPERATION</span>
                </div>
              </div>
              <button
                onClick={() => setShowModeSelector(false)}
                className="text-slate-400 hover:text-white text-xs font-tech font-bold cursor-pointer transition-colors px-2 py-0.5 hover:bg-white/10"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SINGLE_PLAYER_MODES.map((mode) => {
                const isSelected = selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setSelectedMode(mode.id);
                      setShowModeSelector(false);
                    }}
                    className={`p-2.5 text-left border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                      isSelected
                        ? 'bg-[#102035] border-amber-400 shadow-[0_0_20px_rgba(245,197,24,0.5)]'
                        : 'bg-[#060b14] border-[#182638] hover:border-cyan-400/60 hover:bg-[#0c1626]'
                    }`}
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                    }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`p-1.5 border-2 ${isSelected ? 'bg-amber-400/20 border-amber-400 text-amber-300' : 'bg-black/60 border-white/15 text-slate-300'}`}>
                        {mode.icon}
                      </span>
                      {isSelected && (
                        <span className="px-1.5 py-0.2 bg-amber-400 text-black text-[9px] font-hud font-black uppercase tracking-wider">
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-hud font-black text-white truncate tracking-wide">
                      {mode.name}
                    </div>
                    <div className="text-[9px] font-tech text-cyan-300 truncate font-bold mt-0.5">
                      {mode.badge}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Action Row: Accent Mode Selector Button + FIND MATCH (SINGLE PLAYER) */}
        <div className="w-full max-w-2xl flex items-center gap-2">
          {/* Accent Mode Selector Button on the Left */}
          <button
            onClick={() => setShowModeSelector((prev) => !prev)}
            className="px-4 py-3.5 sm:py-4 bg-[#121c2d] hover:bg-[#1a283e] border border-cyan-400/70 text-cyan-300 font-hud font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2 flex-shrink-0"
            style={{ transform: 'skewX(-8deg)' }}
          >
            <span style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">MODE:</span>
              <strong className="text-amber-400">{currentModeInfo.shortName}</strong>
              <ChevronDown className="w-3.5 h-3.5 text-cyan-400 ml-0.5" />
            </span>
          </button>

          {/* Primary Find Match Button / Dynamic Matchmaking Radar HUD */}
          {!isSearchingMatch ? (
            <button
              id="main-find-match-btn"
              onClick={handleStartSearch}
              className="flex-1 py-4 sm:py-4.5 bg-gradient-to-r from-[#ffe600] via-[#f59e0b] to-[#d97706] hover:brightness-110 text-black font-black italic uppercase font-hud text-xl sm:text-2xl tracking-wider shadow-[0_0_40px_rgba(255,230,0,0.6)] transition-all cursor-pointer flex items-center justify-center gap-3 group border-2 border-black active:scale-98"
              style={{ transform: 'skewX(-8deg)' }}
            >
              <div style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-3">
                <Play className="w-6 h-6 fill-black group-hover:scale-110 transition-transform stroke-[2.5]" />
                <span>FIND MATCH (SINGLE PLAYER)</span>
              </div>
            </button>
          ) : (
            <div
              className="flex-1 py-2.5 sm:py-3 px-4 sm:px-5 bg-gradient-to-r from-[#091524] via-[#0d1d33] to-[#081320] border-2 border-[#00f5ff] shadow-[0_0_40px_rgba(0,245,255,0.6)] flex items-center justify-between relative overflow-hidden"
              style={{ transform: 'skewX(-8deg)' }}
            >
              {/* Animated Halftone Overlay */}
              <div className="absolute inset-0 bg-halftone opacity-20 pointer-events-none" />
              
              <div style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-3.5 relative z-10">
                {/* Radar Pulse Spinner */}
                <div className="relative flex items-center justify-center w-8 h-8">
                  <div className="absolute inset-0 rounded-full border-2 border-[#00f5ff] border-t-transparent animate-spin" />
                  <div className="absolute inset-1 rounded-full border border-dashed border-cyan-300/40 animate-ping" style={{ animationDuration: '2s' }} />
                  <Radio className="w-3.5 h-3.5 text-[#ffe600] animate-pulse stroke-[2.5]" />
                </div>

                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-black italic text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-[#00f5ff] font-hud uppercase tracking-wide">
                      SCANNING ARCHIPELAGO SECTOR 7-A...
                    </span>
                    <span className="px-1.5 py-0.2 bg-[#ffe600] text-black text-[9px] font-hud font-black uppercase tracking-wider animate-pulse hidden sm:inline">
                      EST: 00:03
                    </span>
                  </div>
                  <span className="text-[10px] font-tech text-cyan-300 font-bold flex items-center gap-2">
                    <span>ELAPSED: <strong className="text-[#ffe600]">00:0{searchSeconds}</strong></span>
                    <span>◈</span>
                    <span className="text-amber-400">OPERATION: {currentModeInfo.name}</span>
                    <span>◈</span>
                    <span className="text-slate-300 hidden sm:inline">COMMANDER: {playerCommander.name}</span>
                  </span>
                </div>
              </div>

              <button
                onClick={handleCancelSearch}
                style={{ transform: 'skewX(8deg)' }}
                className="relative z-10 px-4 py-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-hud font-black uppercase tracking-wider cursor-pointer border border-rose-300 shadow-[0_0_20px_rgba(225,29,72,0.7)] transition-all active:scale-95 flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>CANCEL QUEUE</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
