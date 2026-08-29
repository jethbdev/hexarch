import React from 'react';
import { PlayerId, UnitState, UnitType } from '../types/game';
import { MAX_FLEET_SIZE, UNIT_DEFINITIONS } from '../game/constants';
import { Anchor, ShieldCheck, Sparkles, Trash2, Wand2 } from 'lucide-react';

interface DeploymentTrayProps {
  activePlayer: PlayerId;
  deployedUnits: UnitState[];
  selectedUnitType: UnitType | null;
  onSelectUnitType: (type: UnitType) => void;
  onAutoDeploy: (player: PlayerId) => void;
  onFinishSetup: (player: PlayerId) => void;
  onRemoveUnit?: (unitId: string) => void;
}

export const DeploymentTray: React.FC<DeploymentTrayProps> = ({
  activePlayer,
  deployedUnits,
  selectedUnitType,
  onSelectUnitType,
  onAutoDeploy,
  onFinishSetup,
  onRemoveUnit,
}) => {
  const isBlue = activePlayer === 0;
  const playerUnits = deployedUnits.filter((u) => u.owner === activePlayer);
  const remainingSlots = MAX_FLEET_SIZE - playerUnits.length;

  const roster: UnitType[] = [
    'DESTROYER',
    'BATTLESHIP',
    'SUBMARINE',
    'CARRIER',
    'CORVETTE',
    'HACKER_SHIP',
    'DREADNOUGHT',
  ];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-[95%] max-w-4xl bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-2xl flex flex-col gap-3 select-none">
      {/* Top row: Commander Info & Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isBlue ? 'bg-blue-400 animate-pulse' : 'bg-red-400 animate-pulse'}`} />
          <h3 className={`text-base font-bold font-['Rajdhani'] uppercase tracking-wider ${isBlue ? 'text-blue-400' : 'text-red-400'}`}>
            {isBlue ? 'Blue Flank Deployment' : 'Red Flank Deployment'}
          </h3>
          <span className="text-xs font-mono text-slate-400">
            (Deploy in columns {isBlue ? '0–4' : '15–19'})
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-mono">
            <span className="text-slate-400">Fleet Deployed: </span>
            <span className="text-cyan-300 font-bold">{playerUnits.length}/{MAX_FLEET_SIZE}</span>
          </div>

          <button
            onClick={() => onAutoDeploy(activePlayer)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-cyan-300 transition"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Auto Deploy Fleet</span>
          </button>
        </div>
      </div>

      {/* Roster Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {roster.map((type) => {
          const def = UNIT_DEFINITIONS[type];
          const isSelected = selectedUnitType === type;
          const countPlaced = playerUnits.filter((u) => u.type === type).length;

          return (
            <button
              key={type}
              onClick={() => onSelectUnitType(type)}
              disabled={remainingSlots <= 0 && countPlaced === 0}
              className={`flex flex-col p-2.5 rounded-xl border text-left transition relative ${
                isSelected
                  ? isBlue
                    ? 'bg-blue-950/80 border-blue-500 ring-2 ring-blue-500/30'
                    : 'bg-red-950/80 border-red-500 ring-2 ring-red-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              } disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-xs text-slate-100 font-['Rajdhani'] leading-tight">
                  {def.name}
                </span>
                {countPlaced > 0 && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-cyan-300">
                    ×{countPlaced}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-x-2 text-[10px] font-mono text-slate-400 mt-1">
                <span>HP: <strong className="text-slate-200">{def.hp}</strong></span>
                <span>DMG: <strong className="text-slate-200">{def.damage}</strong></span>
                <span>MOV: <strong className="text-slate-200">{def.move}</strong></span>
                <span>RNG: <strong className="text-slate-200">{def.range}</strong></span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between pt-1 gap-2">
        <p className="text-[11px] font-mono text-slate-400">
          {selectedUnitType
            ? `Click any highlighted water hex in cols ${isBlue ? '0–4' : '15–19'} to place ${UNIT_DEFINITIONS[selectedUnitType].name}.`
            : 'Select a ship class above, or click Auto Deploy to position your fleet.'}
        </p>

        <button
          onClick={() => onFinishSetup(activePlayer)}
          disabled={playerUnits.length === 0}
          className={`w-full sm:w-auto px-6 py-2 rounded-xl font-bold font-['Rajdhani'] tracking-wider text-sm uppercase text-white shadow-lg transition active:scale-95 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
            isBlue
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-blue-900/40'
              : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-red-900/40'
          }`}
        >
          {isBlue ? 'Confirm Blue Fleet & Next Player' : 'Confirm Red Fleet & Start Battle'}
        </button>
      </div>
    </div>
  );
};
