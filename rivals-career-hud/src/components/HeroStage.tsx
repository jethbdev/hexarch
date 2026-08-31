import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Shield, Sparkles, Swords, User, Activity } from 'lucide-react';

interface HeroStageProps {
  currentHero?: string;
  onSelectHero?: (heroName: string) => void;
}

const HEROES_LIST = [
  { name: 'Bruce Banner / Hulk', role: 'VANGUARD', difficulty: '★★☆', health: 650, mobility: '★★★', primary: 'Gamma Smash' },
  { name: 'Iron Man', role: 'DUELIST', difficulty: '★☆☆', health: 250, mobility: '★★★★', primary: 'Repulsor Blast' },
  { name: 'Spider-Man', role: 'DUELIST', difficulty: '★★★', health: 250, mobility: '★★★★★', primary: 'Web-Shooter' },
  { name: 'Doctor Strange', role: 'VANGUARD', difficulty: '★★☆', health: 600, mobility: '★★☆', primary: 'Daggers of Denak' },
  { name: 'Luna Snow', role: 'STRATEGIST', difficulty: '★★☆', health: 250, mobility: '★★★', primary: 'Light & Dark Ice' },
];

export const HeroStage: React.FC<HeroStageProps> = ({
  currentHero = 'Hulk',
  onSelectHero,
}) => {
  const [showPedestalInfo, setShowPedestalInfo] = useState(false);
  const [selectedHeroIndex, setSelectedHeroIndex] = useState(0);

  const hero = HEROES_LIST[selectedHeroIndex];

  return (
    <div className="relative w-full h-full min-h-[440px] flex items-center justify-center select-none overflow-hidden">
      {/* Background Graphic Elements & Fractures */}
      {/* White comic fracture / lightning shards */}
      <div
        className="absolute top-0 bottom-0 left-0 w-16 pointer-events-none opacity-90 z-10"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.4) 0%, transparent 70%)',
        }}
      />

      {/* Comic Angular Slash Lines & Decals matching screenshot */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        viewBox="0 0 500 700"
        preserveAspectRatio="none"
      >
        {/* Jagged white comic crack lines on the left edge of green stage */}
        <polyline
          points="20,0 45,60 30,120 70,190 40,260 85,340 50,420 90,520 60,620 100,700"
          stroke="#ffffff"
          strokeWidth="3.5"
          fill="none"
          strokeLinejoin="miter"
          strokeMiterlimit="4"
          className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
        />
        <polyline
          points="45,60 80,85 60,110"
          stroke="#ffffff"
          strokeWidth="2.5"
          fill="none"
        />
        <polyline
          points="70,190 120,210 95,240"
          stroke="#ffffff"
          strokeWidth="2.5"
          fill="none"
        />
        <polyline
          points="85,340 135,360 110,385"
          stroke="#ffffff"
          strokeWidth="2.5"
          fill="none"
        />
        <polyline
          points="90,520 140,545 125,570"
          stroke="#ffffff"
          strokeWidth="2.5"
          fill="none"
        />

        {/* Angular White Decal Shards in background */}
        <polygon
          points="20,180 35,160 55,210 25,225"
          fill="#ffffff"
          opacity="0.9"
        />
        <polygon
          points="60,370 75,350 90,390 70,405"
          fill="#ffffff"
          opacity="0.9"
        />
        <polygon
          points="130,580 150,555 165,600 140,615"
          fill="#ffffff"
          opacity="0.9"
        />
      </svg>

      {/* Hero Showcase Pedestal & Comic Ground Shadow */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-end pb-8">
        {/* Comic Hero Stand Ground Shadow */}
        <div className="relative flex flex-col items-center">
          {/* Main Elliptical Ground Shadow matching screenshot position */}
          <div
            className="w-72 sm:w-96 h-16 bg-[#09291b]/70 rounded-full blur-md"
            style={{ transform: 'rotate(-3deg)' }}
          />

          {/* Pedestal Stage Ring */}
          <div
            className="absolute -top-4 w-64 sm:w-80 h-10 border border-emerald-400/30 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            <div className="w-48 sm:w-60 h-6 border border-emerald-300/20 rounded-full" />
          </div>
        </div>

        {/* Interactive Hero Showcase Overlay Controls */}
        <div className="absolute top-8 right-6 z-20 flex flex-col items-end gap-2">
          <button
            id="pedestal-info-toggle"
            onClick={() => setShowPedestalInfo(!showPedestalInfo)}
            className="px-3 py-1.5 bg-[#12231c]/90 hover:bg-[#1a382c] border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider font-hud flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
            style={{ transform: 'skewX(-10deg)' }}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{showPedestalInfo ? 'Hide Hero Stats' : 'Hero Showcase'}</span>
          </button>

          {/* Quick Hero Selector Pills */}
          {showPedestalInfo && (
            <div
              className="bg-[#0b1a13]/95 border border-emerald-500/40 p-3 shadow-2xl backdrop-blur-md max-w-xs flex flex-col gap-2.5 animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between border-b border-emerald-500/30 pb-1.5">
                <span className="text-xs font-black uppercase text-emerald-400 font-hud tracking-wide">
                  Showcase Hero
                </span>
                <span className="text-[10px] text-emerald-300/70 font-mono">
                  {hero.role}
                </span>
              </div>

              {/* Hero Selector Buttons */}
              <div className="grid grid-cols-2 gap-1.5">
                {HEROES_LIST.map((h, i) => (
                  <button
                    key={h.name}
                    onClick={() => {
                      setSelectedHeroIndex(i);
                      if (onSelectHero) onSelectHero(h.name);
                    }}
                    className={`px-2 py-1 text-left text-[11px] font-bold font-hud truncate transition-colors ${
                      selectedHeroIndex === i
                        ? 'bg-emerald-500 text-black'
                        : 'bg-[#142d20] text-emerald-200 hover:bg-[#1e4431]'
                    }`}
                  >
                    {h.name}
                  </button>
                ))}
              </div>

              {/* Hero Attributes */}
              <div className="bg-[#07130d] p-2 text-[11px] font-mono text-emerald-300/90 flex flex-col gap-1 border border-emerald-500/20">
                <div className="flex justify-between">
                  <span>Health:</span>
                  <span className="font-bold text-white">{hero.health} HP</span>
                </div>
                <div className="flex justify-between">
                  <span>Primary:</span>
                  <span className="font-bold text-emerald-400">{hero.primary}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mobility:</span>
                  <span className="text-emerald-400">{hero.mobility}</span>
                </div>
                <div className="flex justify-between">
                  <span>Difficulty:</span>
                  <span className="text-yellow-400">{hero.difficulty}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Ambient Stage Comic Decal in Center */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center opacity-30 pointer-events-none">
          <Zap className="w-32 h-32 text-emerald-300 animate-pulse" />
          <span className="text-xs font-black uppercase text-emerald-200 font-hud tracking-[0.3em] mt-2">
            HERO SHOWCASE STAGE
          </span>
        </div>
      </div>
    </div>
  );
};
