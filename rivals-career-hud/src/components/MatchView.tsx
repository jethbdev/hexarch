import React, { useState, useEffect, useMemo } from 'react';
import { PlayerProfile, PlayerLoadout } from '../types';
import { getCommanderById } from '../data/commandersData';
import { getVehicleById } from '../data/loadoutData';
import { getRankTierByRr } from '../data/rankTiers';
import { AICommanderOpponent } from './VSLoadingScreen';
import { HeroCharacterGraphic } from './HeroCharacterGraphic';
import { RankInsignia } from './RankInsignia';
import {
  Shield,
  Zap,
  Waves,
  Crosshair,
  RotateCw,
  RotateCcw,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Plus,
  Minus,
  Sparkles,
  Trophy,
  X,
  Skull,
  Radio,
  Target,
  Flame,
} from 'lucide-react';

interface MatchViewProps {
  profile: PlayerProfile;
  loadout: PlayerLoadout;
  opponent: AICommanderOpponent;
  onExitMatch: () => void;
  onMatchFinished?: (won: boolean, score: number) => void;
}

export type TerrainType = 'OPEN' | 'ISLAND' | 'STORM' | 'CURRENT' | 'HIGH_TERRAIN';

export interface HexTile {
  q: number;
  r: number;
  x: number;
  y: number;
  terrain: TerrainType;
  height: number;
  label: string;
}

export interface TacticalUnit {
  id: string;
  name: string;
  type: 'LAND' | 'SEA' | 'AMPHIBIOUS';
  q: number;
  r: number;
  hp: number;
  maxHp: number;
  apCost: number;
  status: 'READY' | 'DEPLOYED' | 'FIRING' | 'REPAIRING';
  damage: number;
  range: number;
  movement: number;
  abilityName: string;
  abilityApCost: number;
  colorHex: string;
  accentHex: string;
}

export interface EnemyUnit {
  id: string;
  name: string;
  type: 'LAND' | 'SEA' | 'AMPHIBIOUS';
  q: number;
  r: number;
  hp: number;
  maxHp: number;
  code: string;
  intelDesc: string;
  destroyed?: boolean;
  colorHex: string;
}

