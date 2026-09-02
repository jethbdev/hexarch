import React, { useState, useRef, useCallback } from 'react';
import { ThreeViewer } from './components/ThreeViewer';
import { SceneConfig, DEFAULT_SCENE_CONFIG, ViewerRef } from './types';
import { UNIT_REGISTRY, getUnitsByFaction, getUnitById, Faction } from './units/unitRegistry';
import { 
  RotateCw, 
  Grid, 
  Camera, 
  Download, 
  Compass, 
  Shield, 
  Flame, 
  Zap, 
  Sun, 
  Moon
} from 'lucide-react';

export default function App() {
  const [activeFaction, setActiveFaction] = useState<Faction>('aegis');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('aegis-vanguard');
  const [config, setConfig] = useState<SceneConfig>(DEFAULT_SCENE_CONFIG);
  const [stats, setStats] = useState({ fps: 60, triangles: 0, drawCalls: 0 });
  const viewerRef = useRef<ViewerRef>(null);

  const factionUnits = getUnitsByFaction(activeFaction);
  const currentUnit = getUnitById(selectedUnitId) || factionUnits[0];

  const handleSelectFaction = useCallback((faction: Faction) => {
    setActiveFaction(faction);
    setSelectedUnitId((currentId) => {
      // Extract unit suffix (e.g. "aegis-breaker" -> "breaker")
      const suffix = currentId.replace(/^(aegis|void)-/, '');
      const counterpartId = `${faction}-${suffix}`;
      const targetUnit = getUnitById(counterpartId);
      if (targetUnit) {
        return counterpartId;
      }
      const units = getUnitsByFaction(faction);
      return units.length > 0 ? units[0].id : currentId;
    });
  }, []);

  const handleSelectUnit = useCallback((unitId: string) => {
    setSelectedUnitId(unitId);
  }, []);

  const handleToggleGrid = useCallback(() => {
    setConfig(prev => ({ ...prev, showGrid: !prev.showGrid }));
  }, []);

  const handleToggleAutoRotate = useCallback(() => {
    setConfig(prev => ({ ...prev, autoRotate: !prev.autoRotate }));
  }, []);

  const handleToggleBackdrop = useCallback(() => {
    setConfig(prev => ({
      ...prev,
      backgroundColor: prev.backgroundColor === '#FFFFFF' ? '#090d16' : '#FFFFFF',
    }));
  }, []);

  const handleResetHeroCamera = useCallback(() => {
    viewerRef.current?.setHeroCamera();
  }, []);

  const handleCaptureScreenshot = useCallback(() => {
    viewerRef.current?.captureScreenshot(`${selectedUnitId}-45deg-hero.png`);
  }, []);

  const handleExportGLTF = useCallback(() => {
    viewerRef.current?.exportGLTF(selectedUnitId);
  }, []);

  const isWhiteBg = config.backgroundColor === '#FFFFFF';
  const isAegis = activeFaction === 'aegis';

  return (
    <div className={`relative w-screen h-screen overflow-hidden flex flex-col font-sans select-none ${
      isWhiteBg ? 'bg-white text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Top Navigation & Faction Header */}
      <header className={`h-14 border-b backdrop-blur-xl px-4 flex items-center justify-between z-30 shrink-0 gap-3 ${
        isWhiteBg 
          ? 'bg-white/90 border-slate-200 text-slate-900' 
          : 'bg-slate-900/90 border-slate-800 text-slate-100'
      }`}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex items-center gap-2 shrink-0">
            <span className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-sm ${
              isAegis ? 'bg-cyan-500 shadow-cyan-500' : 'bg-purple-500 shadow-purple-500'
            }`} />
            <span className="text-xs font-extrabold tracking-widest uppercase hidden sm:inline">
              HEXARCH DEV STUDIO
            </span>
          </div>

          {/* Faction Switcher Tabs */}
          <div className={`flex items-center gap-1 p-0.5 rounded-xl border shrink-0 ${
            isWhiteBg ? 'bg-slate-100 border-slate-200' : 'bg-slate-950 border-slate-800'
          }`}>
            <button
              onClick={() => handleSelectFaction('aegis')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeFaction === 'aegis'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Aegis Vanguard</span>
            </button>

            <button
              onClick={() => handleSelectFaction('void')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                activeFaction === 'void'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Void Dominion</span>
            </button>
          </div>

          {/* Unit Selector Pills for All 11 Units in Current Faction */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {factionUnits.map((u) => (
              <button
                key={u.id}
                onClick={() => handleSelectUnit(u.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition border shrink-0 ${
                  selectedUnitId === u.id
                    ? isAegis
                      ? 'bg-cyan-500/15 border-cyan-500 text-cyan-600 dark:text-cyan-400 shadow-sm'
                      : 'bg-purple-500/15 border-purple-500 text-purple-600 dark:text-purple-400 shadow-sm'
                    : isWhiteBg
                      ? 'border-slate-200 text-slate-500 hover:bg-slate-100'
                      : 'border-slate-800 text-slate-400 hover:bg-slate-900'
                }`}
              >
                {u.name}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport Control Bar */}
        <div className={`flex items-center gap-1.5 p-1 rounded-xl border shrink-0 ${
          isWhiteBg 
            ? 'bg-slate-100/90 border-slate-200 shadow-sm' 
            : 'bg-slate-950/80 border-slate-800'
        }`}>
          <button
            onClick={handleResetHeroCamera}
            title="Reset to 45° Hero Angle"
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-800 transition flex items-center gap-1.5"
          >
            <Compass className={`w-3.5 h-3.5 ${isAegis ? 'text-cyan-500' : 'text-purple-500'}`} />
            <span className="hidden md:inline">45° Hero View</span>
          </button>

          <button
            onClick={handleToggleBackdrop}
            title="Toggle Backdrop (Pure White #FFFFFF vs Studio Dark)"
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-800 transition flex items-center gap-1.5"
          >
            {isWhiteBg ? <Moon className="w-3.5 h-3.5 text-slate-600" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span className="hidden md:inline">{isWhiteBg ? 'Pure White' : 'Studio Dark'}</span>
          </button>

          <button
            onClick={handleToggleAutoRotate}
            title="Toggle Auto Rotation"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              config.autoRotate 
                ? (isAegis ? 'bg-cyan-500 text-slate-950 shadow-sm' : 'bg-purple-600 text-white shadow-sm') 
                : 'hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${config.autoRotate ? 'animate-spin' : ''}`} />
            <span className="hidden lg:inline">Orbit</span>
          </button>

          <button
            onClick={handleToggleGrid}
            title="Toggle Grid Ground"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
              config.showGrid 
                ? (isAegis ? 'bg-cyan-500 text-slate-950 shadow-sm' : 'bg-purple-600 text-white shadow-sm') 
                : 'hover:bg-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Grid</span>
          </button>

          <div className="w-[1px] h-4 bg-slate-300 dark:bg-slate-800 mx-0.5" />

          <button
            onClick={handleCaptureScreenshot}
            title="Capture Isolated Screenshot"
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            <Camera className={`w-3.5 h-3.5 ${isAegis ? 'text-cyan-600 dark:text-cyan-400' : 'text-purple-600 dark:text-purple-400'}`} />
          </button>

          <button
            onClick={handleExportGLTF}
            title="Export 3D Model (GLB)"
            className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            <Download className={`w-3.5 h-3.5 ${isAegis ? 'text-cyan-600 dark:text-cyan-400' : 'text-purple-600 dark:text-purple-400'}`} />
          </button>
        </div>
      </header>

      {/* Main 3D Viewport */}
      <main className="relative flex-1 w-full h-[calc(100vh-56px)] overflow-hidden">
        <ThreeViewer 
          ref={viewerRef} 
          config={config} 
          selectedUnitId={selectedUnitId}
          onStatsUpdate={setStats}
        />

        {/* Top-Left Unit Identifier Overlay */}
        <div className="absolute top-4 left-4 pointer-events-none z-10 flex flex-col gap-2">
          <div className={`px-4 py-3 rounded-2xl border shadow-xl backdrop-blur-md flex flex-col gap-1 max-w-sm ${
            isWhiteBg 
              ? 'bg-white/85 border-slate-200/90 text-slate-900 shadow-slate-200/50' 
              : 'bg-slate-900/85 border-slate-800/90 text-slate-100 shadow-black/50'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-[10px] uppercase font-mono font-bold tracking-wider ${
                isAegis ? 'text-cyan-600 dark:text-cyan-400' : 'text-purple-600 dark:text-purple-400'
              }`}>
                {isAegis ? 'AEGIS VANGUARD (P1)' : 'VOID DOMINION (P2)'} • {currentUnit.tier}
              </span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-bold ${
                isAegis 
                  ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' 
                  : 'bg-purple-500/10 text-purple-600 dark:text-purple-400'
              }`}>
                {currentUnit.role.toUpperCase()}
              </span>
            </div>
            <h1 className="text-base font-extrabold tracking-tight">
              {currentUnit.name} {currentUnit.classType}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {currentUnit.description}
            </p>
          </div>
        </div>

        {/* Floating Tuning Panel (Bottom-Left) */}
        <div className="absolute bottom-4 left-4 z-20">
          <div className={`p-3 rounded-2xl border shadow-xl backdrop-blur-md flex items-center gap-4 ${
            isWhiteBg 
              ? 'bg-white/90 border-slate-200 text-slate-800' 
              : 'bg-slate-900/90 border-slate-800 text-slate-200'
          }`}>
            <div className="flex items-center gap-2">
              <Zap className={`w-4 h-4 animate-pulse ${isAegis ? 'text-cyan-500' : 'text-purple-500'}`} />
              <span className="text-xs font-semibold">Crystal Core Flux</span>
            </div>
            <input 
              type="range" 
              min="0.2" 
              max="2.5" 
              step="0.05"
              value={config.energyFlux}
              onChange={(e) => setConfig(prev => ({ ...prev, energyFlux: parseFloat(e.target.value) }))}
              className={`w-28 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer ${
                isAegis ? 'accent-cyan-500' : 'accent-purple-600'
              }`}
            />
            <span className={`text-xs font-mono font-bold w-8 ${
              isAegis ? 'text-cyan-500' : 'text-purple-500'
            }`}>
              {config.energyFlux.toFixed(2)}x
            </span>
          </div>
        </div>

        {/* Bottom Performance Stats HUD */}
        <div className={`absolute bottom-4 right-4 pointer-events-none z-10 flex items-center gap-3 px-3.5 py-1.5 rounded-xl border text-[11px] font-mono backdrop-blur-md ${
          isWhiteBg 
            ? 'bg-white/85 border-slate-200 text-slate-600' 
            : 'bg-slate-900/85 border-slate-800 text-slate-400'
        }`}>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-semibold">{stats.fps} FPS</span>
          </div>
          <span className="opacity-40">|</span>
          <span>Tris: {stats.triangles.toLocaleString()}</span>
          <span className="opacity-40">|</span>
          <span>Draws: {stats.drawCalls}</span>
        </div>
      </main>
    </div>
  );
}
