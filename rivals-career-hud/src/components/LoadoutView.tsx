import React, { useState } from 'react';
import { CombatVehicle, PlayerLoadout, VehicleType, ItemRarity, VehicleSkin } from '../types';
import { INITIAL_VEHICLES, getVehicleById } from '../data/loadoutData';
import {
  Shield,
  Zap,
  Waves,
  Crosshair,
  Award,
  Check,
  Flame,
  RotateCw,
  Eye,
  Play,
  Cpu,
  Target,
  Sparkles,
  ChevronRight,
  Sliders,
  Layers,
  Palette,
  CheckCircle2,
  Box,
} from 'lucide-react';

interface LoadoutViewProps {
  loadout: PlayerLoadout;
  onUpdateLoadout: (updates: Partial<PlayerLoadout>) => void;
  onOpenShop: () => void;
  onOpenCommanders: () => void;
}

export const LoadoutView: React.FC<LoadoutViewProps> = ({
  loadout,
  onUpdateLoadout,
  onOpenShop,
  onOpenCommanders,
}) => {
  const [activeTypeTab, setActiveTypeTab] = useState<'ALL' | VehicleType>('ALL');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    loadout.equippedLandVehicleId || INITIAL_VEHICLES[0].id
  );
  const [vehicles, setVehicles] = useState<CombatVehicle[]>(INITIAL_VEHICLES);
  const [selectedSkinId, setSelectedSkinId] = useState<string>('');
  const [testFiring, setTestFiring] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(25);
  const [activeSubTab, setActiveSubTab] = useState<'STATS_SKILLS' | 'SKINS_WORKSHOP' | 'HARDPOINTS'>('STATS_SKILLS');
  const [notification, setNotification] = useState<string | null>(null);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  const currentSkin =
    selectedVehicle.availableSkins?.find((s) => s.id === (selectedSkinId || selectedVehicle.equippedSkinId)) ||
    selectedVehicle.availableSkins?.[0] || {
      id: 'default',
      name: 'Standard Camo',
      rarity: 'STANDARD' as ItemRarity,
      colorHex: selectedVehicle.colorHex,
      accentHex: selectedVehicle.accentHex,
      unlocked: true,
    };

  const filteredVehicles =
    activeTypeTab === 'ALL'
      ? vehicles
      : vehicles.filter((v) => v.type === activeTypeTab);

  const isVehicleEquipped = (vehicle: CombatVehicle) => {
    if (vehicle.type === 'LAND') return loadout.equippedLandVehicleId === vehicle.id;
    if (vehicle.type === 'SEA') return loadout.equippedSeaVehicleId === vehicle.id;
    if (vehicle.type === 'AMPHIBIOUS') return loadout.equippedAmphibiousVehicleId === vehicle.id;
    return false;
  };

  const handleSelectVehicle = (v: CombatVehicle) => {
    setSelectedVehicleId(v.id);
    setSelectedSkinId(v.equippedSkinId || v.availableSkins?.[0]?.id || '');
  };

  const handleEquipVehicleToLoadout = (vehicle: CombatVehicle) => {
    if (vehicle.type === 'LAND') {
      onUpdateLoadout({ equippedLandVehicleId: vehicle.id, activeDeployType: 'LAND' });
    } else if (vehicle.type === 'SEA') {
      onUpdateLoadout({ equippedSeaVehicleId: vehicle.id, activeDeployType: 'SEA' });
    } else if (vehicle.type === 'AMPHIBIOUS') {
      onUpdateLoadout({ equippedAmphibiousVehicleId: vehicle.id, activeDeployType: 'AMPHIBIOUS' });
    }

    setNotification(`EQUIPPED [${vehicle.name}] TO ACTIVE FLEET DEPLOYMENT!`);
    setTimeout(() => setNotification(null), 2500);
  };

  const handleEquipSkin = (skin: VehicleSkin) => {
    setSelectedSkinId(skin.id);
    setVehicles((prev) =>
      prev.map((v) => (v.id === selectedVehicle.id ? { ...v, equippedSkinId: skin.id } : v))
    );
    setNotification(`SKIN EQUIPPED: [${skin.name}] ON ${selectedVehicle.name}`);
    setTimeout(() => setNotification(null), 2500);
  };

  const handleTriggerTestFire = () => {
    setTestFiring(true);
    setTimeout(() => setTestFiring(false), 1200);
  };

  const getRarityBadge = (rarity: ItemRarity) => {
    switch (rarity) {
      case 'MYTHIC':
        return { label: 'MYTHIC', color: 'border-purple-400 bg-purple-500/20 text-purple-300' };
      case 'LEGENDARY':
        return { label: 'LEGENDARY', color: 'border-amber-400 bg-amber-500/20 text-amber-300' };
      case 'EPIC':
        return { label: 'EPIC', color: 'border-indigo-400 bg-indigo-500/20 text-indigo-300' };
      case 'RARE':
        return { label: 'RARE', color: 'border-cyan-400 bg-cyan-500/20 text-cyan-300' };
      default:
        return { label: 'STANDARD', color: 'border-slate-500 bg-slate-500/20 text-slate-300' };
    }
  };

  const getTypeInfo = (type: VehicleType) => {
    switch (type) {
      case 'LAND':
        return { label: 'LAND TANK', color: 'text-orange-400 border-orange-500/50 bg-orange-500/10', icon: <Shield className="w-3 h-3" /> };
      case 'SEA':
        return { label: 'SEA WARSHIP', color: 'text-sky-400 border-sky-500/50 bg-sky-500/10', icon: <Waves className="w-3 h-3" /> };
      case 'AMPHIBIOUS':
        return { label: 'AMPHIBIOUS CRAFT', color: 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10', icon: <Zap className="w-3 h-3" /> };
    }
  };

  const typeInfo = getTypeInfo(selectedVehicle.type);
  const rarityInfo = getRarityBadge(selectedVehicle.rarity);

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between overflow-y-auto px-4 sm:px-6 py-2.5 select-none">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-[#0c1422]/60 via-transparent to-transparent pointer-events-none" />

      {/* Top Header & Domain Selector Strip */}
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-2 border-b border-[#1b2638] pb-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-400 flex items-center justify-center text-black font-black font-hud text-sm shadow-[0_0_12px_rgba(6,182,212,0.6)]">
            <Crosshair className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black italic tracking-wide text-white font-hud uppercase">
              FLEET ARSENAL & LOADOUT
            </h2>
            <span className="text-[10px] font-mono text-cyan-400">
              ALL VEHICLES AVAILABLE ◈ CUSTOMIZE SKINS ◈ INSPECT COMBAT SKILLS & ACTIVE ABILITIES
            </span>
          </div>
        </div>

        {/* Domain Filter Buttons (Valorant-Style Arsenal Categories) */}
        <div className="flex items-center gap-1.5 bg-[#090e18] p-1 border border-[#1e2a3c]">
          {(['ALL', 'LAND', 'SEA', 'AMPHIBIOUS'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setActiveTypeTab(type)}
              className={`px-3 py-1 text-xs font-hud font-bold uppercase transition-all cursor-pointer ${
                activeTypeTab === type
                  ? 'bg-cyan-400 text-black shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                  : 'text-slate-400 hover:text-white hover:bg-[#151f2e]'
              }`}
            >
              {type === 'ALL' ? 'ALL VEHICLES (9)' : `${type} DOMAIN`}
            </button>
          ))}
        </div>
      </div>

      {notification && (
        <div className="relative z-20 mb-2 px-3 py-1.5 bg-cyan-500/20 border border-cyan-400 text-cyan-300 text-xs font-mono font-bold flex items-center justify-between animate-in fade-in">
          <span>{notification}</span>
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
        </div>
      )}

      {/* MAIN TWO-COLUMN LOADOUT INTERFACE */}
      <div className="relative z-10 grid grid-cols-12 gap-4 flex-1 min-h-0 items-stretch mb-2">
        {/* LEFT COLUMN: VEHICLE SELECTION MATRIX (VALORANT ARSENAL GRID) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 min-h-0">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-[#1a2538] pb-1">
            <span className="text-amber-400 font-bold uppercase">SELECT COMBAT CHASSIS</span>
            <span>{filteredVehicles.length} UNITS READY</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-[300px]">
            {filteredVehicles.map((vehicle) => {
              const isSelected = selectedVehicle.id === vehicle.id;
              const isEquipped = isVehicleEquipped(vehicle);
              const vType = getTypeInfo(vehicle.type);

              return (
                <button
                  key={vehicle.id}
                  onClick={() => handleSelectVehicle(vehicle)}
                  className={`w-full p-2.5 text-left transition-all cursor-pointer border relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#17253b] to-[#0f1a2a] border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'bg-[#0b101c] border-[#1c283a] hover:bg-[#121a28] hover:border-slate-500'
                  }`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                  }}
                >
                  {/* Active Selection Accent Bar */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-cyan-400 shadow-[0_0_10px_#06b6d4]" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={`px-1.5 py-0.2 text-[9px] font-mono font-bold uppercase border ${vType.color}`}>
                          {vType.label}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400">
                          {vehicle.codename}
                        </span>
                      </div>

                      <div className="text-xs sm:text-sm font-hud font-black text-white uppercase tracking-wide">
                        {vehicle.name}
                      </div>
                    </div>

                    {isEquipped && (
                      <span className="px-2 py-0.5 bg-emerald-500 text-black text-[9px] font-black font-hud uppercase tracking-wider flex items-center gap-1">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                        <span>EQUIPPED</span>
                      </span>
                    )}
                  </div>

                  {/* Quick Vehicle Specs */}
                  <div className="grid grid-cols-4 gap-1 mt-2 pt-2 border-t border-[#172233] text-[10px] font-mono text-slate-300">
                    <div>
                      <span className="text-slate-500 text-[8px] block">FIREPOWER</span>
                      <span className="font-bold text-rose-400">{vehicle.stats.firepower}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[8px] block">ARMOR</span>
                      <span className="font-bold text-amber-400">{vehicle.stats.armor}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[8px] block">SPEED</span>
                      <span className="font-bold text-emerald-400">{vehicle.stats.speed}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[8px] block">AP COST</span>
                      <span className="font-bold text-cyan-400">{vehicle.stats.apCost} AP</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: 3D HOLOGRAPHIC CHASSIS PREVIEW + STATS / SKINS / ABILITIES */}
        <div className="col-span-12 lg:col-span-8 flex flex-col justify-between gap-3 min-h-0">
          {/* 3D Holographic Stage / Vehicle Showcase */}
          <div
            className="bg-gradient-to-b from-[#131f32] via-[#0d1624] to-[#070c14] border border-[#22354c] p-4 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[260px]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
            }}
          >
            {/* Background Atmosphere & Glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-700"
              style={{ backgroundColor: currentSkin.colorHex }}
            />

            {/* Top Vehicle Info Bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-[#1e2d42] pb-2">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-[10px] font-hud font-black uppercase border ${typeInfo.color}`}>
                  {typeInfo.label}
                </span>
                <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${rarityInfo.color}`}>
                  {rarityInfo.label}
                </span>
                <span className="text-xs font-mono text-cyan-400">
                  {selectedVehicle.role}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setRotationAngle((prev) => (prev + 45) % 360)}
                  className="p-1 bg-[#162233] hover:bg-[#203048] border border-[#2b3d56] text-slate-300 text-xs font-mono flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>ROTATE 3D</span>
                </button>
              </div>
            </div>

            {/* Center 3D Isometric Hologram Chassis Model */}
            <div className="relative z-10 flex flex-col items-center justify-center my-3">
              {/* Rotating Holographic Pedestal Grid */}
              <div className="relative w-64 h-36 flex items-center justify-center">
                {/* Hologram Rings */}
                <div
                  className="absolute inset-0 rounded-full border border-cyan-500/30 animate-pulse pointer-events-none"
                  style={{
                    transform: 'rotateX(65deg) scale(1.3)',
                    boxShadow: `0 0 40px ${currentSkin.colorHex}44`,
                  }}
                />
                <div
                  className="absolute inset-4 rounded-full border border-dashed border-cyan-400/40 pointer-events-none animate-spin"
                  style={{
                    transform: 'rotateX(65deg) scale(1.1)',
                    animationDuration: '20s',
                  }}
                />

                {/* 3D Chassis Representation */}
                <div
                  className={`relative flex items-center justify-center transition-all duration-500 ${
                    testFiring ? 'scale-110 brightness-150' : 'hover:scale-105'
                  }`}
                  style={{
                    transform: `perspective(600px) rotateY(${rotationAngle}deg)`,
                  }}
                >
                  <div
                    className="w-40 h-24 sm:w-48 sm:h-28 flex flex-col items-center justify-center text-white border-2 shadow-2xl relative"
                    style={{
                      backgroundColor: `${currentSkin.colorHex}22`,
                      borderColor: currentSkin.accentHex,
                      clipPath: 'polygon(15% 0%, 85% 0%, 100% 30%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 30%)',
                      boxShadow: `0 0 35px ${currentSkin.colorHex}66`,
                    }}
                  >
                    {selectedVehicle.type === 'LAND' ? (
                      <Shield className="w-12 h-12 text-white" />
                    ) : selectedVehicle.type === 'SEA' ? (
                      <Waves className="w-12 h-12 text-white" />
                    ) : (
                      <Zap className="w-12 h-12 text-white" />
                    )}

                    <span className="text-[11px] font-hud font-black uppercase tracking-wider text-white mt-1">
                      {selectedVehicle.codename}
                    </span>

                    {/* Turret Hardpoint Indicator */}
                    <div
                      className="absolute -top-3 px-2 py-0.5 text-[8px] font-mono font-bold text-black uppercase"
                      style={{ backgroundColor: currentSkin.accentHex }}
                    >
                      {currentSkin.name}
                    </div>
                  </div>

                  {/* Firing Particle FX */}
                  {testFiring && (
                    <div className="absolute -top-6 -right-6 flex items-center gap-1 text-amber-400 font-hud font-black text-xs animate-ping">
                      <Flame className="w-6 h-6 fill-amber-400" />
                      <span>SALVO FIRED!</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center mt-2">
                <h3 className="text-lg sm:text-xl font-black italic uppercase font-hud text-white tracking-wide">
                  {selectedVehicle.name}
                </h3>
                <p className="text-xs text-slate-300 font-mono mt-0.5 line-clamp-1">
                  "{selectedVehicle.description}"
                </p>
              </div>
            </div>

            {/* Bottom Actions & Equip Button on 3D Stage */}
            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-[#1b2a3f]">
              <button
                onClick={handleTriggerTestFire}
                className="px-3 py-1.5 bg-[#172336] hover:bg-[#22334d] border border-cyan-500/60 text-cyan-300 font-hud font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5"
              >
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>TEST FIRE WEAPONS</span>
              </button>

              <button
                onClick={() => handleEquipVehicleToLoadout(selectedVehicle)}
                className={`px-5 py-2 font-hud font-black italic text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                  isVehicleEquipped(selectedVehicle)
                    ? 'bg-emerald-500 text-black shadow-[0_0_15px_#10b981]'
                    : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:brightness-110 shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <span style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-1.5">
                  {isVehicleEquipped(selectedVehicle) ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>CURRENTLY EQUIPPED</span>
                    </>
                  ) : (
                    <>
                      <Crosshair className="w-4 h-4" />
                      <span>EQUIP TO ACTIVE FLEET</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* LOWER SECTION: TABS FOR STATS & SKILLS / SKINS WORKSHOP / HARDPOINTS */}
          <div className="bg-[#0b101a] border border-[#1f2b3e] p-3 flex flex-col justify-between">
            {/* Sub-Tab Switcher */}
            <div className="flex items-center justify-between border-b border-[#1a2538] pb-1.5 mb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveSubTab('STATS_SKILLS')}
                  className={`px-3 py-1 text-xs font-hud font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeSubTab === 'STATS_SKILLS'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>STATS & ACTIVE ABILITY</span>
                </button>

                <button
                  onClick={() => setActiveSubTab('SKINS_WORKSHOP')}
                  className={`px-3 py-1 text-xs font-hud font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeSubTab === 'SKINS_WORKSHOP'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>SKIN CUSTOMIZATION ({selectedVehicle.availableSkins?.length || 1})</span>
                </button>

                <button
                  onClick={() => setActiveSubTab('HARDPOINTS')}
                  className={`px-3 py-1 text-xs font-hud font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeSubTab === 'HARDPOINTS'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-400'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>HARDPOINTS</span>
                </button>
              </div>
            </div>

            {/* TAB CONTENT 1: STATS & ACTIVE VEHICLE ABILITY */}
            {activeSubTab === 'STATS_SKILLS' && (
              <div className="grid grid-cols-12 gap-3">
                {/* Stats Sliders */}
                <div className="col-span-12 sm:col-span-6 space-y-1.5 font-mono text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span className="text-slate-400">FIREPOWER</span>
                      <span className="text-rose-400 font-bold">{selectedVehicle.stats.firepower} / 100</span>
                    </div>
                    <div className="w-full h-2 bg-[#121927] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-rose-500 to-amber-500"
                        style={{ width: `${selectedVehicle.stats.firepower}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span className="text-slate-400">ARMOR PROTECTION</span>
                      <span className="text-amber-400 font-bold">{selectedVehicle.stats.armor} / 100</span>
                    </div>
                    <div className="w-full h-2 bg-[#121927] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-yellow-400"
                        style={{ width: `${selectedVehicle.stats.armor}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span className="text-slate-400">SPEED & MOBILITY</span>
                      <span className="text-emerald-400 font-bold">{selectedVehicle.stats.speed} / 100</span>
                    </div>
                    <div className="w-full h-2 bg-[#121927] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                        style={{ width: `${selectedVehicle.stats.speed}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span className="text-slate-400">OPERATIONAL RANGE</span>
                      <span className="text-cyan-400 font-bold">{selectedVehicle.stats.range} / 100</span>
                    </div>
                    <div className="w-full h-2 bg-[#121927] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-400"
                        style={{ width: `${selectedVehicle.stats.range}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Active Ability Showcase Card */}
                <div className="col-span-12 sm:col-span-6 bg-[#121a28] p-2.5 border border-cyan-500/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="px-2 py-0.5 bg-cyan-400 text-black text-[9px] font-black font-hud uppercase">
                        VEHICLE ACTIVE ABILITY
                      </span>
                      <span className="text-xs font-mono text-amber-400 font-bold">
                        COST: {selectedVehicle.specialAbility.apCost || 1} AP
                      </span>
                    </div>

                    <h4 className="text-sm font-hud font-black text-white uppercase tracking-wide">
                      {selectedVehicle.specialAbility.name}
                    </h4>

                    <p className="text-[11px] text-slate-300 font-mono mt-1 leading-relaxed">
                      {selectedVehicle.specialAbility.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-[#1e2d42] mt-2">
                    <span>COOLDOWN: {selectedVehicle.specialAbility.cooldown}</span>
                    <span className="text-cyan-400">STATUS: COMBAT READY</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: VALORANT-STYLE SKIN WORKSHOP */}
            {activeSubTab === 'SKINS_WORKSHOP' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {selectedVehicle.availableSkins?.map((skin) => {
                  const isSkinActive = (selectedSkinId || selectedVehicle.equippedSkinId) === skin.id;
                  const skinRarity = getRarityBadge(skin.rarity);

                  return (
                    <button
                      key={skin.id}
                      onClick={() => handleEquipSkin(skin)}
                      className={`p-2 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSkinActive
                          ? 'bg-[#18263a] border-amber-400 shadow-[0_0_12px_rgba(245,197,24,0.4)]'
                          : 'bg-[#0e1420] border-[#1f2b3e] hover:bg-[#141d2c]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div
                          className="w-5 h-5 rounded-full border"
                          style={{ backgroundColor: skin.colorHex, borderColor: skin.accentHex }}
                        />
                        <span className={`px-1.5 py-0.2 text-[8px] font-mono font-bold uppercase border ${skinRarity.color}`}>
                          {skinRarity.label}
                        </span>
                      </div>

                      <div className="text-xs font-hud font-bold text-white truncate">
                        {skin.name}
                      </div>

                      <div className="flex items-center justify-between mt-1.5 pt-1 border-t border-[#1a2538] text-[9px] font-mono">
                        {isSkinActive ? (
                          <span className="text-amber-400 font-bold flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" /> EQUIPPED
                          </span>
                        ) : (
                          <span className="text-slate-400">CLICK TO EQUIP</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* TAB CONTENT 3: HARDPOINTS & MODULAR WEAPONS */}
            {activeSubTab === 'HARDPOINTS' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="bg-[#121927] p-2 border border-[#202f45]">
                  <span className="text-[9px] text-cyan-400 block font-bold">PRIMARY TURRET</span>
                  <span className="text-white text-[11px] font-hud font-bold line-clamp-1">
                    {selectedVehicle.defaultWeapons.primaryTurret}
                  </span>
                </div>

                <div className="bg-[#121927] p-2 border border-[#202f45]">
                  <span className="text-[9px] text-amber-400 block font-bold">SECONDARY SYSTEM</span>
                  <span className="text-white text-[11px] font-hud font-bold line-clamp-1">
                    {selectedVehicle.defaultWeapons.secondarySystem}
                  </span>
                </div>

                <div className="bg-[#121927] p-2 border border-[#202f45]">
                  <span className="text-[9px] text-emerald-400 block font-bold">HULL PLATING</span>
                  <span className="text-white text-[11px] font-hud font-bold line-clamp-1">
                    {selectedVehicle.defaultWeapons.hullPlating}
                  </span>
                </div>

                <div className="bg-[#121927] p-2 border border-[#202f45]">
                  <span className="text-[9px] text-purple-400 block font-bold">PROPULSION CORE</span>
                  <span className="text-white text-[11px] font-hud font-bold line-clamp-1">
                    {selectedVehicle.defaultWeapons.engineMod}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
