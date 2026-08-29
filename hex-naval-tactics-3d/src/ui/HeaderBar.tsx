import React from 'react';
import { GameState, PlayerId } from '../types/game';
import { PROTOCOL_DEFINITIONS, WIN_CAPTURE_TURNS } from '../game/constants';
import { Shield, Radio, Eye, RotateCcw, ZoomIn, ZoomOut, Compass, ScrollText, HelpCircle } from 'lucide-react';

interface HeaderBarProps {
  state: GameState;
  isSpectatorFog: boolean;
  onToggleSpectatorFog: () => void;
  onEndTurn: () => void;
  onRotateCamera: (delta: number) => void;
  onZoomCamera: (delta: number) => void;
  onResetCamera: () => void;
  onToggleLog: () => void;
  onToggleRules: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  state,
  isSpectatorFog,
  onToggleSpectatorFog,
  onEndTurn,
  onRotateCamera,
  onZoomCamera,
  onResetCamera,
  onToggleLog,
  onToggleRules,
}) => {
  const { phase, round, activePlayer, ap, protocols, captureProgress, winner } = state;
  const isBlue = activePlayer === 0;
  const activeProtocol = protocols[activePlayer];
  const protocolDef = activeProtocol ? PROTOCOL_DEFINITIONS[activeProtocol] : null;

  return (
    <header className="w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex items-center justify-between z-20 select-none shadow-xl">
      {/* Left: Brand & Turn Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center font-bold text-white text-sm shadow-md shadow-cyan-900/30">
            HN
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-slate-200 font-['Rajdhani'] leading-none">
              Hex Naval Tactics
            </h1>
            <span className="text-[10px] text-cyan-400 font-mono">2.5D Hotseat v1.0</span>
          </div>
        </div>

        <div className="h-6 w-px bg-slate-700 hidden sm:block" />

        {/* Phase & Round Badge */}
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded bg-slate-800/80 border border-slate-700 text-xs font-mono">
            <span className="text-slate-400 mr-1.5">PHASE:</span>
            <span className="text-cyan-300 font-semibold">{phase}</span>
          </div>

          {phase === 'BATTLE' && (
            <div className="px-2.5 py-1 rounded bg-slate-800/80 border border-slate-700 text-xs font-mono">
              <span className="text-slate-400 mr-1.5">ROUND:</span>
              <span className="text-amber-400 font-bold">{round}</span>
            </div>
          )}
        </div>
      </div>

      {/* Center: Active Commander & AP Counter */}
      {phase === 'BATTLE' && !winner && (
        <div className="flex items-center gap-6">
          {/* Commander Banner */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
              isBlue
                ? 'bg-blue-950/80 border-blue-500/60 shadow-lg shadow-blue-950/50'
                : 'bg-red-950/80 border-red-500/60 shadow-lg shadow-red-950/50'
            }`}
          >
            <div
              className={`w-3 h-3 rounded-full animate-pulse ${
                isBlue ? 'bg-blue-400 shadow-sm shadow-blue-300' : 'bg-red-400 shadow-sm shadow-red-300'
              }`}
            />
            <span className={`text-xs font-bold uppercase tracking-wider font-['Rajdhani'] ${isBlue ? 'text-blue-200' : 'text-red-200'}`}>
              {isBlue ? 'Blue Fleet' : 'Red Fleet'} Turn
            </span>
            {protocolDef && (
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 font-mono ml-1 hidden md:inline-block">
                {protocolDef.name}
              </span>
            )}
          </div>

          {/* AP Counter */}
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800 shadow-inner">
            <span className="text-[11px] font-mono font-semibold text-slate-400">AP:</span>
            <div className="flex items-center gap-1.5">
              {[0, 1].map((idx) => {
                const isActive = idx < ap;
                return (
                  <div
                    key={idx}
                    className={`w-3.5 h-4 rounded-xs transform rotate-12 transition-all duration-200 ${
                      isActive
                        ? isBlue
                          ? 'bg-blue-400 shadow-[0_0_8px_#60a5fa]'
                          : 'bg-red-400 shadow-[0_0_8px_#f87171]'
                        : 'bg-slate-800 border border-slate-700'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-xs font-mono font-bold text-slate-200 ml-0.5">{ap}/2</span>
          </div>

          {/* Control Point Progress */}
          <div className="hidden lg:flex items-center gap-3 text-[11px] font-mono">
            <div className="flex items-center gap-1 bg-slate-900/60 px-2 py-1 rounded border border-blue-900/50">
              <span className="text-blue-400">Blue CP:</span>
              <span className={captureProgress[0] > 0 ? 'text-red-400 font-bold animate-pulse' : 'text-slate-400'}>
                {captureProgress[0]}/{WIN_CAPTURE_TURNS}
              </span>
            </div>
            <div className="flex items-center gap-1 bg-slate-900/60 px-2 py-1 rounded border border-red-900/50">
              <span className="text-red-400">Red CP:</span>
              <span className={captureProgress[1] > 0 ? 'text-blue-400 font-bold animate-pulse' : 'text-slate-400'}>
                {captureProgress[1]}/{WIN_CAPTURE_TURNS}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Right: Controls & End Turn */}
      <div className="flex items-center gap-2">
        {/* Camera Quick Controls */}
        <div className="flex items-center bg-slate-950/80 rounded-lg border border-slate-800 p-0.5 text-slate-400">
          <button
            onClick={() => onRotateCamera(Math.PI / 8)}
            title="Rotate Left"
            className="p-1.5 hover:text-slate-100 hover:bg-slate-800 rounded transition"
          >
            <Compass className="w-4 h-4" />
          </button>
          <button
            onClick={() => onZoomCamera(-3)}
            title="Zoom In"
            className="p-1.5 hover:text-slate-100 hover:bg-slate-800 rounded transition"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => onZoomCamera(3)}
            title="Zoom Out"
            className="p-1.5 hover:text-slate-100 hover:bg-slate-800 rounded transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={onResetCamera}
            title="Reset Camera"
            className="p-1.5 hover:text-slate-100 hover:bg-slate-800 rounded transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Fog of War Toggle */}
        <button
          onClick={onToggleSpectatorFog}
          title={isSpectatorFog ? 'Spectator Mode (All Visible)' : 'Fog of War Active'}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition ${
            isSpectatorFog
              ? 'bg-amber-950/60 border-amber-500/50 text-amber-300'
              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{isSpectatorFog ? 'Spectator Vision' : 'Fog of War'}</span>
        </button>

        {/* Tactical Log */}
        <button
          onClick={onToggleLog}
          title="Battle Log"
          className="p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition"
        >
          <ScrollText className="w-4 h-4" />
        </button>

        {/* Rules Modal */}
        <button
          onClick={onToggleRules}
          title="Intel & Rules"
          className="p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* End Turn Button (During Battle) */}
        {phase === 'BATTLE' && !winner && (
          <button
            onClick={onEndTurn}
            className="px-3.5 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider font-['Rajdhani'] text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 active:scale-95 shadow-md shadow-amber-900/40 border border-amber-400/40 transition"
          >
            End Turn
          </button>
        )}
      </div>
    </header>
  );
};
