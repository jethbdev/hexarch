import React from 'react';
import { TacticalUnit } from '../MatchView';
import { Shield, Waves, Zap } from 'lucide-react';

interface TeammateStatusPanelProps {
  teammates: TacticalUnit[];
  selectedUnitId: string;
  onSelectUnit: (unitId: string, q: number, r: number) => void;
  playerAp: number;
}

export const TeammateStatusPanel: React.FC<TeammateStatusPanelProps> = ({
  teammates,
  selectedUnitId,
  onSelectUnit,
  playerAp,
}) => {
  return (
    <div className="flex flex-col gap-2 select-none pointer-events-auto">
      {/* Top Squad Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#121826] border border-[#223249] shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#f5c518]" />
          <span className="font-hud font-black text-xs text-white uppercase tracking-wider">
            FLOTILLA SQUAD
          </span>
        </div>
        <span className="font-mono text-[10px] text-cyan-300 bg-[#090e17] px-2 py-0.5 border border-[#1b283b]">
          AP {playerAp}/3
        </span>
      </div>

      {/* Teammate Cards */}
      <div className="flex flex-col gap-1.5">
        {teammates.map((unit, idx) => {
          const isSelected = unit.id === selectedUnitId;
          const hpPercent = Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100));
          const isLowHp = hpPercent < 35;

          return (
            <button
              key={unit.id}
              onClick={() => onSelectUnit(unit.id, unit.q, unit.r)}
              className={`group relative text-left p-2.5 transition-colors cursor-pointer border ${
                isSelected
                  ? 'bg-[#152336] border-cyan-400 shadow-md'
                  : 'bg-[#0b1019] hover:bg-[#121b2a] border-[#223249]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {/* Unit Role Avatar */}
                <div
                  className="relative w-8 h-8 flex items-center justify-center font-hud font-black text-xs text-white border border-white/20 shadow flex-shrink-0"
                  style={{
                    backgroundColor: unit.colorHex,
                  }}
                >
                  {unit.type === 'LAND' ? (
                    <Shield className="w-4 h-4 text-white" />
                  ) : unit.type === 'SEA' ? (
                    <Waves className="w-4 h-4 text-white" />
                  ) : (
                    <Zap className="w-4 h-4 text-white" />
                  )}
                  {/* Hotkey Tag */}
                  <span className="absolute -bottom-1 -right-1 px-1 bg-[#090e17] text-slate-300 font-mono text-[8px] font-bold border border-[#1b283b]">
                    F{idx + 1}
                  </span>
                </div>

                {/* Info & Health Readout */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 leading-tight">
                    <span className="font-hud font-black text-xs text-white uppercase tracking-wider truncate">
                      {unit.name}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isLowHp ? 'text-rose-400' : 'text-slate-300'
                      }`}
                    >
                      {unit.hp} <span className="text-[9px] text-slate-500">/ {unit.maxHp}</span>
                    </span>
                  </div>

                  {/* Clean Flat Health Bar */}
                  <div className="w-full h-1.5 bg-[#090e17] border border-[#1b283b] mt-1.5 overflow-hidden">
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
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
