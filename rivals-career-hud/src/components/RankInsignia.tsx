import React from 'react';
import { RankTier } from '../types';

interface RankInsigniaProps {
  tierNumber: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
}

export const RankInsignia: React.FC<RankInsigniaProps> = ({
  tierNumber,
  className = '',
  size = 'md',
  animated = false,
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-14 h-14',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  };

  const currentSize = className.includes('w-') ? '' : sizeClasses[size];

  switch (tierNumber) {
    case 1:
      // TIER 01: ENSIGN (Steel Gunmetal Cadet Chevron with Initiate Core)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" fill="none">
            <defs>
              <linearGradient id="ensign-metal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="ensign-core" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
            </defs>
            {/* Outer Armor Frame */}
            <polygon points="50,15 85,42 85,58 50,38 15,58 15,42" fill="url(#ensign-metal)" stroke="#334155" strokeWidth="2.5" />
            <polygon points="50,36 80,58 80,72 50,54 20,72 20,58" fill="url(#ensign-metal)" stroke="#334155" strokeWidth="2" opacity="0.85" />
            {/* Initiate Core Diamond */}
            <polygon points="50,45 62,57 50,69 38,57" fill="url(#ensign-core)" stroke="#f1f5f9" strokeWidth="2" />
            {/* Center Anchor Dot */}
            <circle cx="50" cy="57" r="3.5" fill="#1e293b" />
          </svg>
        </div>
      );

    case 2:
      // TIER 02: LIEUTENANT (Cobalt Double Vanguard Chevrons with Kinetic Blades)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_12px_rgba(37,99,235,0.4)]" fill="none">
            <defs>
              <linearGradient id="lt-cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="40%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
              <linearGradient id="lt-cyan-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            {/* Background Kinetic Slash Wings */}
            <polygon points="12,45 28,32 34,48 18,60" fill="#1d4ed8" opacity="0.7" />
            <polygon points="88,45 72,32 66,48 82,60" fill="#1d4ed8" opacity="0.7" />
            {/* Upper Chevron */}
            <polygon points="50,14 86,40 86,54 50,30 14,54 14,40" fill="url(#lt-cobalt)" stroke="#1e40af" strokeWidth="2.5" />
            {/* Lower Chevron */}
            <polygon points="50,36 82,60 82,74 50,52 18,74 18,60" fill="url(#lt-cobalt)" stroke="#1e40af" strokeWidth="2.5" />
            {/* Inner Core Cross-Blade */}
            <polygon points="50,42 58,54 50,78 42,54" fill="url(#lt-cyan-glow)" stroke="#bfdbfe" strokeWidth="1.5" />
            <circle cx="50" cy="54" r="4" fill="#ffffff" />
          </svg>
        </div>
      );

    case 3:
      // TIER 03: COMMANDER (Electric Cyan Triple Tech Shield with Tactical Focus Reticle)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_16px_rgba(6,182,212,0.5)]" fill="none">
            <defs>
              <linearGradient id="cdr-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="45%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#0e7490" />
              </linearGradient>
            </defs>
            {/* Hex Shield Backing */}
            <polygon points="50,10 88,28 88,68 50,92 12,68 12,28" stroke="#0891b2" strokeWidth="3" fill="#083344" fillOpacity="0.4" />
            {/* Top Chevron */}
            <polygon points="50,16 80,36 80,48 50,30 20,48 20,36" fill="url(#cdr-cyan)" stroke="#0e7490" strokeWidth="2" />
            {/* Mid Chevron */}
            <polygon points="50,34 76,52 76,64 50,48 24,64 24,52" fill="url(#cdr-cyan)" stroke="#0e7490" strokeWidth="2" />
            {/* Bottom Chevron */}
            <polygon points="50,52 72,68 72,78 50,64 28,78 28,68" fill="url(#cdr-cyan)" stroke="#0e7490" strokeWidth="2" />
            {/* Center Tactical Crosshair */}
            <circle cx="50" cy="50" r="10" stroke="#cffafe" strokeWidth="2" strokeDasharray="14 4" fill="#0891b2" fillOpacity="0.5" />
            <line x1="50" y1="36" x2="50" y2="64" stroke="#ffffff" strokeWidth="2" />
            <line x1="36" y1="50" x2="64" y2="50" stroke="#ffffff" strokeWidth="2" />
            <circle cx="50" cy="50" r="3" fill="#ffffff" />
          </svg>
        </div>
      );

    case 4:
      // TIER 04: CAPTAIN (Emerald Titanium 4-Point Star Crest with Armored Winglets)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_16px_rgba(16,185,129,0.5)]" fill="none">
            <defs>
              <linearGradient id="capt-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="40%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
            </defs>
            {/* Side Angular Winglets */}
            <polygon points="10,48 30,26 36,46 16,68" fill="url(#capt-emerald)" stroke="#047857" strokeWidth="2" />
            <polygon points="90,48 70,26 64,46 84,68" fill="url(#capt-emerald)" stroke="#047857" strokeWidth="2" />
            {/* Lower Crest Shield */}
            <polygon points="50,30 76,52 50,86 24,52" fill="#064e3b" stroke="#10b981" strokeWidth="2.5" />
            {/* 4-Point Star Core */}
            <polygon points="50,14 59,38 86,47 59,56 50,80 41,56 14,47 41,38" fill="url(#capt-emerald)" stroke="#d1fae5" strokeWidth="2" />
            {/* Inner Jewel */}
            <circle cx="50" cy="47" r="6" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
            <polygon points="50,43 54,47 50,51 46,47" fill="#10b981" />
          </svg>
        </div>
      );

    case 5:
      // TIER 05: COMMODORE (Royal Amethyst Crystal Flotilla Star with Tier Wings)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_20px_rgba(168,85,247,0.6)]" fill="none">
            <defs>
              <linearGradient id="cdre-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="40%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#581c87" />
              </linearGradient>
            </defs>
            {/* Flotilla Swept Wing Plates */}
            <polygon points="8,38 32,18 42,34 18,64" fill="url(#cdre-purple)" stroke="#6b21a8" strokeWidth="2" />
            <polygon points="92,38 68,18 58,34 82,64" fill="url(#cdre-purple)" stroke="#6b21a8" strokeWidth="2" />
            {/* Lower Diamond Guard */}
            <polygon points="50,22 80,50 50,88 20,50" fill="#3b0764" stroke="#c084fc" strokeWidth="2.5" />
            {/* 6-Point Royal Amethyst Star */}
            <polygon points="50,12 60,34 84,38 66,54 72,78 50,64 28,78 34,54 16,38 40,34" fill="url(#cdre-purple)" stroke="#f3e8ff" strokeWidth="2.5" />
            {/* Center Core Crystal */}
            <polygon points="50,38 60,50 50,62 40,50" fill="#fdf4ff" stroke="#a855f7" strokeWidth="2" />
            <circle cx="50" cy="50" r="3.5" fill="#6b21a8" />
          </svg>
        </div>
      );

    case 6:
      // TIER 06: ADMIRAL (Solar Gold Imperial Laurel Wings with High-Command Star)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_22px_rgba(245,158,11,0.7)]" fill="none">
            <defs>
              <linearGradient id="adm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="40%" stopColor="#f59e0b" />
                <stop offset="85%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
            </defs>
            {/* Imperial Laurel Wings */}
            <path d="M12 58 C10 32, 28 16, 44 14 L40 24 C28 26, 20 40, 24 60 Z" fill="url(#adm-gold)" stroke="#78350f" strokeWidth="1.5" />
            <path d="M88 58 C90 32, 72 16, 56 14 L60 24 C72 26, 80 40, 76 60 Z" fill="url(#adm-gold)" stroke="#78350f" strokeWidth="1.5" />
            <polygon points="20,60 36,44 42,66 26,78" fill="url(#adm-gold)" stroke="#b45309" strokeWidth="1.5" />
            <polygon points="80,60 64,44 58,66 74,78" fill="url(#adm-gold)" stroke="#b45309" strokeWidth="1.5" />
            {/* Center Heavy Shield */}
            <polygon points="50,20 74,40 70,72 50,90 30,72 26,40" fill="#451a03" stroke="#f59e0b" strokeWidth="3" />
            {/* 8-Point Solar Star */}
            <polygon points="50,22 55,38 72,38 58,48 64,64 50,54 36,64 42,48 28,38 45,38" fill="url(#adm-gold)" stroke="#fef9c3" strokeWidth="2" />
            {/* Inner Radiant Core */}
            <circle cx="50" cy="48" r="7" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
            <polygon points="50,44 53,48 50,52 47,48" fill="#b45309" />
          </svg>
        </div>
      );

    case 7:
      // TIER 07: FLEET ADMIRAL (Ruby Crimson Hyper-Nova Crest with Radiant Quad Blades)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_24px_rgba(239,68,68,0.8)]" fill="none">
            <defs>
              <linearGradient id="fadm-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fecdd3" />
                <stop offset="35%" stopColor="#ef4444" />
                <stop offset="75%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
            </defs>
            {/* 4 Orbital Kinetic Spikes */}
            <polygon points="50,4 58,22 50,18 42,22" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            <polygon points="96,50 78,58 82,50 78,42" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            <polygon points="50,96 42,78 50,82 58,78" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            <polygon points="4,50 22,42 18,50 22,58" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            {/* Grand Swept Wings */}
            <polygon points="6,34 34,14 44,38 16,68" fill="url(#fadm-crimson)" stroke="#7f1d1d" strokeWidth="2" />
            <polygon points="94,34 66,14 56,38 84,68" fill="url(#fadm-crimson)" stroke="#7f1d1d" strokeWidth="2" />
            {/* Center Nova Diamond Core */}
            <polygon points="50,16 82,50 50,84 18,50" fill="#450a0a" stroke="#f87171" strokeWidth="3" />
            {/* Multi-Blade Nova Star */}
            <polygon points="50,18 56,36 78,28 64,44 84,50 64,56 78,72 56,64 50,82 44,64 22,72 36,56 16,50 36,44 22,28 44,36" fill="url(#fadm-crimson)" stroke="#fee2e2" strokeWidth="2" />
            {/* Core Piercing Jewel */}
            <circle cx="50" cy="50" r="9" fill="#ffffff" stroke="#dc2626" strokeWidth="3" />
            <polygon points="50,44 55,50 50,56 45,50" fill="#991b1b" />
          </svg>
        </div>
      );

    case 8:
    default:
      // TIER 08: GRAND ADMIRAL (Supreme Pinnacle Imperial Sovereign Crest with Triple Golden Wings, Crown & Prismatic Core)
      return (
        <div className={`relative flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_32px_rgba(250,204,21,0.95)]" fill="none">
            <defs>
              {/* Supreme 24K Radiant Gold Gradient */}
              <linearGradient id="gadm-pure-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="20%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#facc15" />
                <stop offset="75%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              {/* Imperial Royal Crimson Gradient */}
              <linearGradient id="gadm-royal-ruby" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fda4af" />
                <stop offset="30%" stopColor="#f43f5e" />
                <stop offset="70%" stopColor="#be123c" />
                <stop offset="100%" stopColor="#4c0519" />
              </linearGradient>

              {/* Prismatic Shimmer Core Gradient */}
              <linearGradient id="gadm-prism" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="35%" stopColor="#cffafe" />
                <stop offset="65%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>

              {/* Wing Sheen Highlight */}
              <linearGradient id="gadm-wing-sheen" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="40%" stopColor="#facc15" />
                <stop offset="70%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>

            {/* 1. Ultra-Detailed Rotating Celestial Astrolabe Dial (Outer & Inner concentric rings) */}
            <g className={animated ? 'animate-spin' : ''} style={{ transformOrigin: '50px 50px', animationDuration: '32s' }}>
              {/* Outer Astrolabe Ring */}
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="url(#gadm-pure-gold)"
                strokeWidth="1.2"
                strokeDasharray="2 4"
                opacity="0.9"
              />
              <circle
                cx="50"
                cy="50"
                r="43"
                stroke="#fde047"
                strokeWidth="0.8"
                strokeDasharray="12 4 2 4"
                opacity="0.75"
              />
              {/* Fine Radial Degree Ticks around the 360 ring */}
              {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map((deg) => (
                <line
                  key={deg}
                  x1="50"
                  y1={deg % 90 === 0 ? "3" : deg % 45 === 0 ? "5" : "7"}
                  x2="50"
                  y2="9"
                  stroke={deg % 90 === 0 ? "#ffffff" : deg % 45 === 0 ? "#facc15" : "#d97706"}
                  strokeWidth={deg % 90 === 0 ? "1.5" : "0.8"}
                  transform={`rotate(${deg} 50 50)`}
                  opacity="0.85"
                />
              ))}
              {/* 8 Orbital Celestial Rune Diamonds along the perimeter */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <g key={`rune-${deg}`} transform={`rotate(${deg} 50 50)`}>
                  <polygon points="50,4 52,6.5 50,9 48,6.5" fill="#ffffff" stroke="#e11d48" strokeWidth="0.6" />
                  <circle cx="50" cy="6.5" r="0.7" fill="#facc15" />
                </g>
              ))}
            </g>

            {/* Inner Counter-Rotating Concentric Glyphic Ring */}
            <g className={animated ? 'animate-spin' : ''} style={{ transformOrigin: '50px 50px', animationDuration: '18s', animationDirection: 'reverse' }}>
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#f43f5e"
                strokeWidth="1"
                strokeDasharray="6 3 1 3"
                opacity="0.8"
              />
              <circle
                cx="50"
                cy="50"
                r="35"
                stroke="#fde047"
                strokeWidth="0.6"
                strokeDasharray="1 5"
                opacity="0.6"
              />
              {/* Inner Quadrant Rune Marks */}
              {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
                <circle
                  key={`in-dot-${deg}`}
                  cx="50"
                  cy="14"
                  r="1.2"
                  fill="#ffffff"
                  stroke="#b45309"
                  strokeWidth="0.5"
                  transform={`rotate(${deg} 50 50)`}
                />
              ))}
            </g>

            {/* 2. Outer Tier 1: Sweeping Golden Laurel Wings (Left & Right) */}
            <path
              d="M4 38 C2 16, 26 6, 44 4 L40 14 C26 16, 14 26, 16 48 Z"
              fill="url(#gadm-wing-sheen)"
              stroke="#78350f"
              strokeWidth="1.5"
            />
            <path
              d="M96 38 C98 16, 74 6, 56 4 L60 14 C74 16, 86 26, 84 48 Z"
              fill="url(#gadm-wing-sheen)"
              stroke="#78350f"
              strokeWidth="1.5"
            />

            {/* 3. Outer Tier 2: Mid Hyper-Blades (Layered Gold & Ruby) */}
            <polygon points="6,46 30,24 38,42 16,72" fill="url(#gadm-royal-ruby)" stroke="#facc15" strokeWidth="1.5" />
            <polygon points="94,46 70,24 62,42 84,72" fill="url(#gadm-royal-ruby)" stroke="#facc15" strokeWidth="1.5" />

            {/* 4. Outer Tier 3: Inner Sovereign Vanguard Blades */}
            <polygon points="14,64 34,44 42,66 22,86" fill="url(#gadm-pure-gold)" stroke="#78350f" strokeWidth="1.5" />
            <polygon points="86,64 66,44 58,66 78,86" fill="url(#gadm-pure-gold)" stroke="#78350f" strokeWidth="1.5" />

            {/* 5. Center Aegis Shield Base */}
            <polygon
              points="50,14 78,28 72,74 50,96 28,74 22,28"
              fill="#260413"
              stroke="url(#gadm-pure-gold)"
              strokeWidth="3.5"
            />
            <polygon
              points="50,20 72,32 68,70 50,88 32,70 28,32"
              fill="#450a24"
              stroke="#be123c"
              strokeWidth="1.5"
            />

            {/* 6. Supreme Apex Crown Crest atop Shield */}
            <polygon
              points="50,6 55,16 63,10 60,20 70,18 64,26 36,26 30,18 40,20 37,10 45,16"
              fill="url(#gadm-pure-gold)"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Crown Gemstones */}
            <circle cx="50" cy="12" r="2" fill="#ffffff" stroke="#e11d48" strokeWidth="0.8" />
            <circle cx="37" cy="14" r="1.5" fill="#facc15" />
            <circle cx="63" cy="14" r="1.5" fill="#facc15" />

            {/* 7. Imperial 12-Point Radiant Solar Star */}
            <polygon
              points="50,16 55,30 68,22 62,36 78,36 67,46 82,56 68,58 72,74 58,68 50,84 42,68 28,74 32,58 18,56 33,46 22,36 38,36 32,22 45,30"
              fill="url(#gadm-pure-gold)"
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* 8. Inner 8-Point Ruby & Gold Beveled Core Star */}
            <polygon
              points="50,26 56,40 70,40 59,50 64,64 50,56 36,64 41,50 30,40 44,40"
              fill="url(#gadm-royal-ruby)"
              stroke="#fef08a"
              strokeWidth="1.5"
            />

            {/* 9. Central Radiant Diamond Heart & Prismatic Sovereign Jewel */}
            <polygon
              points="50,34 64,50 50,66 36,50"
              fill="url(#gadm-prism)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            {/* Inner Ruby Gem Core */}
            <polygon
              points="50,40 58,50 50,60 42,50"
              fill="#e11d48"
              stroke="#fef08a"
              strokeWidth="1.5"
            />
            {/* Center Core Gleam Point */}
            <circle cx="50" cy="50" r="3.5" fill="#ffffff" />
            {/* Cardinal Light Glints */}
            <line x1="50" y1="36" x2="50" y2="64" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="36" y1="50" x2="64" y2="50" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      );
  }
};
