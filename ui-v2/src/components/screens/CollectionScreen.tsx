import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Trophy, Crosshair, Award, Zap, ChevronRight, User } from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { HeroModel, PlayerProfile } from '../../types';

export interface CollectionScreenProps {
  heroes: HeroModel[];
  player: PlayerProfile;
  activeHeroIndex: number;
  onHeroChange: (index: number) => void;
}

export const CollectionScreen: React.FC<CollectionScreenProps> = ({
  heroes,
  player,
  activeHeroIndex,
  onHeroChange,
}) => {
  const [selectedTab, setSelectedTab] = useState<'heroes' | 'achievements' | 'badges'>('heroes');
  const selectedHero = heroes[activeHeroIndex] || heroes[0];

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
              OPERATOR ARMORY // VAULT ARCHIVE
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
            COMBAT FRAME READINESS & SKIN PROTOCOLS
          </p>
        </div>

        {/* Armory Category Pills */}
        <div className="flex items-center gap-2 bg-[#131B27] p-1.5 rounded-full border border-[#2B3B52]">
          {[
            { id: 'heroes' as const, label: 'OPERATORS (3)' },
            { id: 'achievements' as const, label: 'MASTERY TIERS' },
            { id: 'badges' as const, label: 'EMBLEMS' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setSelectedTab(tab.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all cursor-pointer ${
                selectedTab === tab.id
                  ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Armory Viewport */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Operator List & Selection */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="text-xs font-display font-bold uppercase tracking-wider text-slate-600">
            SELECT ACTIVE OPERATOR FRAME
          </span>

          <div className="flex flex-col gap-2.5">
            {heroes.map((hero, idx) => {
              const isSelected = idx === activeHeroIndex;
              return (
                <motion.div
                  key={hero.id}
                  whileHover={{ scale: 1.015, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundEngine.playClick();
                    onHeroChange(idx);
                  }}
                  className={`
                    p-3.5 flex items-center justify-between cursor-pointer
                    clip-diagonal-tr border-2 transition-all duration-150
                    ${
                      isSelected
                        ? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.4)]'
                        : 'bg-[#E8ECF0] text-[#1A2332] border-[#CBD5E1] hover:bg-white hover:border-[#4DD9FF]'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1A2332] border border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center text-xs font-bold text-[#4DD9FF]">
                      0{idx + 1}
                    </div>

                    <div>
                      <h4
                        className={`font-display font-extrabold text-sm uppercase tracking-wide leading-tight ${
                          isSelected ? 'text-[#4DD9FF]' : 'text-[#1A2332]'
                        }`}
                      >
                        {hero.name}
                      </h4>
                      <p className="text-[11px] font-tech font-bold text-slate-400">
                        {hero.skinName}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="px-2 py-0.5 bg-[#1A2332] text-[#4DD9FF] text-[9px] font-tech font-bold uppercase rounded border border-[#4DD9FF]/30">
                      {hero.role}
                    </span>
                    <div className="text-[10px] font-tech text-slate-400 mt-1">
                      RATING // {hero.combatRating}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Player Stats Panel */}
          <DiagonalPanel
            variant="silver"
            cut="chamfer_md"
            title="OPERATOR TELEMETRY"
            className="mt-2"
          >
            <div className="grid grid-cols-2 gap-2 text-xs font-tech">
              <div className="p-2 bg-[#CBD5E1] rounded">
                <span className="text-slate-500 uppercase block text-[10px]">TOTAL MATCHES</span>
                <span className="text-base font-extrabold text-[#1A2332]">1,428</span>
              </div>
              <div className="p-2 bg-[#CBD5E1] rounded">
                <span className="text-slate-500 uppercase block text-[10px]">WIN RATE</span>
                <span className="text-base font-extrabold text-[#0284C7]">{player.winRate}%</span>
              </div>
              <div className="p-2 bg-[#CBD5E1] rounded">
                <span className="text-slate-500 uppercase block text-[10px]">MVP BADGES</span>
                <span className="text-base font-extrabold text-[#1A2332]">312</span>
              </div>
              <div className="p-2 bg-[#CBD5E1] rounded">
                <span className="text-slate-500 uppercase block text-[10px]">ASPIRANT SYNC</span>
                <span className="text-base font-extrabold text-[#0284C7]">MAX</span>
              </div>
            </div>
          </DiagonalPanel>
        </div>

        {/* Right Column: Active Operator Inspection & Ability Matrix */}
        <div className="lg:col-span-8">
          <div className="p-5 sm:p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-[0_16px_36px_rgba(13,20,31,0.2)]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1A2332]/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] text-xs font-display font-extrabold uppercase clip-chamfer-sm">
                    {selectedHero.skinSeries}
                  </span>
                  <span className="text-xs font-tech font-bold text-slate-500 uppercase">
                    ROLE // {selectedHero.role}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-display uppercase text-[#1A2332] mt-1">
                  {selectedHero.skinName}
                </h3>
              </div>

              <HudButton
                variant="cta"
                size="md"
                glow
                onClick={() => {
                  soundEngine.playCta();
                }}
              >
                EQUIP PROTOCOL
              </HudButton>
            </div>

            {/* Tactical Quote */}
            <div className="my-4 p-3 bg-[#131B27] text-slate-200 border-l-4 border-[#4DD9FF] clip-chamfer-sm">
              <p className="text-xs font-tech italic">"{selectedHero.quote}"</p>
            </div>

            {/* Abilities Grid */}
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#1A2332] mb-2.5">
              NANITE ABILITY MATRIX
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedHero.abilities.map((ability, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white border border-[#CBD5E1] clip-chamfer-sm hover:border-[#4DD9FF] transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 bg-[#1A2332] text-[#4DD9FF] text-[10px] font-tech font-bold uppercase rounded">
                      {ability.type}
                    </span>
                    <span className="text-xs font-display font-bold uppercase text-[#1A2332]">
                      {ability.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-normal leading-relaxed">
                    {ability.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
