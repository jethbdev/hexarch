import React from 'react';
import { GameState, UnitState } from '../types/game';
import { UNIT_DEFINITIONS } from '../game/constants';
import { Shield, Zap, Crosshair, Sparkles, Radio, Eye, Footprints, ShieldAlert, AlertCircle, X } from 'lucide-react';

interface UnitInspectionCardProps {
  unit: UnitState;
  state: GameState;
  onSelectAction: (action: 'MOVE' | 'ATTACK' | 'ABILITY' | 'SCAN' | null) => void;
  onDefend: (unitId: string) => void;
  onSelfAbility: (unitId: string) => void;
  onDeselect: () => void;
}

export const UnitInspectionCard: React.FC<UnitInspectionCardProps> = ({
  unit,
  state,
  onSelectAction,
  onDefend,
  onSelfAbility,
  onDeselect,
}) => {
  const { ap, activePlayer, selectedAction, protocols } = state;
  const def = UNIT_DEFINITIONS[unit.type];
  const isOwnUnit = unit.owner === activePlayer;
  const isBlue = unit.owner === 0;

  const canMove = isOwnUnit && !unit.hasMoved && ap >= 1;
  const canAttack = isOwnUnit && !unit.hasActed && ap >= 1;
  const canAct = isOwnUnit && !unit.hasActed;
  const abilityCost = def.abilityApCost;
  const canUseAbility =
    canAct &&
    unit.abilityCooldownRemaining === 0 &&
    unit.empDisabledTimer === 0 &&
    ap >= abilityCost;
  const canScan = canAct && def.isScout && ap >= 1;
  const canDefend = canAct && ap >= 1 && !unit.isDefending;

  const hpPercent = Math.max(0, Math.round((unit.hp / unit.maxHp) * 100));

  return (
    <div className="fixed bottom-4 left-4 z-20 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-2xl flex flex-col gap-3 select-none">
      {/* Header with Name, Role, Close */}
      <div className="flex items-start justify-between border-b border-slate-800 pb-2.5">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isBlue ? 'bg-blue-400' : 'bg-red-400'
              }`}
            />
            <h3 className="text-base font-bold text-slate-100 font-['Rajdhani'] uppercase tracking-wider leading-tight">
              {def.name}
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
              {isBlue ? 'Blue Fleet' : 'Red Fleet'}
            </span>
          </div>
          <p className="text-[11px] text-cyan-400 font-mono mt-0.5">{def.role}</p>
        </div>

        <button
          onClick={onDeselect}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* HP Bar */}
      <div>
        <div className="flex items-center justify-between text-xs font-mono mb-1">
          <span className="text-slate-400">Hull Integrity:</span>
          <span className="font-bold text-slate-200">
            {unit.hp} / {unit.maxHp} ({hpPercent}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700/60">
          <div
            className={`h-full transition-all duration-300 ${
              hpPercent > 50
                ? 'bg-emerald-500 shadow-sm shadow-emerald-400'
                : hpPercent > 25
                ? 'bg-amber-500 shadow-sm shadow-amber-400'
                : 'bg-red-500 shadow-sm shadow-red-400'
            }`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-2 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80 text-center font-mono">
        <div>
          <div className="text-[10px] text-slate-400">MOVE</div>
          <div className="text-sm font-bold text-slate-200">{def.move}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">RANGE</div>
          <div className="text-sm font-bold text-slate-200">{def.range}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">DMG</div>
          <div className="text-sm font-bold text-slate-200">{def.damage}</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400">VISION</div>
          <div className="text-sm font-bold text-slate-200">{def.vision}</div>
        </div>
      </div>

      {/* Status Badges */}
      <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
        {unit.isStealthed && (
          <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/50 text-purple-300 font-semibold">
            Submerged ({unit.stealthTimer}r)
          </span>
        )}
        {unit.isDefending && (
          <span className="px-2 py-0.5 rounded bg-blue-950/80 border border-blue-500/50 text-blue-300 font-semibold">
            Defending Stance
          </span>
        )}
        {unit.empDisabledTimer > 0 && (
          <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/50 text-red-300 font-semibold">
            EMP Disabled ({unit.empDisabledTimer}r)
          </span>
        )}
        {unit.abilityCooldownRemaining > 0 && (
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-400 font-semibold">
            Ability CD: {unit.abilityCooldownRemaining}r
          </span>
        )}
        {unit.hasReacted && (
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400">
            Reaction Used
          </span>
        )}
      </div>

      {/* Ability Description */}
      <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between text-xs font-['Rajdhani'] font-bold text-amber-300">
          <span>{def.abilityName}</span>
          <span className="text-[10px] font-mono text-slate-400 font-normal">
            Cost: {def.abilityApCost} AP | CD: {def.abilityCooldown}r
          </span>
        </div>
        <p className="text-[11px] text-slate-400 font-mono mt-1 leading-relaxed">
          {def.abilityDescription}
        </p>
      </div>

      {/* Command Actions (For own units during Battle Phase) */}
      {state.phase === 'BATTLE' && isOwnUnit && (
        <div className="flex flex-col gap-2 pt-1 border-t border-slate-800">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {/* Move */}
            <button
              onClick={() => onSelectAction(selectedAction === 'MOVE' ? null : 'MOVE')}
              disabled={!canMove}
              className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-xs border transition ${
                selectedAction === 'MOVE'
                  ? 'bg-emerald-600 border-emerald-400 text-white ring-2 ring-emerald-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
              } disabled:opacity-35 disabled:cursor-not-allowed`}
            >
              <Footprints className="w-3.5 h-3.5" />
              <span>Move (1 AP)</span>
            </button>

            {/* Attack */}
            <button
              onClick={() => onSelectAction(selectedAction === 'ATTACK' ? null : 'ATTACK')}
              disabled={!canAttack}
              className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-xs border transition ${
                selectedAction === 'ATTACK'
                  ? 'bg-red-600 border-red-400 text-white ring-2 ring-red-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
              } disabled:opacity-35 disabled:cursor-not-allowed`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>Attack (1 AP)</span>
            </button>

            {/* Ability */}
            <button
              onClick={() => {
                if (def.abilityTargetType === 'SELF') {
                  onSelfAbility(unit.id);
                } else {
                  onSelectAction(selectedAction === 'ABILITY' ? null : 'ABILITY');
                }
              }}
              disabled={!canUseAbility}
              className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-xs border transition ${
                selectedAction === 'ABILITY'
                  ? 'bg-amber-600 border-amber-400 text-white ring-2 ring-amber-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
              } disabled:opacity-35 disabled:cursor-not-allowed`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Skill ({abilityCost} AP)</span>
            </button>

            {/* Scan */}
            {def.isScout && (
              <button
                onClick={() => onSelectAction(selectedAction === 'SCAN' ? null : 'SCAN')}
                disabled={!canScan}
                className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-xs border transition ${
                  selectedAction === 'SCAN'
                    ? 'bg-cyan-600 border-cyan-400 text-white ring-2 ring-cyan-500/40'
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                } disabled:opacity-35 disabled:cursor-not-allowed`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Scan (1 AP)</span>
              </button>
            )}

            {/* Defend */}
            <button
              onClick={() => onDefend(unit.id)}
              disabled={!canDefend}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-xs border bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200 disabled:opacity-35 disabled:cursor-not-allowed transition"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Defend (1 AP)</span>
            </button>
          </div>

          {selectedAction && (
            <button
              onClick={() => onSelectAction(null)}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 text-center py-1 underline decoration-dashed"
            >
              Cancel {selectedAction} Command
            </button>
          )}
        </div>
      )}
    </div>
  );
};
