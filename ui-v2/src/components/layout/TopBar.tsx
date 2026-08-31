import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Settings,
  Mail,
  Swords,
  Shield,
  Radio,
  ShoppingBag,
  Trophy,
  User,
  Copy,
  Check,
  Edit2,
  Plus,
  Zap,
  Sun,
  Moon,
} from 'lucide-react';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { RankIcon } from '../common/RankIcon';
import { CurrencyBalance, CurrencyType, PlayerProfile, ScreenType } from '../../types';
import { ThemeMode } from '../../context/ThemeContext';
import { soundEngine } from '../../tokens/theme';

export interface TopBarProps {
  player: PlayerProfile;
  currencies: CurrencyBalance;
  activeScreen: ScreenType;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  onNavigate: (screen: ScreenType) => void;
  onRecharge: (type: CurrencyType) => void;
  onOpenSettings?: () => void;
  onOpenMail?: () => void;
  unreadMailCount?: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  player,
  currencies,
  activeScreen,
  theme = 'dark',
  onToggleTheme,
  onNavigate,
  onRecharge,
  onOpenSettings,
  onOpenMail,
  unreadMailCount = 2,
}) => {
  const [copiedUid, setCopiedUid] = useState(false);

  const handleCopyUid = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playClick();
    navigator.clipboard.writeText(player.userId || '100004135');
    setCopiedUid(true);
    setTimeout(() => setCopiedUid(false), 2000);
  };

  const navTabs: Array<{
    id: ScreenType;
    label: string;
    sub: string;
    icon: React.ReactNode;
    badge?: string;
  }> = [
    { id: 'main_menu', label: 'PLAY', sub: 'SKIRMISH', icon: <Swords className="w-3.5 h-3.5" /> },
    { id: 'fleet', label: 'ARMORY', sub: 'EQUIPMENT', icon: <Shield className="w-3.5 h-3.5" /> },
    { id: 'commanders', label: 'COMMANDERS', sub: 'DOCTRINE', icon: <Radio className="w-3.5 h-3.5" />, badge: 'NEW' },
    { id: 'shop', label: 'SHOP', sub: 'COMMISSARY', icon: <ShoppingBag className="w-3.5 h-3.5" />, badge: 'HOT' },
    { id: 'leaderboard', label: 'LEADERBOARD', sub: 'ROADMAP', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'profile', label: 'PROFILE', sub: 'DOSSIER', icon: <User className="w-3.5 h-3.5" /> },
  ];

  const xpPct = Math.max(0, Math.min(100, (player.exp / player.maxExp) * 100));

  return (
    <header className="relative z-40 w-full h-[68px] px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 select-none bg-gradient-to-r from-[#060A10] via-[#0B111A] to-[#060A10] border-b border-[#243348] box-border shadow-[0_4px_25px_rgba(0,0,0,0.8)] backdrop-blur-md">
      {/* Background Cyber Tech Grid Watermark & Laser Guide */}
      <div className="absolute inset-0 bg-[radial-gradient(#4DD9FF_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.04] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4DD9FF]/40 to-transparent" />

      {/* ========================================================= */}
      {/* LEFT SECTION: ASPIRANT PILOT DOSSIER BADGE                 */}
      {/* ========================================================= */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="flex items-center">
          {/* Pilot Avatar Frame with Cyber Chamfer & Cyan Energy Ring */}
          <div
            onClick={() => {
              soundEngine.playClick();
              onNavigate('profile');
            }}
            className="relative cursor-pointer group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#131C2A] via-[#0E1522] to-[#080D16] border-2 border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center p-0 shadow-[0_0_16px_rgba(77,217,255,0.35)] group-hover:shadow-[0_0_24px_rgba(77,217,255,0.6)] group-hover:scale-102 transition-all">
              <span className="font-display font-black text-xl italic text-white group-hover:text-[#4DD9FF] transition-colors">
                {player.name.charAt(0)}
              </span>
            </div>

            {/* Micro Rank Emblem Anchor */}
            <div className="absolute -bottom-1.5 -right-1.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              <RankIcon rank="apex" size="xs" />
            </div>
          </div>

          {/* Pilot Telemetry Slate Card */}
          <div className="hidden sm:flex flex-col justify-between pl-3 pr-4 py-1 bg-[#0F1622]/90 border-y border-r border-[#26354A] min-w-[210px] md:min-w-[240px] clip-diagonal-tr shadow-md ml-1.5">
            {/* Top row: Name, Pro Tag & UID */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('profile');
                  }}
                  className="font-display font-black text-sm uppercase italic tracking-wider text-white hover:text-[#4DD9FF] cursor-pointer transition-colors leading-none"
                >
                  {player.name}
                </span>

                <span className="px-1.5 py-0.2 bg-[#4DD9FF]/15 border border-[#4DD9FF]/50 text-[#4DD9FF] text-[8px] font-tech font-extrabold uppercase rounded">
                  PRO
                </span>
              </div>

              {/* Copyable UID */}
              <button
                onClick={handleCopyUid}
                title="Click to copy UID"
                className="flex items-center gap-1 font-mono text-[9px] text-slate-400 hover:text-[#4DD9FF] bg-[#070B12] hover:border-[#4DD9FF]/60 border border-[#1E293B] px-1.5 py-0.5 rounded cursor-pointer transition-all"
              >
                <span>UID:{player.userId || '100004135'}</span>
                {copiedUid ? (
                  <Check className="w-2.5 h-2.5 text-[#10b981]" />
                ) : (
                  <Copy className="w-2.5 h-2.5 text-slate-500" />
                )}
              </button>
            </div>

            {/* Bottom row: Level Badge, XP Energy Bar */}
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 px-1.5 py-0.2 bg-[#172233] border border-[#2E3F57] rounded-sm">
                <span className="font-display font-black text-[10px] text-[#4DD9FF] tracking-wider">
                  LV.{player.level}
                </span>
              </div>

              <div className="flex-1 flex items-center gap-1.5">
                <div className="flex-1 h-1.5 bg-[#070B12] border border-[#1E2B3D] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0284C7] via-[#4DD9FF] to-[#A5F3FC] rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(77,217,255,0.7)]"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
                <span className="font-mono text-[8px] font-bold text-slate-400">
                  {player.exp}/{player.maxExp}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* CENTER SECTION: MECHA COMMAND NAVIGATION DECK             */}
      {/* ========================================================= */}
      <div className="hidden lg:flex items-center justify-center relative z-10">
        <div className="relative flex items-center bg-[#0B1019]/95 border border-[#223044] px-4 py-1.5 shadow-[0_6px_30px_rgba(0,0,0,0.7)] clip-diagonal-dual">
          {/* Top Cyan Laser Line */}
          <div className="absolute -top-[1.5px] left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#4DD9FF] to-transparent shadow-[0_0_8px_#4DD9FF]" />

          {/* Navigation Buttons List */}
          <div className="flex items-center gap-3 xl:gap-5">
            {navTabs.map((tab) => {
              const isActive = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate(tab.id);
                  }}
                  className={`
                    group relative flex flex-col items-center justify-center transition-all duration-150 cursor-pointer
                    px-3 xl:px-4 py-1.5
                    ${
                      isActive
                        ? 'skew-x-[-12deg] border border-[#4DD9FF] bg-gradient-to-b from-[#4DD9FF]/20 to-[#0284C7]/10 text-white shadow-[0_0_18px_rgba(77,217,255,0.45)]'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }
                  `}
                >
                  <div className={`flex items-center gap-2 ${isActive ? 'skew-x-[12deg]' : ''}`}>
                    <span className={isActive ? 'text-[#4DD9FF]' : 'text-slate-400 group-hover:text-[#4DD9FF] transition-colors'}>
                      {tab.icon}
                    </span>

                    <div className="flex flex-col items-start text-left">
                      <span className={`font-display font-black uppercase text-xs xl:text-sm tracking-wider leading-none ${isActive ? 'text-[#4DD9FF]' : 'text-slate-200'}`}>
                        {tab.label}
                      </span>
                    </div>

                    {tab.badge && (
                      <span className="ml-1 px-1.5 py-0.2 text-[8px] font-tech font-black text-[#0B1019] bg-[#4DD9FF] border border-[#4DD9FF] rounded-full shadow-[0_0_8px_rgba(77,217,255,0.6)]">
                        {tab.badge}
                      </span>
                    )}
                  </div>

                  {/* Active Bottom Glow Blade */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTopNavIndicator"
                      className="absolute -bottom-[2px] left-2 right-2 h-[2px] bg-[#4DD9FF] shadow-[0_0_8px_#4DD9FF]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT SECTION: HIGH-TECH REQUISITION & UTILITY CLUSTER    */}
      {/* ========================================================= */}
      <div className="flex items-center gap-2 sm:gap-3 relative z-10">
        {/* Nanite Currency Module (Angled Parallelogram Deck) */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.playClick();
            onRecharge('nanite');
          }}
          className="group relative flex items-center h-9 px-3.5 bg-[#0B1019]/95 hover:bg-[#111A28] border border-[#223044] hover:border-[#4DD9FF] skew-x-[-12deg] cursor-pointer transition-all shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-2.5 skew-x-[12deg]">
            <span className="text-[#4DD9FF] text-sm drop-shadow-[0_0_6px_rgba(77,217,255,0.8)] font-bold">
              ◈
            </span>

            <div className="flex items-baseline gap-1">
              <span className="font-display font-black text-sm text-white tracking-wider leading-none group-hover:text-[#4DD9FF] transition-colors">
                {currencies.nanite.toLocaleString()}
              </span>
              <span className="font-tech text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                NANITES
              </span>
            </div>

            {/* Integrated Sleek + Trigger */}
            <div className="ml-1 w-4 h-4 bg-[#4DD9FF]/15 group-hover:bg-[#4DD9FF] border border-[#4DD9FF]/50 text-[#4DD9FF] group-hover:text-[#060A10] rounded-sm flex items-center justify-center transition-all shadow-[0_0_6px_rgba(77,217,255,0.3)]">
              <Plus className="w-3 h-3 stroke-[3]" />
            </div>
          </div>
        </div>

        {/* Action Utility Buttons (Matching Angled Parallelogram Geometry) */}
        <div className="flex items-center gap-2">
          {/* Comms / Inbox Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              if (onOpenMail) onOpenMail();
              else onNavigate('inbox');
            }}
            title="High Command Comms"
            className={`
              relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
              ${
                activeScreen === 'inbox'
                  ? 'border-[#4DD9FF] bg-[#4DD9FF]/15 text-[#4DD9FF] shadow-[0_0_14px_rgba(77,217,255,0.4)]'
                  : 'border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]'
              }
            `}
          >
            <div className="skew-x-[12deg] flex items-center justify-center">
              <Mail className="w-4 h-4 transition-transform group-hover:scale-110" />
            </div>
            {unreadMailCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EF4444] border border-[#0B1019] text-white text-[8px] font-display font-black rounded-full flex items-center justify-center shadow-[0_0_8px_#EF4444] skew-x-[12deg]">
                {unreadMailCount}
              </span>
            )}
          </button>

          {/* Theme Mode Toggle Button */}
          {onToggleTheme && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onToggleTheme();
              }}
              title={`Switch to ${theme === 'dark' ? 'Light Silver' : 'Cyber Dark'} Mode`}
              className={`
                relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
                border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]
              `}
            >
              <div className="skew-x-[12deg] flex items-center justify-center">
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[#F59E0B] group-hover:rotate-90 transition-transform" />
                ) : (
                  <Moon className="w-4 h-4 text-[#38BDF8] group-hover:-rotate-12 transition-transform" />
                )}
              </div>
            </button>
          )}

          {/* Settings Trigger Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              if (onOpenSettings) onOpenSettings();
              else onNavigate('settings');
            }}
            title="System Settings"
            className={`
              relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
              ${
                activeScreen === 'settings'
                  ? 'border-[#4DD9FF] bg-[#4DD9FF]/15 text-[#4DD9FF] shadow-[0_0_14px_rgba(77,217,255,0.4)]'
                  : 'border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]'
              }
            `}
          >
            <div className="skew-x-[12deg] flex items-center justify-center">
              <Settings className="w-4 h-4 transition-transform group-hover:rotate-45" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
