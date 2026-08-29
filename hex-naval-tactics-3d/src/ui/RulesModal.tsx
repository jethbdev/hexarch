import React from 'react';
import { HelpCircle, X, Shield, Crosshair, Eye, Compass, Zap, Swords } from 'lucide-react';
import { UNIT_DEFINITIONS, PROTOCOL_DEFINITIONS } from '../game/constants';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="max-w-3xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold font-['Rajdhani'] uppercase tracking-wider text-slate-100">
              Hex Naval Tactics — Tactical Field Manual
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Manual Content */}
        <div className="overflow-y-auto pr-2 py-4 flex flex-col gap-5 text-xs font-mono text-slate-300">
          {/* Section: Win Conditions */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
            <h3 className="font-bold text-sm text-cyan-300 font-['Rajdhani'] uppercase flex items-center gap-1.5">
              <Swords className="w-4 h-4" /> Win Conditions
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>Total Elimination:</strong> Neutralize all 7 enemy warships.</li>
              <li><strong>Objective Capture:</strong> Hold the enemy home Control Point (Col 1 for Blue, Col 18 for Red) for <strong>2 consecutive rounds</strong>.</li>
            </ul>
          </div>

          {/* Section: AP & Turn Economy */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
            <h3 className="font-bold text-sm text-amber-300 font-['Rajdhani'] uppercase flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> Action Point (AP) Economy
            </h3>
            <p className="leading-relaxed">
              Each turn, the active commander receives <strong>2 AP</strong>. Per turn, each ship can execute at most <strong>1 Move</strong> and <strong>1 Major Action</strong> (Attack, Ability, Scan, or Defend).
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1 text-[11px]">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-emerald-400 font-bold">Move (1 AP):</span> Navigate shortest hex path within ship's move range.
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-red-400 font-bold">Attack (1 AP):</span> Fire standard cannon at target in range & LOS.
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-amber-400 font-bold">Ability (1-2 AP):</span> Fire unique class skill (Barrage, Dive, EMP, Apocalypse).
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-cyan-400 font-bold">Scan (1 AP):</span> Recon ships reveal fog within vision + 2.
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-blue-400 font-bold">Defend (1 AP):</span> Reduces incoming damage by 50% (75% with Overwatch).
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-400 font-bold">End Turn (0 AP):</span> Yields initiative to opponent.
              </div>
            </div>
          </div>

          {/* Section: Opportunity Fire & Fog */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
            <h3 className="font-bold text-sm text-purple-300 font-['Rajdhani'] uppercase flex items-center gap-1.5">
              <Eye className="w-4 h-4" /> Vision, Stealth & Opportunity Fire
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>Reaction Attack (Opportunity Fire):</strong> When a non-stealthed enemy moves adjacent to an active defender (range 1), the defender immediately triggers an automatic free reaction attack (max 1 reaction per round).</li>
              <li><strong>Submarine Dive:</strong> Submerged submarines cannot be targeted directly, do not trigger reaction fire, and remain invisible unless scanned or within a Destroyer's passive sonar range (4 tiles).</li>
              <li><strong>Ocean Currents:</strong> Any vessel ending its turn in Current terrain is pushed <strong>+1 hex East</strong> if the destination is passable.</li>
            </ul>
          </div>

          {/* Section: 7 Naval Warships */}
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-sm text-slate-100 font-['Rajdhani'] uppercase">
              Naval Fleet Classes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.values(UNIT_DEFINITIONS).map((def) => (
                <div key={def.type} className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-100 font-['Rajdhani']">
                    <span>{def.name}</span>
                    <span className="text-[10px] font-mono text-cyan-400">HP {def.hp} | MOV {def.move} | RNG {def.range}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    <strong className="text-amber-400">{def.abilityName}:</strong> {def.abilityDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold font-['Rajdhani'] uppercase text-xs transition"
          >
            Close Manual
          </button>
        </div>
      </div>
    </div>
  );
};
