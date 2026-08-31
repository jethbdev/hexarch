import React from 'react';
import { Shield, Zap, Waves, Crosshair, Anchor, Skull, Flame, Sparkles } from 'lucide-react';

interface HeroCharacterGraphicProps {
  commanderId?: string;
  name: string;
  specialty?: string;
  colorHex: string;
  accentHex?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isEnemy?: boolean;
  className?: string;
}

export const HeroCharacterGraphic: React.FC<HeroCharacterGraphicProps> = ({
  commanderId = '',
  name,
  specialty = 'SEA_SUPREMACY',
  colorHex,
  accentHex = '#38bdf8',
  size = 'lg',
  isEnemy = false,
  className = '',
}) => {
  const isDouglas = commanderId.includes('douglas') || name.toUpperCase().includes('DOUGLAS') || specialty === 'SEA_SUPREMACY';
  const isBoris = commanderId.includes('boris') || name.toUpperCase().includes('BORIS') || specialty === 'LAND_FORTRESS';
  const isZephyr = commanderId.includes('mirage') || commanderId.includes('zephyr') || name.toUpperCase().includes('ZEPHYR') || specialty === 'AMPHIBIOUS_BLITZ';

  // Size configurations
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48 sm:w-56 sm:h-56',
  };

  const themeColor = isEnemy ? '#ff0055' : isDouglas ? '#00f5ff' : isBoris ? '#f97316' : '#10b981';
  const secondaryColor = isEnemy ? '#990033' : isDouglas ? '#0369a1' : isBoris ? '#c2410c' : '#047857';

  return (
    <div
      className={`relative flex items-center justify-center select-none overflow-hidden ${sizeClasses[size]} ${className}`}
      style={{
        filter: `drop-shadow(0 0 20px ${themeColor}66)`,
      }}
    >
      {/* Background Comic Energy Burst */}
      <div
        className="absolute inset-0 rounded-2xl opacity-40 animate-pulse"
        style={{
          background: `radial-gradient(circle, ${themeColor} 0%, transparent 70%)`,
        }}
      />

      {/* SVG Detailed Character Silhouette & Comic Cybernetic Art */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-bg-${commanderId || name}`} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={themeColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={secondaryColor} stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`grad-glow-${commanderId || name}`} x1="100" y1="0" x2="100" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="60%" stopColor={themeColor} stopOpacity="0.6" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
          </linearGradient>
          <filter id={`glow-${commanderId || name}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Comic Shield Frame */}
        <polygon
          points="100,10 185,45 170,165 100,195 30,165 15,45"
          fill={`url(#grad-bg-${commanderId || name})`}
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Speedline Geometrics */}
        <line x1="20" y1="50" x2="180" y2="50" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="100" y1="10" x2="100" y2="195" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.2" />
        <polygon points="100,20 175,50 160,155 100,185 40,155 25,50" fill="#0b1322" fillOpacity="0.85" />

        {/* Character Specific Iconic Illustration */}
        {isEnemy ? (
          // Hostile AI Overlord / Shadow Warlord
          <g filter={`url(#glow-${commanderId || name})`}>
            {/* Menacing Obsidian Spiked Helmet */}
            <path
              d="M100 35 L140 70 L135 125 L100 155 L65 125 L60 70 Z"
              fill="#18040d"
              stroke="#ff0055"
              strokeWidth="3"
            />
            {/* Glowing Crimson Dual Slit Visor */}
            <polygon points="75,80 125,80 120,95 80,95" fill="#ff0055" />
            <line x1="72" y1="87" x2="128" y2="87" stroke="#ffffff" strokeWidth="2" />
            {/* Spiked Shoulder Armor */}
            <polygon points="40,110 65,115 50,150 25,130" fill="#2d0a19" stroke="#ff0055" strokeWidth="2" />
            <polygon points="160,110 135,115 150,150 175,130" fill="#2d0a19" stroke="#ff0055" strokeWidth="2" />
            {/* Skull Crest */}
            <circle cx="100" cy="118" r="8" fill="#ff0055" />
            <rect x="96" y="126" width="8" height="6" fill="#ff0055" />
          </g>
        ) : isDouglas ? (
          // Admiral Douglas - Abyssal Deep Commander
          <g filter={`url(#glow-${commanderId || name})`}>
            {/* Naval Officer Cap with Golden Anchor */}
            <polygon points="60,60 140,60 150,45 50,45" fill="#0c2340" stroke="#00f5ff" strokeWidth="2" />
            <polygon points="50,45 150,45 135,32 65,32" fill="#ffe600" stroke="#000" strokeWidth="1.5" />
            {/* Golden Anchor Insignia */}
            <circle cx="100" cy="40" r="4" fill="#000" />
            <path d="M96 42 L104 42 M100 38 L100 48 M94 46 Q100 52 106 46" stroke="#000" strokeWidth="1.5" fill="none" />
            {/* High-Tech Tactical Eyepatch & Visor */}
            <path d="M70 65 L130 65 L125 110 L100 135 L75 110 Z" fill="#071322" stroke="#00f5ff" strokeWidth="2.5" />
            {/* Cyan Cybernetic Monocle Target HUD */}
            <circle cx="115" cy="85" r="10" fill="#00f5ff" fillOpacity="0.4" stroke="#00f5ff" strokeWidth="2" />
            <circle cx="115" cy="85" r="4" fill="#ffffff" />
            <line x1="100" y1="85" x2="130" y2="85" stroke="#00f5ff" strokeWidth="1.5" />
            {/* Heavy Trench Collar & Epaulets */}
            <polygon points="40,115 75,100 65,155 30,140" fill="#0f2b48" stroke="#00f5ff" strokeWidth="2" />
            <polygon points="160,115 125,100 135,155 170,140" fill="#0f2b48" stroke="#00f5ff" strokeWidth="2" />
          </g>
        ) : isBoris ? (
          // General Boris - Titan Fortress Mech
          <g filter={`url(#glow-${commanderId || name})`}>
            {/* Heavy Ballistic Battle Helmet */}
            <polygon points="55,40 145,40 155,90 140,130 100,145 60,130 45,90" fill="#261005" stroke="#f97316" strokeWidth="3" />
            {/* Heavy Visor Grid */}
            <rect x="70" y="75" width="60" height="15" rx="3" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
            <line x1="85" y1="75" x2="85" y2="90" stroke="#261005" strokeWidth="2" />
            <line x1="100" y1="75" x2="100" y2="90" stroke="#261005" strokeWidth="2" />
            <line x1="115" y1="75" x2="115" y2="90" stroke="#261005" strokeWidth="2" />
            {/* Titan Spall Shoulders */}
            <polygon points="25,110 60,105 50,160 15,145" fill="#431407" stroke="#f97316" strokeWidth="2.5" />
            <polygon points="175,110 140,105 150,160 185,145" fill="#431407" stroke="#f97316" strokeWidth="2.5" />
            {/* Heavy Chestplate Emblem */}
            <polygon points="75,130 125,130 100,165" fill="#f97316" stroke="#ffffff" strokeWidth="1.5" />
          </g>
        ) : (
          // Mirage Zephyr - Agile Hover Skimmer
          <g filter={`url(#glow-${commanderId || name})`}>
            {/* Aerodynamic Ninja Cyber-Cowl */}
            <polygon points="100,30 145,55 135,115 100,145 65,115 55,55" fill="#042018" stroke="#10b981" strokeWidth="2.5" />
            {/* Streamlined Emerald Visor Wave */}
            <path d="M70 70 Q100 85 130 70 Q100 95 70 70" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
            {/* High-Tech Antenna Wings */}
            <line x1="60" y1="50" x2="35" y2="25" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <line x1="140" y1="50" x2="165" y2="25" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            {/* Sleek Mantle */}
            <polygon points="35,115 70,110 55,160 25,145" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
            <polygon points="165,115 130,110 145,160 175,145" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
          </g>
        )}

        {/* Bottom Comic Tag / Faction Crest */}
        <polygon points="70,175 130,175 120,192 80,192" fill="#ffe600" stroke="#000" strokeWidth="1.5" />
        <text
          x="100"
          y="188"
          textAnchor="middle"
          fontSize="10"
          fontWeight="900"
          fontFamily="'Barlow Condensed', sans-serif"
          fill="#000000"
          letterSpacing="1"
        >
          {isEnemy ? 'HOSTILE' : 'HERO'}
        </text>
      </svg>

      {/* Floating Role Emblem in Corner */}
      <div
        className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-black font-hud font-black border-2 border-white shadow-lg"
        style={{ backgroundColor: themeColor }}
      >
        {isEnemy ? (
          <Skull className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        ) : specialty === 'SEA_SUPREMACY' ? (
          <Waves className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
        ) : specialty === 'LAND_FORTRESS' ? (
          <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
        ) : (
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black" />
        )}
      </div>
    </div>
  );
};
