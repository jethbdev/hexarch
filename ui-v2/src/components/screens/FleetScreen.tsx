import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Crosshair,
  Zap,
  Gauge,
  Cpu,
  Layers,
  ChevronRight,
  Sparkles,
  Radio,
  Lock,
  Check,
  Eye,
  Palette,
  Music,
  MapPin,
  Smile,
  Anchor,
  Compass,
} from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { FilterTabs } from '../common/FilterTabs';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { FleetUnit, CustomizationItem } from '../../types';
import { FLEET_UNITS_DATA, CUSTOMIZATION_DATA } from '../../data/mockData';

export interface FleetScreenProps {
  onSelectUnit?: (unit: FleetUnit) => void;
}

export const FleetScreen: React.FC<FleetScreenProps> = ({ onSelectUnit }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedUnitIndex, setSelectedUnitIndex] = useState<number>(0);
  const [activeViewMode, setActiveViewMode] = useState<'spotlight' | 'customize'>('spotlight');
  const [activeCustoCategory, setActiveCustoCategory] = useState<'camo' | 'board' | 'soundtrack'>('camo');
  const [customItems, setCustomItems] = useState<CustomizationItem[]>(CUSTOMIZATION_DATA);

  const tabs = [
    { key: 'all', label: 'ALL UNITS' },
    { key: 'sea', label: 'NAVAL SURFACE' },
    { key: 'land', label: 'ARMORED LAND' },
    { key: 'amphibious', label: 'AMPHIBIOUS' },
  ];

  const filteredUnits = FLEET_UNITS_DATA.filter((u) =>
    activeFilter === 'all' ? true : (u.category || 'sea').toLowerCase() === activeFilter.toLowerCase()
  );

  const selectedUnit = filteredUnits[selectedUnitIndex] || filteredUnits[0] || FLEET_UNITS_DATA[0];

  const handleEquipItem = (id: string, type: 'board' | 'camo' | 'banner' | 'soundtrack' | 'emote') => {
    soundEngine.playClick();
    setCustomItems((prev) =>
      prev.map((item) => {
        if (item.type === type) {
          return { ...item, isEquipped: item.id === id };
        }
        return item;
      })
    );
  };

  const filteredCustoItems = customItems.filter((i) => i.type === activeCustoCategory);

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white">
              COMBAT ARMORY
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5">
            {FLEET_UNITS_DATA.length} LAND & NAVAL UNITS REGISTERED TO COMMAND
          </p>
        </div>

        {/* View Mode Toggle: Spotlight Specs vs Drydock & Camo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#E8ECF0] dark:bg-[#0E1522] p-1 border-2 border-[#94A3B8] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm">
            <button
              onClick={() => {
                soundEngine.playClick();
                setActiveViewMode('spotlight');
              }}
              className={`px-3.5 py-1 text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeViewMode === 'spotlight'
                  ? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'
              }`}
            >
              COMBAT SPECS
            </button>
            <button
              onClick={() => {
                soundEngine.playClick();
                setActiveViewMode('customize');
              }}
              className={`px-3.5 py-1 text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeViewMode === 'customize'
                  ? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>DRYDOCK & CAMO</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs Bar */}
      <div className="relative z-20 mb-6">
        <FilterTabs
          tabs={tabs}
          active={activeFilter}
          onChange={(k) => {
            setActiveFilter(k);
            setSelectedUnitIndex(0);
          }}
        />
      </div>

      {/* Main Two-Column Split Layout */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* Left Column: Hero Spotlight Card */}
        <div className="lg:col-span-5 flex flex-col">
          <AnimatePresence mode="wait">
            {activeViewMode === 'spotlight' ? (
              <motion.div
                key="spotlight"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col gap-4"
              >
                {/* Spotlight Header */}
                <div className="border-b border-[#1A2332]/15 dark:border-white/10 pb-3">
                  <span className="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest block mb-1">
                    // UNIT SPOTLIGHT
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black font-display uppercase italic text-[#1A2332] dark:text-white leading-none">
                    {selectedUnit.name}
                  </h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-display font-black uppercase clip-chamfer-sm border ${
                        selectedUnit.category === 'land'
                          ? 'border-[#10B981] text-[#10B981] bg-[#10B981]/15'
                          : selectedUnit.category === 'amphibious'
                          ? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/15'
                          : 'border-[#0284C7] text-[#0284C7] bg-[#0284C7]/15'
                      }`}
                    >
                      {(selectedUnit.category || 'SEA').toUpperCase()}
                    </span>
                    <span className="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase">
                      {selectedUnit.role} • {selectedUnit.designation}
                    </span>
                  </div>
                </div>

                {/* 3D Holographic Pedestal Viewport */}
                <div className="relative w-full h-44 bg-[#DFE5EC] dark:bg-[#080D15] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-md flex items-center justify-center overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-speed-lines opacity-25 pointer-events-none" />

                  {/* Rotating Rings & Platform */}
                  <div className="absolute bottom-2 w-48 h-10 flex items-center justify-center pointer-events-none">
                    <div className="w-44 h-10 rounded-full border border-[#0284C7]/40 dark:border-[#4DD9FF]/40 transform -rotate-x-70 shadow-sm" />
                    <div className="absolute w-28 h-6 rounded-full border border-[#0284C7]/60 dark:border-[#4DD9FF]/60 transform -rotate-x-70" />
                  </div>

                  {/* Unit Centerpiece */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-[#131B27] border-2 border-[#4DD9FF] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(77,217,255,0.4)]">
                      <span className="font-display font-black text-3xl text-[#4DD9FF]">
                        {selectedUnit.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Combat Specs Matrix with Color-Coded Progress Bars */}
                <div className="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm space-y-2.5 shadow-sm">
                  {/* Hull Integrity (Green) */}
                  <div className="flex items-center justify-between text-xs font-tech">
                    <span className="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase">HULL INTEGRITY</span>
                    <div className="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3">
                      <div
                        className="h-full bg-[#10B981]"
                        style={{ width: `${Math.min(100, (selectedUnit.stats.hullHealth / 400) * 100)}%` }}
                      />
                    </div>
                    <span className="font-display font-black text-sm text-[#10B981] w-16 text-right">
                      {selectedUnit.stats.hullHealth} HP
                    </span>
                  </div>

                  {/* Propulsion Speed (Cyan) */}
                  <div className="flex items-center justify-between text-xs font-tech">
                    <span className="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase">PROPULSION SPEED</span>
                    <div className="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3">
                      <div
                        className="h-full bg-[#0284C7] dark:bg-[#4DD9FF]"
                        style={{ width: `${(selectedUnit.stats.mobility / 6) * 100}%` }}
                      />
                    </div>
                    <span className="font-display font-black text-sm text-[#0284C7] dark:text-[#4DD9FF] w-16 text-right">
                      {selectedUnit.stats.mobility} HEX
                    </span>
                  </div>

                  {/* Firing Range (Gold) */}
                  <div className="flex items-center justify-between text-xs font-tech">
                    <span className="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase">FIRING RANGE</span>
                    <div className="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3">
                      <div
                        className="h-full bg-[#F59E0B]"
                        style={{ width: `${(selectedUnit.stats.range / 6) * 100}%` }}
                      />
                    </div>
                    <span className="font-display font-black text-sm text-[#F59E0B] w-16 text-right">
                      {selectedUnit.stats.range} HEX
                    </span>
                  </div>

                  {/* Armament Atk (Red) */}
                  <div className="flex items-center justify-between text-xs font-tech">
                    <span className="font-bold text-slate-600 dark:text-slate-300 w-32 uppercase">ARMAMENT ATK</span>
                    <div className="flex-1 h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-full overflow-hidden mx-3">
                      <div
                        className="h-full bg-[#EF4444]"
                        style={{ width: `${selectedUnit.stats.firepower}%` }}
                      />
                    </div>
                    <span className="font-display font-black text-sm text-[#EF4444] w-16 text-right">
                      {selectedUnit.stats.firepower} ATK
                    </span>
                  </div>
                </div>

                {/* Tactical Engagement Ability */}
                <div className="p-3.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#F59E0B]" />
                      <span className="font-display font-black text-sm uppercase text-[#1A2332] dark:text-white">
                        {selectedUnit.specialAbility.name}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 bg-[#0284C7]/10 text-[#0284C7] dark:text-[#4DD9FF] border border-[#0284C7]/40 dark:border-[#4DD9FF]/40 text-[9px] font-tech font-bold uppercase rounded">
                      TACTICAL SKILL
                    </span>
                  </div>
                  <p className="text-xs font-tech text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                    {selectedUnit.specialAbility.desc}
                  </p>
                </div>

                {/* Inspect Drydock & Camouflage CTA */}
                <HudButton
                  variant="cta"
                  size="md"
                  glow
                  onClick={() => setActiveViewMode('customize')}
                  leftIcon={<Palette className="w-4 h-4" />}
                  className="w-full mt-auto"
                >
                  INSPECT DRYDOCK & CAMOUFLAGE
                </HudButton>
              </motion.div>
            ) : (
              /* Customization Mode Panel */
              <motion.div
                key="customize"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-5 sm:p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-[0_16px_36px_rgba(0,0,0,0.3)] flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border-b border-[#1A2332]/15 dark:border-white/10 pb-3">
                  <div>
                    <h3 className="font-display font-black text-lg uppercase italic text-[#1A2332] dark:text-white">
                      DRYDOCK & CAMOUFLAGE // {activeCustoCategory.toUpperCase()}
                    </h3>
                    <p className="text-xs font-tech text-slate-600 dark:text-slate-300">
                      EQUIP POLYMER CAMOS, CYBER ARENAS & SOUNDTRACKS
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 bg-[#DFE5EC] dark:bg-[#131C2A] p-1 border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm">
                    {(['camo', 'board', 'soundtrack'] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          soundEngine.playClick();
                          setActiveCustoCategory(cat);
                        }}
                        className={`px-2.5 py-1 text-[10px] font-display font-bold uppercase transition-all cursor-pointer ${
                          activeCustoCategory === cat
                            ? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF]'
                            : 'text-slate-600 dark:text-slate-300 hover:text-[#1A2332] dark:hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
                  {filteredCustoItems.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 bg-white dark:bg-[#131C2A] border clip-chamfer-sm flex items-center justify-between gap-3 shadow-sm ${
                        item.isEquipped
                          ? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.3)]'
                          : 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full border border-slate-400 shrink-0"
                          style={{ background: item.previewColor }}
                        />
                        <div>
                          <h4 className="font-display font-bold text-xs uppercase text-[#1A2332] dark:text-white">
                            {item.name}
                          </h4>
                          <p className="text-[11px] font-tech text-slate-500 dark:text-slate-400 line-clamp-1">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleEquipItem(item.id, item.type)}
                        className={`px-3 py-1 text-xs font-display font-black uppercase clip-chamfer-sm cursor-pointer shrink-0 transition-all ${
                          item.isEquipped
                            ? 'bg-[#CBD5E1] dark:bg-[#1E2B3E] text-slate-600 dark:text-slate-300 border border-slate-400 dark:border-slate-600'
                            : 'bg-[#0284C7] dark:bg-[#4DD9FF] hover:bg-[#38BDF8] text-white dark:text-[#060A10] border border-[#0284C7] dark:border-[#4DD9FF]'
                        }`}
                      >
                        {item.isEquipped ? 'ACTIVE' : 'EQUIP'}
                      </button>
                    </div>
                  ))}
                </div>

                <HudButton
                  variant="outline"
                  size="md"
                  onClick={() => setActiveViewMode('spotlight')}
                  className="w-full mt-auto"
                >
                  ‹ RETURN TO COMBAT SPECS
                </HudButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Vessel / Frame Roster Grid */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#CBD5E1] dark:border-[#1E2B3E]">
            <span className="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white tracking-wider">
              // FLEET REGISTRY
            </span>
            <span className="font-tech font-bold text-xs text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider">
              {filteredUnits.length} VESSELS IN THEATER
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[640px] overflow-y-auto custom-scrollbar pr-1">
            {filteredUnits.map((unit, idx) => {
              const isSelected = selectedUnit.id === unit.id;
              const cat = (unit.category || 'sea').toLowerCase();

              return (
                <motion.button
                  key={unit.id}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedUnitIndex(idx);
                    if (onSelectUnit) onSelectUnit(unit);
                  }}
                  className={`
                    relative flex flex-col justify-between p-3.5 min-h-[210px] text-left cursor-pointer transition-all duration-200
                    bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr shadow-[0_4px_12px_rgba(0,0,0,0.2)]
                    ${
                      isSelected
                        ? 'border-[#0284C7] dark:border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)] bg-white dark:bg-[#121A28]'
                        : 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#0284C7] dark:hover:border-[#4DD9FF] hover:bg-white dark:hover:bg-[#121A28]'
                    }
                  `}
                >
                  {/* Selected Active Corner Tag */}
                  {isSelected && (
                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-[#060A10] text-[9px] font-display font-black uppercase clip-chamfer-sm shadow-md">
                      SELECTED
                    </div>
                  )}

                  {/* Top Bar: Category Tag & Range Badge */}
                  <div className="flex items-center justify-between z-10">
                    <span
                      className={`px-2 py-0.5 text-[9px] font-display font-black uppercase clip-chamfer-sm border ${
                        cat === 'land'
                          ? 'border-[#10B981] text-[#10B981] bg-[#10B981]/15'
                          : cat === 'amphibious'
                          ? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/15'
                          : 'border-[#0284C7] dark:border-[#4DD9FF] text-[#0284C7] dark:text-[#4DD9FF] bg-[#0284C7]/15'
                      }`}
                    >
                      {cat.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 bg-[#CBD5E1] dark:bg-[#1E2B3E] text-[#1A2332] dark:text-white border border-slate-300 dark:border-slate-700 text-[9px] font-tech font-bold uppercase rounded">
                      {unit.stats.range} RNG
                    </span>
                  </div>

                  {/* Center Canvas Stage with Pedestal Ellipse */}
                  <div className="relative flex-1 flex flex-col items-center justify-center my-3">
                    <div className="absolute bottom-2 w-28 h-6 rounded-full border border-slate-400/40 dark:border-slate-600/40 transform -rotate-x-70 shadow-sm" />
                    <div
                      className={`w-14 h-14 rounded-xl border flex items-center justify-center font-display font-black text-xl transition-transform ${
                        isSelected
                          ? 'border-[#0284C7] dark:border-[#4DD9FF] text-[#0284C7] dark:text-[#4DD9FF] bg-white dark:bg-[#182333] scale-110 shadow-[0_0_12px_rgba(77,217,255,0.3)]'
                          : 'border-[#CBD5E1] dark:border-[#1E2B3E] text-slate-600 dark:text-slate-400 bg-[#DFE5EC] dark:bg-[#131C2A]'
                      }`}
                    >
                      {unit.name.charAt(0)}
                    </div>
                  </div>

                  {/* Bottom Footer Strip */}
                  <div className="pt-2 border-t border-[#CBD5E1] dark:border-[#1E2B3E] z-10 flex flex-col gap-0.5">
                    <h4
                      className={`font-display font-black text-sm uppercase italic truncate ${
                        isSelected ? 'text-[#0284C7] dark:text-[#4DD9FF]' : 'text-[#1A2332] dark:text-white'
                      }`}
                    >
                      {unit.name}
                    </h4>
                    <div className="flex items-center justify-between text-[10px] font-tech">
                      <span className="text-slate-500 dark:text-slate-400 font-bold uppercase truncate max-w-[100px]">
                        {unit.role}
                      </span>
                      <span className="font-display font-black text-[#10B981]">
                        {unit.stats.hullHealth} HP
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
