import React from 'react';
import { TacticalUnit } from '../MatchView';
import { Commander } from '../../types';
import { Shield, Waves, Zap, AlertTriangle } from 'lucide-react';
import { HeroCharacterGraphic } from '../HeroCharacterGraphic';

interface CornerHeroHealthBarProps {
  unit: TacticalUnit;
  commander: Commander;
  playerAp: number;
  maxAp: number;
}

export const CornerHeroHealthBar: React.FC<CornerHeroHealthBarProps> = ({
  unit,
  commander,
  playerAp,
  maxAp,
}) => {
  const hpPercent = Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100));
  const isCritical = hpPercent <= 25;
  const shieldValue = Math.floor(unit.maxHp * 0.35);

  return (
    <div className="relative select-none pointer-events-auto flex items-stretch gap-2">
      {/* Commander Character Avatar Bracket (Left) */}
      <div className="bg-[#0b1019] border border-[#223249] p-2 shadow-xl flex flex-col items-center justify-center flex-shrink-0">
        <HeroCharacterGraphic
          commanderId={commander.id}
          name={commander.name}
          specialty={commander.specialty}
          colorHex={commander.colorHex}
          size="sm"
        />
        <div className="w-full text-center bg-[#090e17] py-0.5 mt-1 border-t border-[#1b283b]">
          <span className="text-[9px] font-mono font-bold text-amber-300 uppercase">
            LV.{commander.level}
          </span>
        </div>
      </div>

      {/* Main Unit Status & Health Bar Console */}
      <div
        className="relative bg-[#0b1019] border border-[#223249] p-3 shadow-2xl flex flex-col justify-between min-w-[280px] sm:min-w-[340px]"
        style={{
          clipPath:
            'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        }}
      >
        {/* Commander & Active Unit Title Row */}
        <div className="flex items-center justify-between border-b border-[#1b283b] pb-1.5">
          <div className="flex items-center gap-2">
            {/* Unit Domain Icon */}
            <div
              className="w-6 h-6 flex items-center justify-center font-hud font-black text-xs text-white border border-white/20 shadow-sm flex-shrink-0"
              style={{
                backgroundColor: unit.colorHex,
              }}
            >
              {unit.type === 'LAND' ? (
                <Shield className="w-3.5 h-3.5 text-white" />
              ) : unit.type === 'SEA' ? (
                <Waves className="w-3.5 h-3.5 text-white" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-white" />
              )}
            </div>

            <div>
              <div className="font-hud font-black text-sm sm:text-base text-white uppercase tracking-wider leading-none truncate max-w-[160px] sm:max-w-[190px]">
                {unit.name}
              </div>
              <div className="font-mono text-[9px] text-cyan-300 font-bold uppercase tracking-wider mt-0.5">
                {unit.type} DECK UNIT // {commander.name}
              </div>
            </div>
          </div>

          {/* Action Energy Points */}
          <div className="flex items-center gap-1.5 bg-[#090e17] px-2 py-1 border border-[#1b283b]">
            <span className="font-mono text-[9px] text-cyan-300 font-bold">AP</span>
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className={`w-2.5 h-2.5 transition-all ${
                    idx < playerAp
                      ? 'bg-[#f5c518] shadow-sm'
                      : 'bg-[#1b2536] border border-[#2c3d58]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Primary Health Bar Readout */}
        <div className="flex items-baseline justify-between my-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">HULL INTEGRITY:</span>
            <span
              className={`font-hud font-black text-2xl tracking-tight leading-none ${
                isCritical ? 'text-rose-400' : 'text-white'
              }`}
            >
              {unit.hp}
            </span>
            <span className="font-mono text-xs text-slate-400">/ {unit.maxHp}</span>
          </div>

          {isCritical && (
            <div className="flex items-center gap-1 px-1.5 py-0.5 bg-rose-950/80 text-rose-300 border border-rose-500 font-mono text-[9px] font-bold">
              <AlertTriangle className="w-3 h-3 text-rose-400" />
              <span>CRITICAL</span>
            </div>
          )}
        </div>

        {/* Flat Health Bar Frame */}
        <div className="relative w-full h-2.5 bg-[#090e17] border border-[#1b283b] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              hpPercent > 50
                ? 'bg-cyan-400'
                : hpPercent > 25
                ? 'bg-amber-400'
                : 'bg-rose-500'
            }`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>

        {/* Shield / Kinetic Armor Sub-Bar */}
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="text-cyan-400 font-bold">KINETIC SHIELD:</span>
            <span className="text-white">{shieldValue} SP</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-amber-400 font-bold">FIREPOWER:</span>
            <span className="text-white">{unit.damage} DPS</span>
            <span className="text-slate-500">◈</span>
            <span className="text-cyan-300 font-bold">RNG:</span>
            <span className="text-white">{unit.range}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
