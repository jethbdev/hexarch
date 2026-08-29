import React, { useState } from 'react';
import { PlayerId, ProtocolType } from '../types/game';
import { PROTOCOL_DEFINITIONS } from '../game/constants';
import { Shield, Zap, Eye, Crosshair, Ghost, Cpu, Target, Truck, ShieldAlert, Swords, CheckCircle2 } from 'lucide-react';

interface ProtocolPickerProps {
  activePlayer: PlayerId;
  onSelectProtocol: (player: PlayerId, protocol: ProtocolType) => void;
}

export const ProtocolPicker: React.FC<ProtocolPickerProps> = ({
  activePlayer,
  onSelectProtocol,
}) => {
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolType>('BLITZ');
  const isBlue = activePlayer === 0;

  const protocolList = Object.values(PROTOCOL_DEFINITIONS);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Mobility':
        return <Zap className="w-4 h-4 text-amber-400" />;
      case 'Defense':
        return <Shield className="w-4 h-4 text-blue-400" />;
      case 'Intel':
        return <Eye className="w-4 h-4 text-emerald-400" />;
      case 'Offense':
        return <Crosshair className="w-4 h-4 text-red-400" />;
      case 'Stealth':
        return <Ghost className="w-4 h-4 text-purple-400" />;
      case 'Disruption':
        return <Cpu className="w-4 h-4 text-teal-400" />;
      case 'Counter':
        return <Target className="w-4 h-4 text-orange-400" />;
      case 'Utility':
        return <Truck className="w-4 h-4 text-yellow-400" />;
      default:
        return <Swords className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-30 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${isBlue ? 'bg-blue-500 shadow-sm shadow-blue-400' : 'bg-red-500 shadow-sm shadow-red-400'}`} />
              <h2 className={`text-xl font-bold font-['Rajdhani'] uppercase tracking-wider ${isBlue ? 'text-blue-400' : 'text-red-400'}`}>
                {isBlue ? 'Blue Fleet Commander' : 'Red Fleet Commander'}
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Protocol Phase (1/4): Lock in 1 strategic Command Protocol for the entire match.
            </p>
          </div>

          <div className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-mono text-cyan-300">
            {isBlue ? 'Step 1 of 2' : 'Step 2 of 2'}
          </div>
        </div>

        {/* 10 Protocols Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 max-h-[55vh] overflow-y-auto pr-1">
          {protocolList.map((proto) => {
            const isSelected = selectedProtocol === proto.type;
            return (
              <button
                key={proto.type}
                onClick={() => setSelectedProtocol(proto.type)}
                className={`flex flex-col p-3 rounded-xl border text-left transition-all relative ${
                  isSelected
                    ? isBlue
                      ? 'bg-blue-950/70 border-blue-500 ring-2 ring-blue-500/30'
                      : 'bg-red-950/70 border-red-500 ring-2 ring-red-500/30'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                }`}
              >
                {/* Category & Icon */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-300">
                    {getCategoryIcon(proto.category)}
                    <span>{proto.category}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>

                {/* Name */}
                <div className="font-bold text-sm text-slate-100 font-['Rajdhani'] leading-tight mb-1">
                  {proto.name}
                </div>

                {/* Description */}
                <p className="text-[11px] text-slate-400 font-mono leading-relaxed mt-auto pt-2 border-t border-slate-800/80">
                  {proto.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Protocol Summary & Confirmation */}
        <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono text-slate-400 uppercase">Selected Strategy:</span>
            <div className="text-base font-bold text-cyan-300 font-['Rajdhani']">
              {PROTOCOL_DEFINITIONS[selectedProtocol].name} —{' '}
              <span className="text-slate-300 font-mono text-xs font-normal">
                {PROTOCOL_DEFINITIONS[selectedProtocol].description}
              </span>
            </div>
          </div>

          <button
            onClick={() => onSelectProtocol(activePlayer, selectedProtocol)}
            className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold font-['Rajdhani'] tracking-wider text-sm uppercase text-white shadow-lg transition active:scale-95 whitespace-nowrap ${
              isBlue
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-blue-900/40'
                : 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 shadow-red-900/40'
            }`}
          >
            Lock In Protocol & Advance
          </button>
        </div>
      </div>
    </div>
  );
};
