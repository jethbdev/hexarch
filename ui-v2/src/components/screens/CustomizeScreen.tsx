import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Palette,
  Layers,
  Music,
  Check,
  Lock,
  Sparkles,
  Play,
  Volume2,
  Shield,
  Eye,
  Flame,
  Award,
} from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { CustomizationItem } from '../../types';
import { CUSTOMIZATION_DATA } from '../../data/mockData';

export interface CustomizeScreenProps {
  onEquipItem?: (item: CustomizationItem) => void;
}

export const CustomizeScreen: React.FC<CustomizeScreenProps> = ({ onEquipItem }) => {
  const [activeTab, setActiveTab] = useState<'board' | 'camo' | 'banner' | 'soundtrack'>('board');
  const [items, setItems] = useState<CustomizationItem[]>(CUSTOMIZATION_DATA);
  const [selectedId, setSelectedId] = useState<string>('custom-board-1');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const tabs = [
    { id: 'board' as const, label: 'HEX BOARD ARENAS', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'camo' as const, label: 'HULL CAMO & DECALS', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'banner' as const, label: 'TITLES & BANNERS', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'soundtrack' as const, label: 'BATTLE SOUNDTRACKS', icon: <Music className="w-3.5 h-3.5" /> },
  ];

  const filteredItems = items.filter((item) => item.type === activeTab);
  const selectedItem = items.find((item) => item.id === selectedId) || filteredItems[0] || items[0];

  const handleEquip = (targetItem: CustomizationItem) => {
    soundEngine.playCta();
    setItems((prev) =>
      prev.map((item) => {
        if (item.type === targetItem.type) {
          return { ...item, isEquipped: item.id === targetItem.id };
        }
        return item;
      })
    );
    if (onEquipItem) onEquipItem(targetItem);
  };

  const handleToggleAudioPreview = () => {
    soundEngine.playClick();
    setIsPlayingAudio(!isPlayingAudio);
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header & Category Selection */}
      <div className="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
              CUSTOMIZATION VAULT // LOADOUT MATRIX
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
            HEX ARENA SKINS, HULL CAMO ALLOYS, BATTLE THEMES & BANNERS
          </p>
        </div>

        {/* Tab Group */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#131B27] p-1.5 rounded-full border border-[#2B3B52] shadow-inner max-w-full overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id);
                const first = items.find((i) => i.type === tab.id);
                if (first) setSelectedId(first.id);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Customization Viewport */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Items Catalog Grid */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[750px] overflow-y-auto pr-1 custom-scrollbar">
          {filteredItems.map((item) => {
            const isSelected = item.id === selectedItem.id;
            return (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedId(item.id);
                }}
                className={`
                  p-4 flex flex-col justify-between cursor-pointer
                  clip-diagonal-tr border-2 transition-all duration-150 min-h-[140px]
                  ${
                    isSelected
                      ? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)]'
                      : 'bg-[#E8ECF0] text-[#1A2332] border-[#CBD5E1] hover:bg-white hover:border-[#4DD9FF]'
                  }
                `}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="px-2 py-0.5 text-[9px] font-tech font-extrabold uppercase rounded border"
                      style={{
                        color: item.previewColor,
                        borderColor: item.previewColor,
                        backgroundColor: isSelected ? `${item.previewColor}15` : '#1A2332',
                      }}
                    >
                      {item.rarity.toUpperCase()}
                    </span>

                    {item.isEquipped && (
                      <span className="px-2 py-0.5 bg-[#10b981]/20 text-[#10b981] border border-[#10b981] text-[9px] font-tech font-extrabold uppercase rounded flex items-center gap-1">
                        <Check className="w-2.5 h-2.5" /> EQUIPPED
                      </span>
                    )}
                  </div>

                  <h4
                    className={`font-display font-extrabold text-base uppercase tracking-wide leading-tight ${
                      isSelected ? 'text-[#4DD9FF]' : 'text-[#1A2332]'
                    }`}
                  >
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-normal mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-300/30 flex items-center justify-between">
                  <span className="text-[10px] font-tech font-bold text-slate-400 uppercase">
                    {item.metaInfo || 'UNLOCKED'}
                  </span>
                  <div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: item.previewColor, boxShadow: `0 0 8px ${item.previewColor}` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Live Interactive Arena / Customization Preview */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-[0_16px_36px_rgba(13,20,31,0.2)] flex flex-col justify-between min-h-[460px]">
            <div>
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1A2332]/10 pb-4">
                <div>
                  <span
                    className="px-2.5 py-0.5 text-xs font-display font-black uppercase clip-chamfer-sm border"
                    style={{
                      backgroundColor: '#131B27',
                      color: selectedItem.previewColor,
                      borderColor: selectedItem.previewColor,
                    }}
                  >
                    {selectedItem.rarity.toUpperCase()} {selectedItem.type.toUpperCase()}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black font-display uppercase text-[#1A2332] mt-1">
                    {selectedItem.name}
                  </h3>
                </div>

                <HudButton
                  variant={selectedItem.isEquipped ? 'ghost' : 'cta'}
                  size="md"
                  glow={!selectedItem.isEquipped && selectedItem.isUnlocked}
                  disabled={!selectedItem.isUnlocked}
                  onClick={() => handleEquip(selectedItem)}
                  leftIcon={selectedItem.isEquipped ? <Check className="w-4 h-4 text-[#10b981]" /> : undefined}
                >
                  {selectedItem.isEquipped
                    ? 'CURRENTLY EQUIPPED'
                    : selectedItem.isUnlocked
                    ? 'EQUIP CUSTOMIZATION'
                    : `REQUISITION (${selectedItem.cost} NANITES)`}
                </HudButton>
              </div>

              {/* Interactive Visual Stage */}
              <div className="my-5 relative w-full h-56 bg-[#131B27] rounded border-2 border-[#2B3B52] overflow-hidden flex items-center justify-center shadow-inner">
                {/* Visualizer Grid / Background Effect */}
                <div
                  className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))]"
                  style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, ${selectedItem.previewColor}30, transparent 70%)`,
                  }}
                />

                {/* Simulated Hex Grid Overlay for Boards */}
                {selectedItem.type === 'board' && (
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="grid grid-cols-5 gap-2 scale-110">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-10 h-10 clip-chamfer-sm border flex items-center justify-center transition-all duration-300 hover:scale-110"
                          style={{
                            borderColor: selectedItem.previewColor,
                            backgroundColor: i === 7 ? `${selectedItem.previewColor}40` : 'rgba(26, 35, 50, 0.6)',
                            boxShadow: i === 7 ? `0 0 16px ${selectedItem.previewColor}` : 'none',
                          }}
                        >
                          <span className="text-[9px] font-tech text-slate-400">
                            {i === 7 ? 'HQ' : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                    <span className="mt-3 text-[11px] font-tech font-bold uppercase tracking-wider text-slate-300">
                      HEX BOARD LIVE TELEMETRY SIMULATOR
                    </span>
                  </div>
                )}

                {/* Audio Preview Stage */}
                {selectedItem.type === 'soundtrack' && (
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <button
                      onClick={handleToggleAudioPreview}
                      className="w-16 h-16 rounded-full bg-[#1A2332] border-2 border-[#4DD9FF] flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(77,217,255,0.5)] hover:scale-110 transition-transform"
                    >
                      {isPlayingAudio ? (
                        <Volume2 className="w-8 h-8 text-[#4DD9FF] animate-pulse" />
                      ) : (
                        <Play className="w-8 h-8 text-[#4DD9FF] translate-x-0.5" />
                      )}
                    </button>
                    <span className="text-xs font-tech font-bold uppercase tracking-widest text-[#4DD9FF]">
                      {isPlayingAudio ? 'PREVIEWING BATTLE TRACK...' : 'CLICK TO AUDITION TRACK'}
                    </span>
                  </div>
                )}

                {/* Camo / Banner Preview Stage */}
                {(selectedItem.type === 'camo' || selectedItem.type === 'banner') && (
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div
                      className="w-32 h-20 border-2 clip-diagonal-dual flex items-center justify-center shadow-lg"
                      style={{
                        borderColor: selectedItem.previewColor,
                        backgroundColor: '#1A2332',
                        boxShadow: `0 0 20px ${selectedItem.previewColor}40`,
                      }}
                    >
                      <Sparkles className="w-8 h-8" style={{ color: selectedItem.previewColor }} />
                    </div>
                    <span className="text-xs font-display font-bold uppercase text-slate-200 mt-2">
                      {selectedItem.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 font-normal leading-relaxed">
                {selectedItem.description}
              </p>
            </div>

            {/* Bottom Status Bar */}
            <div className="mt-4 pt-3 border-t border-[#1A2332]/10 flex items-center justify-between text-xs font-tech">
              <span className="text-slate-500 uppercase">
                CATEGORY: {selectedItem.type.toUpperCase()}
              </span>
              <span className="text-[#0284C7] font-bold uppercase">
                STATUS: {selectedItem.isEquipped ? 'ACTIVE' : 'READY TO DEPLOY'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
