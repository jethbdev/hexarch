import React from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  ShoppingBag,
  Shield,
  Trophy,
  User,
  Mail,
  Radio,
} from 'lucide-react';
import { ScreenType } from '../../types';
import { soundEngine } from '../../tokens/theme';

export interface SideNavProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
  unreadMailCount?: number;
}

export const SideNav: React.FC<SideNavProps> = ({
  activeScreen,
  onNavigate,
  orientation = 'horizontal',
  className = '',
  unreadMailCount = 0,
}) => {
  const navItems = [
    {
      id: 'main_menu' as ScreenType,
      label: 'HQ Command',
      shortLabel: 'PLAY',
      icon: <Compass className="w-4 h-4" />,
      badge: undefined,
    },
    {
      id: 'fleet' as ScreenType,
      label: 'Mecha Armory',
      shortLabel: 'ARMORY',
      icon: <Shield className="w-4 h-4" />,
      badge: undefined,
    },
    {
      id: 'commanders' as ScreenType,
      label: 'Commanders',
      shortLabel: 'CMDR',
      icon: <Radio className="w-4 h-4" />,
      badge: 'NEW',
    },
    {
      id: 'shop' as ScreenType,
      label: 'Supply Shop',
      shortLabel: 'SHOP',
      icon: <ShoppingBag className="w-4 h-4" />,
      badge: 'HOT',
    },
    {
      id: 'leaderboard' as ScreenType,
      label: 'Leaderboard',
      shortLabel: 'RANKS',
      icon: <Trophy className="w-4 h-4" />,
      badge: undefined,
    },
    {
      id: 'profile' as ScreenType,
      label: 'Operative Dossier',
      shortLabel: 'PROFILE',
      icon: <User className="w-4 h-4" />,
      badge: undefined,
    },
    {
      id: 'inbox' as ScreenType,
      label: 'Comms',
      shortLabel: 'COMMS',
      icon: <Mail className="w-4 h-4" />,
      badge: unreadMailCount > 0 ? String(unreadMailCount) : undefined,
    },
  ];

  const handleNavClick = (id: ScreenType) => {
    soundEngine.playClick();
    onNavigate(id);
  };

  return (
    <nav
      className={`
        relative z-20 select-none flex items-center justify-around gap-1 p-1 bg-[#090D14]/95 backdrop-blur-md border border-[#1E2738] clip-chamfer-md shadow-[0_8px_24px_rgba(13,20,31,0.4)] overflow-x-auto max-w-full
        ${className}
      `}
    >
      {navItems.map((item) => {
        const isActive = activeScreen === item.id;
        return (
          <motion.button
            key={item.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick(item.id)}
            aria-label={item.label}
            title={item.label}
            className={`
              group relative flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 min-w-[50px] transition-all duration-150 cursor-pointer shrink-0
              clip-chamfer-sm border
              ${
                isActive
                  ? 'bg-[#1A2332] text-[#4DD9FF] border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
                  : 'bg-[#141B28] text-slate-400 border-[#283548] hover:text-white hover:border-[#4DD9FF]'
              }
            `}
          >
            <div className={`transition-transform duration-150 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
              {item.icon}
            </div>

            <span className="font-display font-black uppercase tracking-wider text-[9px] leading-tight">
              {item.shortLabel}
            </span>

            {item.badge && (
              <span className="absolute -top-1 -right-1 px-1 py-0.2 text-[7px] font-black font-tech uppercase rounded-full bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF]">
                {item.badge}
              </span>
            )}
          </motion.button>
        );
      })}
    </nav>
  );
};
