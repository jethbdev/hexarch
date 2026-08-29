import React, { useEffect } from 'react';
import { GameState, PlayerId } from '../types/game';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, Target, ShieldCheck, Award } from 'lucide-react';

interface VictoryModalProps {
  winner: PlayerId;
  winReason: 'ELIMINATION' | 'CAPTURE';
  round: number;
  state: GameState;
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  winner,
  winReason,
  round,
  state,
  onRestart,
}) => {
  const isBlue = winner === 0;

  useEffect(() => {
    // Fire festive fireworks confetti
    const colors = isBlue ? ['#3b82f6', '#60a5fa', '#38bdf8'] : ['#ef4444', '#f87171', '#fb7185'];
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    });
  }, [isBlue]);

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/90 backdrop-blur-lg flex items-center justify-center p-4 select-none animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-md w-full bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center gap-5">
        {/* Trophy Badge */}
        <div
          className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl ${
            isBlue
              ? 'bg-gradient-to-br from-blue-600 to-cyan-500 shadow-blue-900/50'
              : 'bg-gradient-to-br from-red-600 to-rose-500 shadow-red-900/50'
          }`}
        >
          <Trophy className="w-10 h-10 text-white animate-bounce" />
        </div>

        {/* Title */}
        <div>
          <h2
            className={`text-2xl font-bold font-['Rajdhani'] uppercase tracking-widest ${
              isBlue ? 'text-blue-400' : 'text-red-400'
            }`}
          >
            {isBlue ? 'Blue Fleet Victory!' : 'Red Fleet Victory!'}
          </h2>
          <p className="text-xs font-mono text-slate-300 mt-1">
            {winReason === 'ELIMINATION'
              ? 'Total Fleet Elimination — All hostile naval vessels neutralized.'
              : 'Strategic Objective Capture — Enemy Control Point secured for 2 rounds.'}
          </p>
        </div>

        {/* Match Summary Stats */}
        <div className="w-full bg-slate-950/80 p-4 rounded-2xl border border-slate-800 grid grid-cols-2 gap-3 text-left font-mono text-xs">
          <div>
            <span className="text-[10px] text-slate-400">ROUNDS SURVIVED</span>
            <div className="text-base font-bold text-slate-200">{round} Rounds</div>
          </div>
          <div>
            <span className="text-[10px] text-slate-400">WIN CONDITION</span>
            <div className="text-base font-bold text-amber-400">
              {winReason === 'ELIMINATION' ? 'Annihilation' : 'Objective Capture'}
            </div>
          </div>
          <div>
            <span className="text-[10px] text-slate-400">BLUE SURVIVORS</span>
            <div className="text-base font-bold text-blue-400">
              {state.units.filter((u) => u.owner === 0 && u.hp > 0).length} / 7
            </div>
          </div>
          <div>
            <span className="text-[10px] text-slate-400">RED SURVIVORS</span>
            <div className="text-base font-bold text-red-400">
              {state.units.filter((u) => u.owner === 1 && u.hp > 0).length} / 7
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onRestart}
          className={`w-full py-3 rounded-xl font-bold font-['Rajdhani'] tracking-widest text-sm uppercase text-white shadow-xl transition active:scale-95 flex items-center justify-center gap-2 ${
            isBlue
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-blue-900/50'
              : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-red-900/50'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Deploy New Match</span>
        </button>
      </div>
    </div>
  );
};