export const MatchView: React.FC<MatchViewProps> = ({
  profile,
  loadout,
  opponent,
  onExitMatch,
  onMatchFinished,
}) => {
  const [round, setRound] = useState(1);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [playerAp, setPlayerAp] = useState(3);
  const maxAp = 3;
  const [playerScore, setPlayerScore] = useState(4);
  const victoryScore = 12;
  const [hostileScore, setHostileScore] = useState(2);

  const [selectedHex, setSelectedHex] = useState<{ q: number; r: number } | null>({ q: 2, r: 4 });
  const [hoveredHex, setHoveredHex] = useState<HexTile | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('unit-sea');
  const [selectedEnemyId, setSelectedEnemyId] = useState<string>('enemy-1');

  const [cameraAngle, setCameraAngle] = useState({ rot: 48, tilt: 32, zoom: 100 });
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isFiringAnimation, setIsFiringAnimation] = useState(false);
  const [floatingDamage, setFloatingDamage] = useState<{ text: string; x: number; y: number; isCrit?: boolean; tag?: string } | null>(null);
  const [matchOutcome, setMatchOutcome] = useState<'NONE' | 'VICTORY' | 'DEFEAT'>('NONE');

  const playerCommander = getCommanderById(profile.activeCommanderId);
  const playerLandVeh = getVehicleById(loadout.equippedLandVehicleId);
  const playerSeaVeh = getVehicleById(loadout.equippedSeaVehicleId);
  const playerAmphVeh = getVehicleById(loadout.equippedAmphibiousVehicleId);
  const rankTier = getRankTierByRr(profile.rankRating);

  const [alliedUnits, setAlliedUnits] = useState<TacticalUnit[]>([
    {
      id: 'unit-sea',
      name: playerSeaVeh.name,
      type: 'SEA',
      q: 2,
      r: 4,
      hp: playerSeaVeh.stats.hullHp,
      maxHp: playerSeaVeh.stats.hullHp,
      apCost: playerSeaVeh.stats.apCost,
      status: 'READY',
      damage: playerSeaVeh.stats.dps,
      range: 4,
      movement: 4,
      abilityName: playerSeaVeh.specialAbility.name,
      abilityApCost: playerSeaVeh.specialAbility.apCost || 2,
      colorHex: '#00f5ff',
      accentHex: '#38bdf8',
    },
    {
      id: 'unit-amph',
      name: playerAmphVeh.name,
      type: 'AMPHIBIOUS',
      q: 4,
      r: 3,
      hp: playerAmphVeh.stats.hullHp,
      maxHp: playerAmphVeh.stats.hullHp,
      apCost: playerAmphVeh.stats.apCost,
      status: 'READY',
      damage: playerAmphVeh.stats.dps,
      range: 3,
      movement: 3,
      abilityName: playerAmphVeh.specialAbility.name,
      abilityApCost: playerAmphVeh.specialAbility.apCost || 1,
      colorHex: '#10b981',
      accentHex: '#34d399',
    },
    {
      id: 'unit-land',
      name: playerLandVeh.name,
      type: 'LAND',
      q: 5,
      r: 1,
      hp: playerLandVeh.stats.hullHp,
      maxHp: playerLandVeh.stats.hullHp,
      apCost: playerLandVeh.stats.apCost,
      status: 'READY',
      damage: playerLandVeh.stats.dps,
      range: 5,
      movement: 2,
      abilityName: playerLandVeh.specialAbility.name,
      abilityApCost: playerLandVeh.specialAbility.apCost || 2,
      colorHex: '#f59e0b',
      accentHex: '#fbbf24',
    },
  ]);

  const [hostileUnits, setHostileUnits] = useState<EnemyUnit[]>([
    {
      id: 'enemy-1',
      name: opponent.seaVehicle,
      type: 'SEA',
      q: 8,
      r: 2,
      hp: 4200,
      maxHp: 5000,
      code: 'A',
      intelDesc: 'Last seen G4 ◈ Heavy armor',
      destroyed: false,
      colorHex: '#ff0055',
    },
    {
      id: 'enemy-2',
      name: opponent.landVehicle,
      type: 'LAND',
      q: 9,
      r: 5,
      hp: 3800,
      maxHp: 4400,
      code: 'B',
      intelDesc: 'Moving south ◈ Siege platform',
      destroyed: false,
      colorHex: '#f43f5e',
    },
    {
      id: 'enemy-3',
      name: opponent.amphibiousVehicle,
      type: 'AMPHIBIOUS',
      q: 10,
      r: 3,
      hp: 3400,
      maxHp: 3600,
      code: 'C',
      intelDesc: 'Sector radar lock ◈ Fast assault',
      destroyed: false,
      colorHex: '#fb7185',
    },
  ]);

  const [combatLogs, setCombatLogs] = useState<
    { id: string; turn: string; text: string; colorClass?: string }[]
  >([
    { id: 'log-5', turn: 'T04', text: `${playerSeaVeh.name} activated passive doctrine ${playerCommander.synergyBuffs.seaBonus}`, colorClass: 'text-cyan-400' },
    { id: 'log-4', turn: 'T03', text: `Hostile ${opponent.seaVehicle} targeted sector E5 (Deflected)`, colorClass: 'text-rose-400' },
    { id: 'log-3', turn: 'T03', text: `${playerAmphVeh.name} dealt 840 CRIT DMG`, colorClass: 'text-amber-400' },
    { id: 'log-2', turn: 'T02', text: 'Storm clears sector H3', colorClass: 'text-slate-400' },
    { id: 'log-1', turn: 'T01', text: 'Mission initialized // Fleet grid synchronized', colorClass: 'text-slate-400' },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          handleEndTurn();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [round]);

  const hexGrid = useMemo(() => {
    const grid: HexTile[] = [];
    const cols = 12;
    const rows = 7;
    for (let r = 0; r < rows; r++) {
      for (let q = 0; q < cols; q++) {
        let terrain: TerrainType = 'OPEN';
        let height = 0;
        if (
          (q === 5 && r === 1) || (q === 6 && r === 1) || (q === 7 && r === 1) ||
          (q === 5 && r === 3) || (q === 6 && r === 3) || (q === 6 && r === 4) || (q === 7 && r === 4)
        ) {
          terrain = 'ISLAND'; height = 1;
        } else if ((q === 6 && r === 2) || (q === 7 && r === 2)) {
          terrain = 'HIGH_TERRAIN'; height = 2;
        } else if ((q === 3 && r === 2) || (q === 4 && r === 2) || (q === 3 && r === 3)) {
          terrain = 'STORM';
        } else if ((q === 4 && r === 4) || (q === 5 && r === 4)) {
          terrain = 'CURRENT';
        }
        grid.push({ q, r, x: q * 52 + (r % 2 === 1 ? 26 : 0), y: r * 44, terrain, height, label: `${String.fromCharCode(65 + r)}${q + 1}` });
      }
    }
    return grid;
  }, []);

  const selectedUnit = alliedUnits.find((u) => u.id === selectedUnitId) || alliedUnits[0];
  const selectedEnemy = hostileUnits.find((e) => e.id === selectedEnemyId) || hostileUnits[0];

  const handleFirePrimarySalvo = () => {
    if (playerAp < 1) return;
    setPlayerAp((prev) => prev - 1);
    setIsFiringAnimation(true);
    const dmg = Math.floor(selectedUnit.damage * 1.25) + Math.floor(Math.random() * 90);
    setHostileUnits((prev) => prev.map((e) => e.id === selectedEnemy.id ? { ...e, hp: Math.max(0, e.hp - dmg), destroyed: Math.max(0, e.hp - dmg) === 0 } : e));
    setFloatingDamage({ text: `-${dmg}`, x: 55, y: 35, isCrit: true, tag: 'DIRECT HIT' });
    setTimeout(() => setFloatingDamage(null), 1200);
    setCombatLogs((prev) => [{ id: `log-${Date.now()}`, turn: `T0${round}`, text: `${selectedUnit.name} struck ${selectedEnemy.name} for ${dmg} DMG`, colorClass: 'text-cyan-400' }, ...prev]);
    setPlayerScore((prev) => { const next = prev + 2; if (next >= victoryScore) { setMatchOutcome('VICTORY'); if (onMatchFinished) onMatchFinished(true, next); } return next; });
    setTimeout(() => setIsFiringAnimation(false), 500);
  };

  const handleFireVehicleAbility = () => {
    const cost = selectedUnit.abilityApCost;
    if (playerAp < cost) return;
    setPlayerAp((prev) => prev - cost);
    setIsFiringAnimation(true);
    const dmg = Math.floor(selectedUnit.damage * 1.95) + Math.floor(Math.random() * 120);
    setHostileUnits((prev) => prev.map((e) => e.id === selectedEnemy.id ? { ...e, hp: Math.max(0, e.hp - dmg), destroyed: Math.max(0, e.hp - dmg) === 0 } : e));
    setFloatingDamage({ text: `-${dmg}`, x: 58, y: 32, isCrit: true, tag: 'MEGA CRIT' });
    setTimeout(() => setFloatingDamage(null), 1400);
    setCombatLogs((prev) => [{ id: `log-${Date.now()}`, turn: `T0${round}`, text: `${selectedUnit.abilityName} hit ${selectedEnemy.name} for ${dmg} CRIT DMG`, colorClass: 'text-amber-400' }, ...prev]);
    setPlayerScore((prev) => { const next = prev + 3; if (next >= victoryScore) { setMatchOutcome('VICTORY'); if (onMatchFinished) onMatchFinished(true, next); } return next; });
    setTimeout(() => setIsFiringAnimation(false), 600);
  };

  const handleRepairUnit = () => {
    if (playerAp < 1) return;
    setPlayerAp((prev) => prev - 1);
    const heal = 950;
    setAlliedUnits((prev) => prev.map((u) => u.id === selectedUnit.id ? { ...u, hp: Math.min(u.maxHp, u.hp + heal) } : u));
    setFloatingDamage({ text: `+${heal}`, x: 30, y: 40, isCrit: false, tag: 'REPAIRED' });
    setTimeout(() => setFloatingDamage(null), 1200);
    setCombatLogs((prev) => [{ id: `log-${Date.now()}`, turn: `T0${round}`, text: `Nanite Repair: +${heal} HP restored to ${selectedUnit.name}`, colorClass: 'text-emerald-400' }, ...prev]);
  };

  const handleEndTurn = () => {
    setRound((prev) => prev + 1);
    setPlayerAp(maxAp);
    setTimerSeconds(30);
    const enemyDmg = 340 + Math.floor(Math.random() * 140);
    const livingAllied = alliedUnits.filter((u) => u.hp > 0);
    if (livingAllied.length > 0) {
      const targetUnit = livingAllied[Math.floor(Math.random() * livingAllied.length)];
      setAlliedUnits((prev) => prev.map((u) => (u.id === targetUnit.id ? { ...u, hp: Math.max(80, u.hp - enemyDmg) } : u)));
      setCombatLogs((prev) => [{ id: `log-${Date.now()}`, turn: `T0${round + 1}`, text: `Hostile ${opponent.name} retaliated: -${enemyDmg} DMG to ${targetUnit.name}`, colorClass: 'text-rose-400' }, ...prev]);
    }
  };

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-hidden bg-[#070b12] text-white select-none font-hud p-2 sm:p-2.5">
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[linear-gradient(to_right,#223249_1px,transparent_1px),linear-gradient(to_bottom,#223249_1px,transparent_1px)] bg-[size:32px_32px]" />

      {matchOutcome !== 'NONE' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
          <div
            className="relative w-full max-w-lg bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
            style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
          >
            <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base ${
                    matchOutcome === 'VICTORY' ? 'bg-[#f5c518] text-black' : 'bg-rose-600 text-white'
                  }`}
                >
                  {matchOutcome === 'VICTORY' ? <Trophy className="w-4 h-4" /> : <Skull className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                    {matchOutcome === 'VICTORY' ? 'TACTICAL VICTORY CONFIRMED' : 'MISSION COMPROMISED'}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Arena 07 // Combat Score: {playerScore} - {hostileScore}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0d131f] space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">RANK RATING</span>
                  <span className="text-xl font-black font-hud text-cyan-300 my-1 block">
                    {matchOutcome === 'VICTORY' ? '+35 RR' : '-20 RR'}
                  </span>
                  <div className="flex items-center justify-center gap-1 pt-1 border-t border-white/5">
                    <RankInsignia tierNumber={rankTier.tierNumber} size="sm" className="w-3.5 h-3.5" />
                    <span className="text-[10px] text-slate-300 font-mono">{rankTier.name}</span>
                  </div>
                </div>

                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">CREDITS</span>
                  <span className="text-xl font-black font-hud text-amber-300 my-1 block">
                    {matchOutcome === 'VICTORY' ? '+450 CR' : '+150 CR'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono pt-1 border-t border-white/5 block">Fleet Armory</span>
                </div>

                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">COMMANDER XP</span>
                  <span className="text-xl font-black font-hud text-purple-300 my-1 block">
                    {matchOutcome === 'VICTORY' ? '+600 XP' : '+250 XP'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono pt-1 border-t border-white/5 block">Tier Progress</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-between text-xs">
              <span className="text-slate-400 font-mono">DEBRIEF RECORD // COMBAT THEATER 07-A</span>
              <button
                onClick={onExitMatch}
                className="px-6 py-2 bg-[#f5c518] hover:bg-[#eab308] text-black font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                RETURN TO HQ
              </button>
            </div>
          </div>
        </div>
      )}

      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
          <div
            className="relative w-full max-w-lg bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
            style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
          >
            <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-rose-600 text-white clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
                  <Skull className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                    CONCEDE ENGAGEMENT
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">Emergency Retreat & Standing Order Abort</p>
                </div>
              </div>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-[#0d131f] space-y-4">
              <p className="text-sm font-mono text-slate-300 leading-relaxed">
                Retreating will immediately surrender this engagement. Severe rating deductions and penalty flags will apply.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">RANK RATING IMPACT</span>
                  <span className="text-lg font-black font-hud text-rose-400">-35 RR</span>
                </div>
                <div className="bg-[#090e17] p-3 border border-[#1b283b]">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">HONOR CLEARANCE</span>
                  <span className="text-lg font-black font-hud text-amber-400">UNSATISFACTORY</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-end gap-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="px-4 py-2 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                RESUME COMBAT
              </button>
              <button
                onClick={onExitMatch}
                className="flex items-center gap-1.5 px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer shadow-sm"
              >
                <Skull className="w-3.5 h-3.5" />
                <span>CONFIRM RETREAT</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-12 gap-2 mb-2 z-20">
        <div className="col-span-12 lg:col-span-3 bg-[#0b1019] border border-cyan-500/40 p-2.5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full border border-cyan-400 bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-black uppercase font-hud text-white tracking-wider">PACIFIC FLEET</div>
              <div className="text-[10px] font-mono text-slate-400">CDR. {playerCommander.name}</div>
            </div>
          </div>
          <div className="text-[10px] font-mono text-amber-300 font-bold">★ {profile.rankRating} RR</div>
        </div>

        <div className="col-span-12 lg:col-span-6 bg-[#0b1019] border border-[#223249] p-2 flex items-center justify-between px-4 sm:px-6 shadow-md">
          <div className="text-left">
            <div className="text-[10px] font-mono text-slate-400">7TH FLEET</div>
            <div className="text-[10px] font-mono text-cyan-300 font-bold">Pacific Theater</div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-[9px] font-mono text-slate-500">AP</span>
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((idx) => <div key={idx} className={`w-2.5 h-1.5 ${idx < playerAp ? 'bg-cyan-400' : 'bg-[#1b2536]'}`} />)}
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-sm font-black font-hud text-white tracking-widest">RND 0{round}</div>
            <div className="text-[9px] font-mono text-slate-400 tracking-wider">✦ BATTLE ✦</div>
            <div className="text-sm font-mono font-bold text-[#f5c518]">00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}</div>
          </div>

          <div className="text-right">
            <div className="text-[10px] font-mono text-slate-400">HOSTILE</div>
            <div className="text-[10px] font-mono text-rose-300 font-bold truncate max-w-[100px]">{opponent.name}</div>
            <div className="flex items-center justify-end gap-1 mt-0.5">
              <div className="flex items-center gap-1">{[0, 1].map((idx) => <div key={idx} className="w-2.5 h-1.5 bg-rose-500" />)}</div>
              <span className="text-[9px] font-mono text-slate-500">2/2</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 bg-[#0b1019] border border-rose-500/40 p-2.5 flex items-center justify-between shadow-md">
          <div>
            <div className="text-xs font-black uppercase font-hud text-rose-400 tracking-wider">IRON FLEET</div>
            <div className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]">{opponent.specialty}</div>
            <div className="text-[9px] font-mono text-amber-300 font-bold">★ PWR {opponent.powerLevel}</div>
          </div>
          <button
            onClick={() => setShowExitConfirm(true)}
            className="w-8 h-8 flex items-center justify-center border border-rose-500/60 bg-[#1e0a12] hover:bg-rose-900/60 text-rose-300 hover:text-white transition-colors cursor-pointer"
            title="Concede Match"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 flex-1 min-h-0 overflow-hidden">
        <div className="col-span-12 lg:col-span-3 xl:col-span-2 flex flex-col justify-between gap-2 overflow-hidden">
          <div className="bg-[#0b1019] border border-[#223249] p-2 flex flex-col gap-1.5 overflow-hidden">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#1b283b]">
              <span className="w-1.5 h-1.5 bg-[#f5c518]" />
              <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">FLEET UNITS</span>
            </div>
            <div className="space-y-1.5 overflow-y-auto max-h-[220px] pr-0.5">
              {alliedUnits.map((unit) => {
                const isSelected = unit.id === selectedUnit.id;
                const hpPercent = Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100));
                return (
                  <button
                    key={unit.id}
                    onClick={() => { setSelectedUnitId(unit.id); setSelectedHex({ q: unit.q, r: unit.r }); }}
                    className={`w-full text-left p-2 border transition-colors cursor-pointer ${isSelected ? 'bg-[#152336] border-cyan-400 shadow-md' : 'bg-[#090e17] hover:bg-[#121b2a] border-[#1b283b]'}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 flex items-center justify-center font-bold text-xs text-white border border-white/20 flex-shrink-0" style={{ backgroundColor: unit.colorHex }}>
                        {unit.type === 'LAND' ? <Shield className="w-3.5 h-3.5" /> : unit.type === 'SEA' ? <Waves className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between leading-tight">
                          <span className="font-hud font-black text-xs text-white uppercase truncate">{unit.name}</span>
                          <span className="font-mono text-[9px] text-slate-300">{unit.hp}/{unit.maxHp} HP</span>
                        </div>
                        <div className="w-full h-1 bg-[#050b14] border border-[#1b283b] my-1 overflow-hidden">
                          <div className={`h-full ${hpPercent > 50 ? 'bg-cyan-400' : hpPercent > 25 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${hpPercent}%` }} />
                        </div>
                        <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
                          <span>MOV {unit.movement}</span>
                          <span>RNG {unit.range}</span>
                          <span className="text-amber-300">DMG {unit.damage}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0b1019] border border-[#223249] p-2 flex flex-col gap-1.5 flex-1 min-h-[140px]">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#1b283b]">
              <span className="w-1.5 h-1.5 bg-[#f5c518]" />
              <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">TACTICAL MAP</span>
            </div>
            <div className="flex-1 bg-[#090e17] border border-[#1b283b] p-2 relative flex items-center justify-center overflow-hidden">
              <div className="w-full h-full grid grid-cols-12 grid-rows-7 gap-1 opacity-60">
                {hexGrid.map((tile) => {
                  const isPlayer = alliedUnits.some((u) => u.q === tile.q && u.r === tile.r);
                  const isEnemy = hostileUnits.some((e) => e.q === tile.q && e.r === tile.r && !e.destroyed);
                  return <div key={`${tile.q}-${tile.r}`} className={`w-1.5 h-1.5 rounded-full mx-auto my-auto ${isPlayer ? 'bg-cyan-400' : isEnemy ? 'bg-rose-500' : tile.terrain === 'ISLAND' ? 'bg-emerald-700/60' : 'bg-slate-800'}`} />;
                })}
              </div>
            </div>
          </div>

          <button
            onClick={handleEndTurn}
            className="w-full py-3 bg-[#f5c518] hover:bg-[#eab308] text-black font-hud font-black text-center cursor-pointer transition-colors shadow-md flex flex-col items-center justify-center"
          >
            <span className="text-sm uppercase tracking-wider leading-none">END TURN</span>
            <span className="text-[9px] font-mono uppercase tracking-widest mt-0.5 opacity-80">CONFIRM ACTION</span>
          </button>
        </div>

        <div className="col-span-12 lg:col-span-6 xl:col-span-8 bg-[#0b1019] border border-[#223249] relative flex flex-col justify-between overflow-hidden shadow-inner">
          {floatingDamage && (
            <div className="absolute z-40 font-hud font-black text-2xl animate-bounce pointer-events-none text-[#f5c518] drop-shadow" style={{ top: `${floatingDamage.y}%`, left: `${floatingDamage.x}%` }}>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono px-1.5 py-0.2 bg-black text-amber-300 border border-amber-400 mb-0.5">{floatingDamage.tag}</span>
                <span>{floatingDamage.text}</span>
              </div>
            </div>
          )}

          <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[300px]">
            <div
              className="relative transition-transform duration-500 select-none"
              style={{
                transform: `perspective(900px) rotateX(${cameraAngle.tilt}deg) rotateZ(${cameraAngle.rot - 45}deg) scale(${cameraAngle.zoom / 100})`,
                width: '660px',
                height: '340px',
              }}
            >
              {hexGrid.map((tile) => {
                const isSelected = selectedHex?.q === tile.q && selectedHex?.r === tile.r;
                const isHovered = hoveredHex?.q === tile.q && hoveredHex?.r === tile.r;
                const alliedUnitOnHex = alliedUnits.find((u) => u.q === tile.q && u.r === tile.r);
                const enemyUnitOnHex = hostileUnits.find((e) => e.q === tile.q && e.r === tile.r && !e.destroyed);
                let bgClass = 'bg-[#091b30] border border-[#1a3e68]';
                if (tile.terrain === 'ISLAND') bgClass = 'bg-[#1b4332] border border-[#2d6a4f]';
                if (tile.terrain === 'HIGH_TERRAIN') bgClass = 'bg-[#4a3525] border border-[#7f5539]';
                if (tile.terrain === 'STORM') bgClass = 'bg-[#311042] border border-[#5a189a]';
                if (tile.terrain === 'CURRENT') bgClass = 'bg-[#0077b6] border border-[#0096c7]';
                return (
                  <div
                    key={`${tile.q}-${tile.r}`}
                    onClick={() => { setSelectedHex({ q: tile.q, r: tile.r }); if (alliedUnitOnHex) setSelectedUnitId(alliedUnitOnHex.id); if (enemyUnitOnHex) setSelectedEnemyId(enemyUnitOnHex.id); }}
                    onMouseEnter={() => setHoveredHex(tile)}
                    className={`absolute w-12 h-14 transition-all cursor-pointer flex flex-col items-center justify-center text-[9px] font-mono ${bgClass} ${isSelected ? 'ring-2 ring-[#f5c518] z-20 brightness-150 scale-105' : ''} ${isHovered ? 'brightness-125' : ''}`}
                    style={{ left: `${tile.x}px`, top: `${tile.y}px`, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                  >
                    {alliedUnitOnHex && (
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-hud font-black text-xs text-white border border-white shadow" style={{ backgroundColor: alliedUnitOnHex.colorHex }}>
                        {alliedUnitOnHex.type === 'LAND' ? <Shield className="w-3.5 h-3.5 text-white" /> : alliedUnitOnHex.type === 'SEA' ? <Waves className="w-3.5 h-3.5 text-white" /> : <Zap className="w-3.5 h-3.5 text-white" />}
                      </div>
                    )}
                    {enemyUnitOnHex && (
                      <div className="w-8 h-8 rounded-full bg-[#ff0055] flex items-center justify-center font-hud font-black text-xs text-white border border-rose-300 shadow">
                        <Crosshair className="w-4 h-4 text-white" />
                      </div>
                    )}
                    {!alliedUnitOnHex && !enemyUnitOnHex && <span className="text-[8px] text-slate-400 font-mono opacity-50">{tile.label}</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute bottom-10 right-3 z-30 flex items-center gap-1 bg-[#090e17]/95 border border-[#223249] p-1 text-xs font-mono shadow-md">
            <span className="px-2 py-0.5 text-cyan-300 text-[10px] border-r border-[#1b283b]">{cameraAngle.rot}° / {cameraAngle.tilt}°</span>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, rot: (prev.rot - 30) % 360 }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><RotateCcw className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, rot: (prev.rot + 30) % 360 }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><RotateCw className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, tilt: Math.min(60, prev.tilt + 10) }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><ChevronUp className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, tilt: Math.max(10, prev.tilt - 10) }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><ChevronDown className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, zoom: Math.min(150, prev.zoom + 10) }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><Plus className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle((prev) => ({ ...prev, zoom: Math.max(70, prev.zoom - 10) }))} className="p-1 hover:bg-[#1b2536] text-slate-300 cursor-pointer"><Minus className="w-3 h-3" /></button>
            <button onClick={() => setCameraAngle({ rot: 48, tilt: 32, zoom: 100 })} className="px-2 py-0.5 bg-[#1b2536] hover:bg-[#26344b] text-amber-300 text-[10px] cursor-pointer">ISO RESET</button>
          </div>

          <div className="bg-[#090e17] border-t border-[#223249] px-4 py-1.5 flex items-center justify-center gap-4 text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#091b30] border border-[#1a3e68]" /><span>OPEN SEA</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#1b4332] border border-[#2d6a4f]" /><span>ISLAND</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#311042] border border-[#5a189a]" /><span>STORM</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#0077b6] border border-[#0096c7]" /><span>CURRENT</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-[#4a3525] border border-[#7f5539]" /><span>HIGH TERRAIN</span></span>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 xl:col-span-2 flex flex-col justify-between gap-2 overflow-hidden">
          <div className="bg-[#0b1019] border border-[#223249] p-2 flex flex-col gap-1.5 overflow-hidden">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#1b283b]">
              <span className="w-1.5 h-1.5 bg-[#f5c518]" />
              <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">ENEMY INTEL</span>
            </div>
            <div className="space-y-1.5 overflow-y-auto max-h-[170px] pr-0.5">
              {hostileUnits.map((enemy) => {
                const isSelected = enemy.id === selectedEnemy.id;
                const hpPercent = Math.max(0, Math.min(100, (enemy.hp / enemy.maxHp) * 100));
                return (
                  <button
                    key={enemy.id}
                    onClick={() => { setSelectedEnemyId(enemy.id); setSelectedHex({ q: enemy.q, r: enemy.r }); }}
                    className={`w-full text-left p-2 border transition-colors cursor-pointer ${isSelected ? 'bg-[#200a12] border-rose-500 shadow-md' : 'bg-[#090e17] hover:bg-[#180a10] border-[#1b283b]'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-hud font-black text-xs text-rose-300 uppercase truncate">[{enemy.code}] {enemy.name}</span>
                      <span className="font-mono text-[9px] text-slate-300">{enemy.destroyed ? 'DESTROYED' : `${enemy.hp} HP`}</span>
                    </div>
                    <div className="w-full h-1 bg-[#050b14] border border-[#1b283b] my-1 overflow-hidden">
                      <div className="h-full bg-rose-500" style={{ width: `${hpPercent}%` }} />
                    </div>
                    <div className="text-[8px] font-mono text-slate-400 truncate">{enemy.intelDesc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0b1019] border border-[#223249] p-2 flex flex-col gap-1 text-[10px] font-mono">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#1b283b]">
              <span className="w-1.5 h-1.5 bg-[#f5c518]" />
              <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">MAP DATA</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 pt-0.5"><span>TYPE</span><span className="text-white">Oceanic Sea</span></div>
            <div className="flex items-center justify-between text-slate-400"><span>SIZE</span><span className="text-white">12 × 7 Hex</span></div>
            <div className="flex items-center justify-between text-slate-400"><span>ROUND</span><span className="text-white">{round}</span></div>
            <div className="flex items-center justify-between text-slate-400 border-t border-[#1b283b] pt-1"><span>VICTORY TARGET</span><span className="text-[#f5c518] font-bold">12 pts</span></div>
          </div>

          <div className="bg-[#0b1019] border border-[#223249] p-2 flex flex-col gap-1.5 flex-1 min-h-[140px] overflow-hidden">
            <div className="flex items-center gap-1.5 pb-1 border-b border-[#1b283b]">
              <span className="w-1.5 h-1.5 bg-[#f5c518]" />
              <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider">COMBAT LOG</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 text-[9px] font-mono pr-0.5">
              {combatLogs.map((log) => (
                <div key={log.id} className="leading-tight text-slate-400">
                  <span className="text-cyan-300 font-bold mr-1">[{log.turn}]</span>
                  <span className={log.colorClass || 'text-slate-300'}>{log.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0b1019] border border-[#223249] p-2.5 mt-2 flex items-center justify-between gap-3 shadow-md z-20">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400">◆</span>
          <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">COMBAT ACTIONS:</span>
          <span className="text-xs font-black font-hud text-[#f5c518] uppercase">{selectedUnit.name}</span>
          <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">// {selectedUnit.type} UNIT</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleFirePrimarySalvo} disabled={playerAp < 1 || isFiringAnimation} className="px-4 py-2 bg-[#121f30] hover:bg-[#182a42] border border-cyan-500/50 text-white font-hud font-black text-xs uppercase cursor-pointer flex items-center gap-2 disabled:opacity-40 transition-colors shadow">
            <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
            <span>PRIMARY SALVO [1 AP]</span>
          </button>
          <button onClick={handleFireVehicleAbility} disabled={playerAp < selectedUnit.abilityApCost || isFiringAnimation} className="px-4 py-2 bg-[#20150a] hover:bg-[#2e1f0f] border border-amber-500/50 text-white font-hud font-black text-xs uppercase cursor-pointer flex items-center gap-2 disabled:opacity-40 transition-colors shadow">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>{selectedUnit.abilityName} [{selectedUnit.abilityApCost} AP]</span>
          </button>
          <button onClick={handleRepairUnit} disabled={playerAp < 1 || selectedUnit.hp >= selectedUnit.maxHp} className="px-4 py-2 bg-[#0f241a] hover:bg-[#163828] border border-emerald-500/50 text-white font-hud font-black text-xs uppercase cursor-pointer flex items-center gap-2 disabled:opacity-40 transition-colors shadow">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>NANITE REPAIR [1 AP]</span>
          </button>
        </div>
      </div>
    </div>
  );
};
