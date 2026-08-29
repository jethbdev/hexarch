import React from 'react';
import { CombatForecastResult, GameState, UnitState } from '../types/game';
import { UNIT_DEFINITIONS } from '../game/constants';
import { Swords, Skull, ShieldCheck, Zap } from 'lucide-react';

interface CombatForecastProps {
  forecast: CombatForecastResult;
  attacker: UnitState;
  target: UnitState;
}

export const CombatForecast: React.FC<CombatForecastProps> = ({
  forecast,
  attacker,
  target,
}) => {
  const attackerDef = UNIT_DEFINITIONS[attacker.type];
  const targetDef = UNIT_DEFINITIONS[target.type];

  return (
    <div className="fixed top-16 right-4 z-20 w-72 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl flex flex-col gap-2.5 select-none animate-in fade-in slide-in-from-right-4 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold font-['Rajdhani'] uppercase tracking-wider text-amber-400">
          <Swords className="w-4 h-4" />
          <span>Combat Engagement Forecast</span>
        </div>
        {forecast.isLethal && (
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-950 border border-red-500 text-[10px] font-mono text-red-300 font-bold animate-pulse">
            <Skull className="w-3 h-3" />
            LETHAL
          </span>
        )}
      </div>

      {/* Engagement matchup */}
      <div className="flex items-center justify-between text-xs font-mono">
        <div className="flex flex-col">
          <span className="text-slate-400 text-[10px]">ATTACKER</span>
          <span className="font-bold text-slate-100">{attackerDef.name}</span>
        </div>
        <span className="text-slate-500 font-bold">VS</span>
        <div className="flex flex-col text-right">
          <span className="text-slate-400 text-[10px]">TARGET</span>
          <span className="font-bold text-slate-100">{targetDef.name}</span>
        </div>
      </div>

      {/* Damage & Target Final HP */}
      <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between font-mono">
        <div>
          <span className="text-[10px] text-slate-400">DEALT DAMAGE</span>
          <div className="text-lg font-bold text-red-400">-{forecast.finalDamage} HP</div>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-slate-400">TARGET INTEGRITY</span>
          <div className="text-sm font-bold text-slate-200">
            {target.hp} →{' '}
            <span className={forecast.isLethal ? 'text-red-500' : 'text-amber-400'}>
              {forecast.targetFinalHp}
            </span>
          </div>
        </div>
      </div>

      {/* Notes & Modifiers */}
      {forecast.notes.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Tactical Modifiers:</span>
          <div className="flex flex-wrap gap-1">
            {forecast.notes.map((note, i) => (
              <span
                key={i}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-cyan-300"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
