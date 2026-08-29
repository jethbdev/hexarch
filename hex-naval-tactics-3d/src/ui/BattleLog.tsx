import React from 'react';
import { ActionLogEntry } from '../types/game';
import { ScrollText, X, ShieldAlert, Crosshair, Footprints, Radio, Sparkles, Flag } from 'lucide-react';

interface BattleLogProps {
  logs: ActionLogEntry[];
  isOpen: boolean;
  onClose: () => void;
}

export const BattleLog: React.FC<BattleLogProps> = ({ logs, isOpen, onClose }) => {
  if (!isOpen) return null;

  const getLogIcon = (type: ActionLogEntry['type']) => {
    switch (type) {
      case 'MOVE':
        return <Footprints className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      case 'ATTACK':
        return <Crosshair className="w-3.5 h-3.5 text-red-400 shrink-0" />;
      case 'REACTION':
        return <ShieldAlert className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
      case 'ABILITY':
        return <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
      case 'SCAN':
        return <Radio className="w-3.5 h-3.5 text-cyan-400 shrink-0" />;
      case 'CAPTURE':
        return <Flag className="w-3.5 h-3.5 text-rose-400 shrink-0" />;
      default:
        return <ScrollText className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    }
  };

  return (
    <div className="fixed top-16 right-4 z-30 w-80 sm:w-96 max-h-[70vh] bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl shadow-2xl flex flex-col select-none animate-in fade-in duration-200">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ScrollText className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-bold font-['Rajdhani'] uppercase tracking-wider text-slate-100">
            Battle Tactical Log
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Log Feed */}
      <div className="p-3 overflow-y-auto flex flex-col gap-2 flex-1 text-xs font-mono">
        {logs.slice(-30).reverse().map((entry) => (
          <div
            key={entry.id}
            className={`p-2 rounded-xl border flex items-start gap-2 ${
              entry.player === 0
                ? 'bg-blue-950/40 border-blue-900/40 text-blue-200'
                : 'bg-red-950/40 border-red-900/40 text-red-200'
            }`}
          >
            {getLogIcon(entry.type)}
            <div className="flex-1 leading-relaxed">
              <span className="text-[10px] text-slate-400 font-semibold mr-1.5">
                [R{entry.round} {entry.player === 0 ? 'BLUE' : 'RED'}]
              </span>
              <span>{entry.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
