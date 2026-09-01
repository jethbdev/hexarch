import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Swords,
  Shield,
  Crosshair,
  Zap,
  Radio,
  Clock,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Play,
  RotateCcw,
  Volume2,
  Trophy,
  Check,
} from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { soundEngine } from '../../tokens/theme';

export interface GameBattleScreenProps {
  onReturnToLobby?: () => void;
}

export const GameBattleScreen: React.FC<GameBattleScreenProps> = ({ onReturnToLobby }) => {
  const [turnNumber, setTurnNumber] = useState(3);
  const [roundSeconds, setRoundSeconds] = useState(42);
  const [actionPoints, setActionPoints] = useState(4);
  const [maxActionPoints] = useState(6);
  const [selectedHex, setSelectedHex] = useState<number | null>(7);
  const [alliedHp, setAlliedHp] = useState(1850);
  const [enemyHp, setEnemyHp] = useState(1420);
  const [combatLogs, setCombatLogs] = useState<string[]>([
    'NEURAL LINK SYNCHRONIZED — SECTOR-07 CYBER VOID',
    'Round 1: Vale // Tactical Blitz activated (+1 booster move)',
    'Round 2: Viper Striker executed Sensor Ping (Revealed Phase Infiltrator)',
    'Round 2: Archon Railgun fired Orbital Particle Strike (-380 HP on Enemy Escort)',
  ]);
  const [isMatchOver, setIsMatchOver] = useState(false);
  const [isVictory, setIsVictory] = useState(true);

  // Turn timer countdown
  useEffect(() => {
    if (isMatchOver) return;
    const interval = setInterval(() => {
      setRoundSeconds((prev) => {
        if (prev <= 1) {
          handleEndTurn();
          return 45;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [turnNumber, isMatchOver]);

  const handleEndTurn = () => {
    soundEngine.playCta();
    setTurnNumber((prev) => prev + 1);
    setRoundSeconds(45);
    setActionPoints(maxActionPoints);
    setCombatLogs((prev) => [
      `Turn ${turnNumber + 1}: Allied Battleframe squad recharged ${maxActionPoints} AP cells.`,
      ...prev,
    ]);
  };

  const handleFireAction = () => {
    if (actionPoints < 2) return;
    soundEngine.playPurchase();
    setActionPoints((prev) => prev - 2);
    setEnemyHp((prev) => Math.max(0, prev - 320));
    setCombatLogs((prev) => [
      `Action: Twin Particle Rail salvo fired dealing 320 armor damage!`,
      ...prev,
    ]);

    if (enemyHp - 320 <= 0) {
      setIsMatchOver(true);
      setIsVictory(true);
    }
  };

  const handleOverdrive = () => {
    soundEngine.playCta();
    setCombatLogs((prev) => [
      `OVERDRIVE PROTOCOL: Vale // Kinetic Booster Overcharge! (+2 AP granted)`,
      ...prev,
    ]);
    setActionPoints((prev) => Math.min(maxActionPoints, prev + 2));
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col justify-between select-none overflow-hidden bg-[#0A0E17] text-white p-2 sm:p-4">
      {/* Dynamic Hex Background Grid Shader */}
      <div className="absolute inset-0 bg-[#0A0E17] pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(77, 217, 255, 0.25) 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
          }}
        />
        {/* Angled Light Shard */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0284C7]/15 clip-diagonal-tr pointer-events-none" />
      </div>

      {/* TOP MATCH HUD BAR */}
      <div className="relative z-20 w-full flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-[#131B27]/95 border-2 border-[#2B3B52] clip-chamfer-md shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        {/* Left: Allied Battleframe Status */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1A2332] border-2 border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center font-display font-black text-sm text-[#4DD9FF]">
            YOU
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-sm uppercase text-[#4DD9FF]">
                ALLIED SQUAD // KIRIN_07
              </span>
              <span className="px-1.5 py-0.2 bg-[#4DD9FF]/20 text-[#4DD9FF] text-[9px] font-tech font-bold rounded">
                COMMAND: VALE
              </span>
            </div>
            <div className="w-40 sm:w-52 h-2.5 bg-[#1A2332] border border-[#2B3B52] rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-gradient-to-r from-[#0284C7] to-[#4DD9FF] transition-all duration-300"
                style={{ width: `${(alliedHp / 2200) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center: Turn Counter & Timer Clock */}
        <div className="flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-tech font-extrabold text-[#4DD9FF] uppercase tracking-widest">
            RANKED MECHA DUEL // SECTOR-07
          </span>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="font-display font-black text-lg text-white">
              TURN {turnNumber < 10 ? `0${turnNumber}` : turnNumber}
            </span>
            <div className="px-2.5 py-0.5 bg-[#1A2332] border border-[#ef4444] rounded text-xs font-tech font-bold text-[#ef4444] flex items-center gap-1">
              <Clock className="w-3 h-3 animate-spin" />
              <span>{roundSeconds}S</span>
            </div>
          </div>
        </div>

        {/* Right: Hostile Mecha Status */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center justify-end gap-2">
              <span className="px-1.5 py-0.2 bg-[#ef4444]/20 text-[#ef4444] text-[9px] font-tech font-bold rounded">
                COMMAND: KORVIN
              </span>
              <span className="font-display font-black text-sm uppercase text-[#ef4444]">
                HOSTILE CORPS
              </span>
            </div>
            <div className="w-40 sm:w-52 h-2.5 bg-[#1A2332] border border-[#2B3B52] rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-gradient-to-r from-[#ef4444] to-[#f97316] transition-all duration-300 ml-auto"
                style={{ width: `${(enemyHp / 2000) * 100}%` }}
              />
            </div>
          </div>
          <div className="w-10 h-10 bg-[#1A2332] border-2 border-[#ef4444] clip-chamfer-sm flex items-center justify-center font-display font-black text-sm text-[#ef4444]">
            OPP
          </div>
        </div>
      </div>

      {/* CENTER TACTICAL HEX STAGE */}
      <div className="relative z-10 flex-1 my-3 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        {/* Left: Hex Battlefield Arena */}
        <div className="lg:col-span-8 h-full min-h-[360px] bg-[#101724]/90 border-2 border-[#2B3B52] clip-diagonal-dual relative flex items-center justify-center p-4 overflow-hidden shadow-2xl">
          {/* Radar Sweep Animation */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(77,217,255,0.08),_transparent_70%)] pointer-events-none" />

          {/* Interactive Hex Grid */}
          <div className="grid grid-cols-7 gap-2 sm:gap-3 scale-90 sm:scale-100">
            {Array.from({ length: 28 }).map((_, idx) => {
              const isSelected = selectedHex === idx;
              const isAlliedUnit = idx === 7 || idx === 8;
              const isHostileUnit = idx === 19 || idx === 20;

              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.08 }}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedHex(idx);
                  }}
                  className={`
                    w-12 h-14 sm:w-14 sm:h-16 clip-chamfer-sm border-2 cursor-pointer flex flex-col items-center justify-center transition-all duration-150 relative
                    ${
                      isSelected
                        ? 'bg-[#4DD9FF]/30 border-[#4DD9FF] shadow-[0_0_18px_#4DD9FF]'
                        : isAlliedUnit
                        ? 'bg-[#0284C7]/40 border-[#0284C7]'
                        : isHostileUnit
                        ? 'bg-[#ef4444]/30 border-[#ef4444]'
                        : 'bg-[#1A2332]/60 border-[#2B3B52] hover:border-[#4DD9FF]'
                    }
                  `}
                >
                  {isAlliedUnit && (
                    <span className="text-[10px] font-display font-black text-[#4DD9FF]">
                      {idx === 7 ? 'TITAN' : 'VIPER'}
                    </span>
                  )}
                  {isHostileUnit && (
                    <span className="text-[10px] font-display font-black text-[#ef4444]">
                      {idx === 19 ? 'PHANT' : 'SIEGE'}
                    </span>
                  )}
                  {!isAlliedUnit && !isHostileUnit && (
                    <span className="text-[8px] font-tech text-slate-500">
                      {idx + 1}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Battlefield Compass Decal */}
          <div className="absolute bottom-3 left-4 text-[10px] font-tech text-slate-500 font-bold uppercase">
            THEATER: SECTOR-07 CYBER VOID • SENSOR MATRIX: ACTIVE (6 HEX RANGE)
          </div>
        </div>

        {/* Right: Tactical Feeds & Combat Log */}
        <div className="lg:col-span-4 h-full flex flex-col gap-3">
          {/* Mini Radar Map */}
          <div className="p-3 bg-[#131B27] border-2 border-[#2B3B52] clip-chamfer-sm">
            <div className="flex items-center justify-between text-[10px] font-tech font-bold uppercase text-[#4DD9FF] mb-2">
              <span>SENSOR RADAR</span>
              <span className="text-[#10b981]">ONLINE</span>
            </div>
            <div className="h-24 bg-[#0A0E17] rounded border border-[#2B3B52] flex items-center justify-center relative overflow-hidden">
              <div className="w-16 h-16 rounded-full border border-[#4DD9FF]/40 animate-ping absolute" />
              <span className="text-[10px] font-tech text-slate-400">NEURAL SENSOR SCAN ACTIVE</span>
            </div>
          </div>

          {/* Combat Log Feed */}
          <div className="flex-1 p-3 bg-[#131B27] border-2 border-[#2B3B52] clip-chamfer-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-tech font-extrabold text-slate-400 uppercase block mb-2">
                COMBAT TELEMETRY FEED
              </span>
              <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto text-[11px] font-tech text-slate-300">
                {combatLogs.slice(0, 4).map((log, i) => (
                  <div key={i} className="p-1 bg-[#1A2332] rounded border-l-2 border-[#4DD9FF]">
                    {log}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#2B3B52] flex items-center justify-between mt-2">
              <HudButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (onReturnToLobby) onReturnToLobby();
                }}
              >
                CONCEDE
              </HudButton>

              <HudButton
                variant="cta"
                size="md"
                glow
                onClick={handleEndTurn}
                leftIcon={<ChevronRight className="w-4 h-4 text-[#4DD9FF]" />}
              >
                END TURN ({roundSeconds}S)
              </HudButton>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ACTION COMMAND BAR */}
      <div className="relative z-20 w-full p-3 sm:p-4 bg-[#131B27]/95 border-2 border-[#2B3B52] clip-diagonal-tr flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
        {/* AP Action Points Pool */}
        <div className="flex items-center gap-3">
          <div>
            <span className="text-[10px] font-tech font-extrabold text-slate-400 uppercase block">
              ACTION POINT CELLS
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              {Array.from({ length: maxActionPoints }).map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-7 clip-chamfer-sm border transition-all ${
                    i < actionPoints
                      ? 'bg-[#4DD9FF] border-[#4DD9FF] shadow-[0_0_8px_#4DD9FF]'
                      : 'bg-[#1A2332] border-[#2B3B52]'
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="font-display font-black text-xl text-[#4DD9FF] ml-1">
            {actionPoints} / {maxActionPoints} AP
          </span>
        </div>

        {/* Tactical Actions Matrix */}
        <div className="flex flex-wrap items-center gap-2">
          <HudButton
            variant="cta"
            size="md"
            glow
            disabled={actionPoints < 2}
            onClick={handleFireAction}
            leftIcon={<Crosshair className="w-4 h-4 text-[#4DD9FF]" />}
          >
            FIRE PARTICLE RAILS (-2 AP)
          </HudButton>

          <HudButton
            variant="secondary"
            size="md"
            disabled={actionPoints < 1}
            onClick={() => {
              if (actionPoints >= 1) {
                soundEngine.playClick();
                setActionPoints((prev) => prev - 1);
                setCombatLogs((prev) => [
                  'Action: Striker frame boosted +2 hexes toward sector center.',
                  ...prev,
                ]);
              }
            }}
          >
            BOOSTER REPOSITION (-1 AP)
          </HudButton>

          <HudButton
            variant="secondary"
            size="md"
            onClick={handleOverdrive}
            leftIcon={<Zap className="w-4 h-4 text-[#F59E0B]" />}
          >
            VALE OVERDRIVE
          </HudButton>
        </div>
      </div>

      {/* Victory / Defeat Modal Overlay */}
      <AnimatePresence>
        {isMatchOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md p-6 bg-[#E8ECF0] text-[#1A2332] border-4 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_50px_rgba(77,217,255,0.6)] text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#10b981] text-white flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_#10b981]">
                <Trophy className="w-8 h-8" />
              </div>

              <h2 className="text-3xl font-black font-display uppercase tracking-wider text-[#1A2332]">
                TACTICAL VICTORY
              </h2>
              <p className="text-xs font-tech font-bold text-[#0284C7] uppercase mt-1">
                HOSTILE CORPS OBLITERATED // SECTOR LIBERATED
              </p>

              <div className="my-5 p-4 bg-[#131B27] text-white clip-chamfer-sm flex items-center justify-between">
                <div className="text-left">
                  <span className="text-[10px] font-tech text-slate-400 uppercase block">COMBAT REWARD</span>
                  <span className="font-display font-extrabold text-base text-[#4DD9FF]">+32 RR & 250 NANITES</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-tech text-slate-400 uppercase block">PERFORMANCE</span>
                  <span className="font-display font-extrabold text-base text-[#10b981]">MVP HONOR</span>
                </div>
              </div>

              <HudButton
                variant="cta"
                size="lg"
                glow
                onClick={() => {
                  if (onReturnToLobby) onReturnToLobby();
                }}
                className="w-full"
              >
                RETURN TO HQ COMMAND
              </HudButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
