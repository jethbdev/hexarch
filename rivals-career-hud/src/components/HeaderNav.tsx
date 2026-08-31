import React, { useState } from 'react';
import { CareerTab, PlayerProfile } from '../types';
import { RivalsEmblem, CurrencyTokenIcon } from './HudIcons';
import { RankInsignia } from './RankInsignia';
import { getRankTierByRr } from '../data/rankTiers';
import {
  SlidersHorizontal,
  Mail,
  UserCheck,
  UserPlus,
  Crosshair,
  ShoppingCart,
  Edit2,
  Copy,
  Check,
  Award,
  Play,
  User,
  Trophy,
  Sparkles,
} from 'lucide-react';

interface HeaderNavProps {
  activeTab: CareerTab;
  onSelectTab: (tab: CareerTab) => void;
  profile: PlayerProfile;
  unreadInboxCount?: number;
  onOpenInbox: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onOpenEditProfile: () => void;
  onOpenRankingModal: () => void;
}

const PRIMARY_TABS: { id: CareerTab; label: string; icon?: React.ReactNode; isAccent?: boolean }[] = [
  { id: 'PLAY', label: 'PLAY', icon: <Play className="w-3 h-3 fill-current" /> },
  { id: 'COMMANDERS', label: 'COMMANDERS', icon: <Award className="w-3.5 h-3.5" /> },
  { id: 'LOADOUT', label: 'LOADOUT', icon: <Crosshair className="w-3.5 h-3.5" /> },
  { id: 'BATTLEPASS', label: 'BATTLE PASS', icon: <Sparkles className="w-3.5 h-3.5 text-amber-400" />, isAccent: true },
  { id: 'SHOP', label: 'SHOP', icon: <ShoppingCart className="w-3.5 h-3.5" /> },
  { id: 'LEADERBOARD', label: 'LEADERBOARD', icon: <Trophy className="w-3.5 h-3.5" /> },
  { id: 'PROFILE', label: 'PROFILE', icon: <User className="w-3.5 h-3.5" /> },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  profile,
  unreadInboxCount = 0,
  onOpenInbox,
  onOpenSettings,
  onOpenAuth,
  onOpenEditProfile,
  onOpenRankingModal,
}) => {
  const [copied, setCopied] = useState(false);
  const currentTier = getRankTierByRr(profile.rankRating);
  const xpPercent = Math.min(100, Math.max(0, (profile.currentXp / profile.maxXp) * 100));

  const handleCopyUid = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(profile.uid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="relative w-full z-30 flex items-center justify-between px-3 sm:px-5 pt-2.5 pb-2 select-none gap-2 border-b border-[#1c2433]/80 bg-[#090d14]/90 backdrop-blur-md">
      {/* LEFT SECTION: Player Profile & Identity Card */}
      <div className="flex items-center gap-2.5">
        {/* Avatar Box with angled clip */}
        <div
          id="header-player-avatar"
          onClick={onOpenEditProfile}
          title="Click to customize Operative Identity & Emblem"
          className="relative group w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-br from-[#facc15] via-[#eab308] to-[#ca8a04] flex items-center justify-center cursor-pointer shadow-[0_2px_10px_rgba(245,197,24,0.3)] transition-transform hover:scale-105"
          style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 6px) 100%, 0 100%)' }}
        >
          <div className="absolute inset-0.5 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
          <RivalsEmblem className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]" color="#ffffff" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <Edit2 className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        {/* Player Identity Information */}
        <div className="flex flex-col justify-center">
          {/* Row 1: Name, Edit & UID */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span
              id="header-player-name"
              onClick={onOpenEditProfile}
              title="Click to edit name"
              className="text-base sm:text-lg font-black italic tracking-wide text-white font-hud drop-shadow hover:text-[#f5c518] transition-colors cursor-pointer"
            >
              {profile.name}
            </span>

            <button
              onClick={onOpenEditProfile}
              title="Edit Profile"
              className="w-4 h-4 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
            </button>

            <span className="text-slate-600 text-xs">•</span>

            {/* UID Copy */}
            <button
              id="header-copy-uid"
              onClick={handleCopyUid}
              title="Click to copy Fleet UID"
              className="flex items-center gap-1 text-[10px] font-mono text-slate-400 hover:text-slate-200 transition-colors cursor-pointer bg-[#141b26] px-1.5 py-0.5 border border-[#222e40]"
            >
              <span>UID:{profile.uid}</span>
              {copied ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
            </button>
          </div>

          {/* Row 2: Level, XP Mini-Bar & Rank Mini-Insignia */}
          <div className="flex items-center gap-2 mt-0.5">
            {/* Level Tag */}
            <span className="text-[11px] font-extrabold text-slate-200 font-hud tracking-wider">
              Lv.{profile.level}
            </span>

            {/* XP Mini Bar */}
            <div
              className="w-16 sm:w-24 h-1.5 bg-[#121824] border border-[#2b3548] overflow-hidden"
              title={`Operative XP: ${profile.currentXp} / ${profile.maxXp}`}
            >
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                style={{ width: `${xpPercent}%` }}
              />
            </div>

            {/* Miniature Rank Rating Pill */}
            <button
              onClick={onOpenRankingModal}
              title={`Rank Rating: ${profile.rankRating} RR (${currentTier.name}) - Click to inspect`}
              className="flex items-center gap-1 px-1.5 py-0.5 bg-[#141d2c] hover:bg-[#1f2b3e] border border-[#28384f] hover:border-amber-400 transition-colors cursor-pointer"
            >
              <RankInsignia tierNumber={currentTier.tierNumber} size="sm" className="w-3.5 h-3.5" />
              <span
                className="text-[10px] font-black italic font-hud uppercase"
                style={{ color: currentTier.theme.primaryHex }}
              >
                {currentTier.shortName}
              </span>
              <span className="text-[9px] font-mono text-cyan-400 font-bold">
                {profile.rankRating}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* CENTER SECTION: Unified HUD Navigation Tab Ribbon */}
      <nav className="flex items-center justify-center overflow-x-auto py-0.5">
        <div className="relative flex items-center bg-[#111622]/95 border-y border-[#232b3b] px-1 sm:px-2 py-0.5 shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
          {/* Angled Left Edge */}
          <div
            className="absolute -left-3 top-0 bottom-0 w-3 bg-[#111622]/95 border-l border-y border-[#232b3b]"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
          />
          {/* Angled Right Edge */}
          <div
            className="absolute -right-3 top-0 bottom-0 w-3 bg-[#111622]/95 border-r border-y border-[#232b3b]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          />

          <div className="flex items-center space-x-0.5 sm:space-x-1">
            {PRIMARY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id.toLowerCase()}`}
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative flex items-center gap-1 px-2.5 sm:px-3.5 py-1 text-xs sm:text-sm font-extrabold italic uppercase tracking-wide transition-all duration-150 cursor-pointer font-hud whitespace-nowrap ${
                    isActive
                      ? tab.id === 'SHOP'
                        ? 'text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)] bg-amber-500/10'
                        : tab.id === 'LOADOUT'
                        ? 'text-cyan-300 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)] bg-cyan-500/10'
                        : 'text-[#f5c518] drop-shadow-[0_0_10px_rgba(245,197,24,0.5)] bg-white/5'
                      : tab.id === 'SHOP'
                      ? 'text-amber-400/80 hover:text-amber-300 hover:bg-amber-500/5'
                      : tab.id === 'LOADOUT'
                      ? 'text-cyan-400/80 hover:text-cyan-300 hover:bg-cyan-500/5'
                      : 'text-[#8fa0b8] hover:text-white hover:bg-white/5'
                  }`}
                  style={{ transform: 'skewX(-10deg)' }}
                >
                  {tab.icon && (
                    <span style={{ transform: 'skewX(10deg)' }} className="inline-block">
                      {tab.icon}
                    </span>
                  )}
                  <span style={{ transform: 'skewX(10deg)' }} className="inline-block">
                    {tab.label}
                  </span>

                  {/* Active Indicator Underline */}
                  {isActive && (
                    <div
                      className={`absolute -bottom-[2px] left-0 right-0 h-[2.5px] ${
                        tab.id === 'SHOP'
                          ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]'
                          : tab.id === 'LOADOUT'
                          ? 'bg-cyan-400 shadow-[0_0_8px_#06b6d4]'
                          : 'bg-[#f5c518] shadow-[0_0_8px_#f5c518]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* RIGHT SECTION: Currency + Inbox + Settings + Operative Auth */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Requisition Credits display (click to visit Shop) */}
        <button
          id="header-currency-btn"
          onClick={() => onSelectTab('SHOP')}
          title="Requisition Credits - Click to visit Shop"
          className="flex items-center gap-1.5 bg-[#121620]/90 hover:bg-[#1a2230] border border-[#242f42] hover:border-amber-400/60 px-2.5 sm:px-3 py-1 shadow-inner transition-colors cursor-pointer"
          style={{ transform: 'skewX(-10deg)' }}
        >
          <div style={{ transform: 'skewX(10deg)' }} className="flex items-center gap-1.5">
            <CurrencyTokenIcon className="w-4 h-4 text-amber-400" />
            <span className="text-xs sm:text-sm font-bold text-amber-300 font-hud tracking-wider">
              {profile.currency.toLocaleString()}
            </span>
          </div>
        </button>

        {/* Tactical Inbox Button */}
        <button
          id="header-inbox-btn"
          onClick={onOpenInbox}
          title="Tactical Comms Inbox & Claimable Rewards"
          className="relative p-1.5 bg-[#131a26] hover:bg-[#1d293b] border border-[#243347] text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
        >
          <Mail className="w-4 h-4 text-cyan-400" />
          {unreadInboxCount > 0 && (
            <span className="absolute -top-1 -right-1 px-1 min-w-[15px] h-3.5 bg-amber-400 text-black text-[8px] font-black font-hud flex items-center justify-center rounded-full shadow-md animate-pulse">
              {unreadInboxCount}
            </span>
          )}
        </button>

        {/* System Settings Button */}
        <button
          id="header-settings-btn"
          onClick={onOpenSettings}
          title="System Settings & Keybind Remapping"
          className="p-1.5 bg-[#131a26] hover:bg-[#1d293b] border border-[#243347] text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer flex items-center justify-center"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        {/* Operative Sign In / Account Switcher Button */}
        <button
          id="header-auth-btn"
          onClick={onOpenAuth}
          title="Operative Identity / Authentication Switcher"
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer border ${
            profile.isLoggedIn
              ? 'bg-[#101b2a] hover:bg-[#18273d] border-[#294263] text-cyan-300'
              : 'bg-amber-500 hover:bg-amber-400 border-yellow-300 text-black shadow-md'
          }`}
          style={{ transform: 'skewX(-8deg)' }}
        >
          <div style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-1">
            {profile.isLoggedIn ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span className="truncate max-w-[80px] sm:max-w-[100px]">{profile.name}</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>SIGN IN</span>
              </>
            )}
          </div>
        </button>
      </div>
    </header>
  );
};


