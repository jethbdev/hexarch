import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  Monitor,
  Gamepad2,
  Keyboard,
  Lock,
  User,
  LogOut,
  ChevronRight,
  Shield,
  Trophy,
  Swords,
  Flame,
  Zap,
  Clock,
  Check,
  Sparkles,
  Layers,
} from 'lucide-react';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { RankIcon } from '../common/RankIcon';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { PlayerProfile, ScreenType } from '../../types';
import { ThemeMode } from '../../context/ThemeContext';

export interface SettingsScreenProps {
  player: PlayerProfile;
  isMuted: boolean;
  theme?: ThemeMode;
  onSetTheme?: (theme: ThemeMode) => void;
  onToggleMute: () => void;
  onNavigate: (screen: ScreenType) => void;
  onSignOut?: () => void;
  onOpenAdmin?: () => void;
}

type SettingsTab = 'profile' | 'audio' | 'video' | 'gameplay' | 'controls' | 'privacy';

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  player,
  isMuted,
  theme = 'dark',
  onSetTheme,
  onToggleMute,
  onNavigate,
  onSignOut,
  onOpenAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  // Flagship showcase mechas
  const flagshipHulls = [
    { id: 'dreadnought', name: 'AEGIS-TITAN DREADNOUGHT', role: 'HEAVY SIEGE BATTLECRUISER', hp: 350, atk: 92 },
    { id: 'battleship', name: 'ARCHON-X BATTLESHIP', role: 'CAPITAL BOMBARDMENT VESSEL', hp: 280, atk: 88 },
    { id: 'carrier', name: 'AETHERIA DRONE CARRIER', role: 'FLEET LOGISTICS & DRONES', hp: 240, atk: 75 },
    { id: 'submarine', name: 'SPECTER-EX SUBMARINE', role: 'COVERT STEALTH INTERCEPTOR', hp: 160, atk: 88 },
    { id: 'tank', name: 'GOLIATH BATTLE TANK', role: 'HEAVY FRONTLINE ASSAULT', hp: 200, atk: 70 },
  ];
  const [flagshipIdx, setFlagshipIdx] = useState(0);
  const activeFlagship = flagshipHulls[flagshipIdx];

  const cycleFlagship = () => {
    soundEngine.playClick();
    setFlagshipIdx((prev) => (prev + 1) % flagshipHulls.length);
  };

  // Audio settings state
  const [masterVol, setMasterVol] = useState(85);
  const [musicVol, setMusicVol] = useState(70);
  const [sfxVol, setSfxVol] = useState(90);
  const [outputDevice, setOutputDevice] = useState('System Default');

  // Video settings state
  const [fullscreen, setFullscreen] = useState(false);
  const [qualityPreset, setQualityPreset] = useState('Ultra');
  const [fpsLimit, setFpsLimit] = useState('144');

  // Gameplay settings state
  const [confirmAbilities, setConfirmAbilities] = useState(true);
  const [showThreats, setShowThreats] = useState(true);
  const [reduceShake, setReduceShake] = useState(false);

  // Privacy settings state
  const [anonStats, setAnonStats] = useState(true);
  const [personalizedTips, setPersonalizedTips] = useState(false);

  const navGroups: Array<{
    title: string;
    items: Array<{ id: SettingsTab; label: string; icon: React.ReactNode }>;
  }> = [
    {
      title: 'ACCOUNT',
      items: [{ id: 'profile', label: 'Operative Profile', icon: <User className="w-4 h-4" /> }],
    },
    {
      title: 'GAME',
      items: [
        { id: 'audio', label: 'Audio Telemetry', icon: <Volume2 className="w-4 h-4" /> },
        { id: 'video', label: 'Display & Video', icon: <Monitor className="w-4 h-4" /> },
        { id: 'gameplay', label: 'Combat Gameplay', icon: <Gamepad2 className="w-4 h-4" /> },
      ],
    },
    {
      title: 'INPUT',
      items: [{ id: 'controls', label: 'Controls & Keybinds', icon: <Keyboard className="w-4 h-4" /> }],
    },
    {
      title: 'PRIVACY',
      items: [{ id: 'privacy', label: 'Data & Privacy', icon: <Lock className="w-4 h-4" /> }],
    },
  ];

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-64px)] flex flex-col select-none overflow-hidden bg-[#CBD5E1]">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 px-4 sm:px-6 pt-4 pb-2 border-b border-[#CBD5E1] bg-[#DFE5EC]/80 backdrop-blur-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332]">
              SYSTEM & PROTOCOL CONFIGURATION
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-600 uppercase tracking-widest mt-0.5">
            SETTINGS TELEMETRY & CONTROLS MAPPING
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClick();
            onNavigate('main_menu');
          }}
          className="px-4 py-1.5 bg-[#131B27] hover:bg-[#1A2332] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase tracking-wider clip-chamfer-sm border border-[#2B3B52] transition-colors cursor-pointer"
        >
          ‹ RETURN TO BASE // ESC
        </button>
      </div>

      {/* Main Settings Layout: Left Nav + Right Content */}
      <div className="relative z-20 flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-56 sm:w-64 bg-[#DFE5EC] border-r-2 border-[#CBD5E1] p-4 flex flex-col justify-between shrink-0 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-4">
            {navGroups.map((group, gIdx) => (
              <div key={gIdx}>
                <span className="font-mono text-[9px] font-extrabold text-slate-500 uppercase tracking-widest px-2 block mb-1.5">
                  // {group.title}
                </span>
                <div className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          soundEngine.playClick();
                          setActiveTab(item.id);
                        }}
                        className={`flex items-center gap-3 px-3 py-2.5 text-xs font-display font-black uppercase tracking-wider text-left clip-chamfer-sm transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.4)]'
                            : 'text-slate-600 hover:text-[#1A2332] hover:bg-white'
                        }`}
                      >
                        <span className={isActive ? 'text-[#4DD9FF]' : 'text-slate-500'}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t-2 border-[#CBD5E1] flex flex-col gap-2">
            {onOpenAdmin && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onOpenAdmin();
                }}
                className="flex items-center justify-between px-3.5 py-2 bg-[#CBD5E1] hover:bg-white text-[#0284C7] border border-[#94A3B8] text-[11px] font-tech font-bold uppercase rounded cursor-pointer transition-colors"
              >
                <span>MISSION CONTROL /ADMIN</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                if (onSignOut) onSignOut();
                else onNavigate('auth');
              }}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 bg-red-100 hover:bg-red-200 text-red-700 border border-red-300 text-xs font-display font-black uppercase tracking-wider rounded cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>LOG OUT OPERATIVE</span>
            </button>
          </div>
        </aside>

        {/* Right Settings Content Stage */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar bg-[#CBD5E1]">
          {/* TAB 1: Operative Profile (Marvel Rivals Split-Stage Career HUD) */}
          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-full">
              {/* Left Telemetry Column */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {/* Player Identity Banner */}
                <div className="p-4 sm:p-5 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] clip-chamfer-md shadow-md flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-[#131B27] border-2 border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center text-2xl font-black font-display text-[#4DD9FF] shadow-[0_0_15px_rgba(77,217,255,0.4)]">
                      {player.name.charAt(0)}
                    </div>
                    <div className="absolute -bottom-1 -right-1">
                      <RankIcon rank="apex" size="xs" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-2xl font-black font-display uppercase italic text-[#1A2332] leading-none">
                        {player.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 font-bold">
                        UID: {player.userId || '100004135'}
                      </span>
                    </div>

                    <p className="text-xs font-tech font-bold text-[#0284C7] uppercase">
                      {player.title} • APEX
                    </p>

                    {/* XP Progress Bar */}
                    <div className="mt-2">
                      <div className="flex justify-between text-[10px] font-tech font-bold text-slate-600 mb-1">
                        <span>LEVEL {player.level}</span>
                        <span>{player.exp} / {player.maxExp} XP</span>
                      </div>
                      <div className="w-full h-2 bg-[#CBD5E1] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0284C7]"
                          style={{ width: `${(player.exp / player.maxExp) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Season Tower + Basic Stats 6-Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  {/* Season Tower */}
                  <div className="sm:col-span-4 p-4 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm text-center flex flex-col items-center justify-center gap-2 shadow-sm">
                    <span className="text-[10px] font-tech font-bold text-slate-500 uppercase">
                      ALL SEASONS
                    </span>
                    <div className="my-1">
                      <RankIcon rank="apex" size="lg" />
                    </div>
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      APEX
                    </h4>
                    <div className="px-3 py-1 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm border border-[#4DD9FF]">
                      3,385 RR
                    </div>
                    <span className="text-[9px] font-tech text-slate-500 uppercase">
                      SEASON 04 · NEURAL CONVERGENCE
                    </span>
                  </div>

                  {/* Basic Stats 6-Grid */}
                  <div className="sm:col-span-8 p-4 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm shadow-sm flex flex-col justify-between">
                    <span className="text-xs font-display font-black uppercase text-[#1A2332] block mb-2">
                      BASIC STATS TELEMETRY
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">PLAYED</span>
                        <span className="font-display font-black text-sm text-[#1A2332]">388 BATTLES</span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">VICTORIES</span>
                        <span className="font-display font-black text-sm text-[#10B981]">265 WINS</span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">WIN RATE</span>
                        <span className="font-display font-black text-sm text-[#0284C7]">{player.winRate}%</span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">KOS DESTROYED</span>
                        <span className="font-display font-black text-sm text-[#EF4444]">1,540</span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">MVP HONORS</span>
                        <span className="font-display font-black text-sm text-[#F59E0B]">142</span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-[9px] font-tech text-slate-500 uppercase block">ASSISTS</span>
                        <span className="font-display font-black text-sm text-[#8B5CF6]">820</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Achievement Badges & Honor Clearance */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm shadow-sm">
                    <span className="text-xs font-display font-black uppercase text-[#1A2332] block mb-2">
                      ACHIEVEMENT BADGES
                    </span>
                    <div className="flex gap-2">
                      <div className="flex-1 p-2 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-base">🏆</span>
                        <span className="block text-[9px] font-tech font-bold text-[#1A2332] mt-0.5">HEX ACE</span>
                      </div>
                      <div className="flex-1 p-2 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-base">⚡</span>
                        <span className="block text-[9px] font-tech font-bold text-[#1A2332] mt-0.5">FIRST STRIKE</span>
                      </div>
                      <div className="flex-1 p-2 bg-white border border-[#CBD5E1] rounded text-center">
                        <span className="text-base">🛡️</span>
                        <span className="block text-[9px] font-tech font-bold text-[#1A2332] mt-0.5">IRON BASTION</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-xs font-display font-black uppercase text-[#1A2332] block">
                        HONOR CLEARANCE
                      </span>
                      <span className="text-[11px] font-tech font-bold text-[#10B981] uppercase mt-0.5 block">
                        LEVEL 5 // EXEMPLARY OPERATIVE
                      </span>
                    </div>
                    <div className="w-10 h-10 bg-white border-2 border-[#10B981] rounded-full flex items-center justify-center text-lg shadow-sm">
                      ⬡
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Stage: Flagship Mecha Showcase */}
              <div className="lg:col-span-5 p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-md flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#CBD5E1] pb-3 mb-4">
                    <div>
                      <span className="text-[10px] font-tech font-extrabold text-[#0284C7] uppercase tracking-wider block">
                        // FLAGSHIP SHOWCASE
                      </span>
                      <h3 className="font-display font-black text-xl uppercase italic text-[#1A2332]">
                        {activeFlagship.name}
                      </h3>
                      <p className="text-xs font-tech font-bold text-slate-500 uppercase mt-0.5">
                        {activeFlagship.role}
                      </p>
                    </div>

                    <button
                      onClick={cycleFlagship}
                      className="px-3 py-1.5 bg-white hover:bg-[#DFE5EC] text-[#0284C7] border border-[#CBD5E1] text-xs font-display font-black uppercase clip-chamfer-sm cursor-pointer transition-all shadow-sm"
                    >
                      ⇄ SWAP
                    </button>
                  </div>

                  {/* Pedestal Viewport */}
                  <div className="relative w-full h-56 bg-[#DFE5EC] border border-[#CBD5E1] clip-chamfer-md flex items-center justify-center overflow-hidden shadow-inner mb-4">
                    <div className="absolute inset-0 bg-speed-lines opacity-25 pointer-events-none" />
                    <div className="absolute bottom-3 w-44 h-8 rounded-full border border-[#0284C7]/40 transform -rotate-x-70" />
                    <div className="relative z-10 w-24 h-24 bg-[#131B27] border-2 border-[#4DD9FF] rounded-2xl flex items-center justify-center shadow-[0_0_25px_rgba(77,217,255,0.4)]">
                      <span className="font-display font-black text-4xl text-[#4DD9FF]">
                        {activeFlagship.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Specs Pill */}
                <div className="p-3 bg-white border border-[#CBD5E1] clip-chamfer-sm flex items-center justify-between shadow-sm text-xs font-tech font-bold">
                  <span className="text-[#10B981]">{activeFlagship.hp} HP</span>
                  <span className="text-[#EF4444]">{activeFlagship.atk} ATK</span>
                  <span className="text-[#0284C7]">ARMOR ACTIVE</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Audio */}
          {activeTab === 'audio' && (
            <div className="max-w-3xl space-y-4">
              <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                  AUDIO TELEMETRY CONFIGURATION
                </h4>
                <p className="font-tech text-xs text-slate-500">
                  MANAGE MASTER AUDIO, MUSIC CHANNELS & REAL-TIME WEAPON SOUND EFFECTS
                </p>
              </div>

              {/* Mute All Toggle */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Mute All Audio
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Silence entire game audio without changing individual volume levels.
                  </span>
                </div>
                <button
                  onClick={onToggleMute}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    isMuted ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      isMuted ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Master Volume */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-tech font-bold">
                  <span className="text-[#1A2332]">Master Volume</span>
                  <span className="text-[#0284C7]">{isMuted ? '0%' : `${masterVol}%`}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : masterVol}
                  onChange={(e) => setMasterVol(Number(e.target.value))}
                  className="w-full h-2 bg-[#CBD5E1] rounded-lg appearance-none cursor-pointer accent-[#0284C7]"
                />
              </div>

              {/* Music Volume */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-tech font-bold">
                  <span className="text-[#1A2332]">Music Channels</span>
                  <span className="text-[#0284C7]">{isMuted ? '0%' : `${musicVol}%`}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : musicVol}
                  onChange={(e) => setMusicVol(Number(e.target.value))}
                  className="w-full h-2 bg-[#CBD5E1] rounded-lg appearance-none cursor-pointer accent-[#0284C7]"
                />
              </div>

              {/* SFX Volume */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-tech font-bold">
                  <span className="text-[#1A2332]">Weapon & Ability Sound Effects</span>
                  <span className="text-[#0284C7]">{isMuted ? '0%' : `${sfxVol}%`}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : sfxVol}
                  onChange={(e) => setSfxVol(Number(e.target.value))}
                  className="w-full h-2 bg-[#CBD5E1] rounded-lg appearance-none cursor-pointer accent-[#0284C7]"
                />
              </div>

              {/* Output Device */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Output Device
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Select audio output hardware routing.
                  </span>
                </div>
                <select
                  value={outputDevice}
                  onChange={(e) => setOutputDevice(e.target.value)}
                  className="px-3.5 py-2 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                >
                  <option>System Default</option>
                  <option>Headphones (Spatial Surround)</option>
                  <option>Studio Monitors</option>
                </select>
              </div>
            </div>
          )}

          {/* TAB 3: Video / Display */}
          {activeTab === 'video' && (
            <div className="max-w-3xl space-y-4">
              <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                  DISPLAY, VISUAL THEME & GRAPHICAL FIDELITY
                </h4>
                <p className="font-tech text-xs text-slate-500">
                  THEME PALETTE, RESOLUTION SCALING, REFRESH LIMITS & SHADER PERFORMANCE
                </p>
              </div>

              {/* Theme Palette Mode Selector */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded space-y-2.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                      Visual HUD Theme Palette
                    </span>
                    <span className="font-tech text-xs text-slate-500">
                      Switch between Cyber Dark Mecha and Light Silver Slate visual modes.
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[10px] font-tech font-extrabold uppercase clip-chamfer-sm border border-[#4DD9FF]">
                    {theme === 'dark' ? 'CYBER DARK MECHA' : 'LIGHT SILVER SLATE'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      if (onSetTheme) onSetTheme('dark');
                    }}
                    className={`p-3 rounded border-2 flex items-center gap-3 cursor-pointer transition-all ${
                      theme === 'dark'
                        ? 'bg-[#0B1019] border-[#4DD9FF] text-white shadow-[0_0_15px_rgba(77,217,255,0.4)]'
                        : 'bg-[#141B28] border-[#222E40] text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <div className="w-8 h-8 rounded bg-[#060910] border border-[#4DD9FF] flex items-center justify-center text-[#4DD9FF]">
                      🌙
                    </div>
                    <div className="text-left">
                      <span className="font-display font-black text-xs uppercase block text-white">
                        CYBER DARK MECHA
                      </span>
                      <span className="font-tech text-[9px] text-slate-400 uppercase">
                        Default Aspirant HUD
                      </span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      if (onSetTheme) onSetTheme('light');
                    }}
                    className={`p-3 rounded border-2 flex items-center gap-3 cursor-pointer transition-all ${
                      theme === 'light'
                        ? 'bg-[#E8ECF0] border-[#0284C7] text-[#1A2332] shadow-[0_0_15px_rgba(2,132,199,0.3)]'
                        : 'bg-[#DFE5EC] border-[#CBD5E1] text-slate-500 hover:border-slate-400'
                    }`}
                  >
                    <div className="w-8 h-8 rounded bg-white border border-[#0284C7] flex items-center justify-center text-[#0284C7]">
                      ☀️
                    </div>
                    <div className="text-left">
                      <span className="font-display font-black text-xs uppercase block text-[#1A2332]">
                        LIGHT SILVER SLATE
                      </span>
                      <span className="font-tech text-[9px] text-slate-500 uppercase">
                        High Contrast Slate
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Fullscreen Toggle */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Fullscreen Mode
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Use the entire display. Borderless windowed mode available.
                  </span>
                </div>
                <button
                  onClick={() => setFullscreen(!fullscreen)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    fullscreen ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      fullscreen ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Quality Preset */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Graphics Quality Preset
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Particle effects, shader textures, and post-processing level.
                  </span>
                </div>
                <select
                  value={qualityPreset}
                  onChange={(e) => setQualityPreset(e.target.value)}
                  className="px-3.5 py-2 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Ultra</option>
                </select>
              </div>

              {/* Frame Limit */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Target Frame Rate (FPS)
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Cap display frame rate to synchronize with monitor refresh.
                  </span>
                </div>
                <select
                  value={fpsLimit}
                  onChange={(e) => setFpsLimit(e.target.value)}
                  className="px-3.5 py-2 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                >
                  <option>60 FPS</option>
                  <option>120 FPS</option>
                  <option>144 FPS</option>
                  <option>Unlimited</option>
                </select>
              </div>
            </div>
          )}

          {/* TAB 4: Gameplay */}
          {activeTab === 'gameplay' && (
            <div className="max-w-3xl space-y-4">
              <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                  COMBAT & GAMEPLAY TELEMETRY
                </h4>
                <p className="font-tech text-xs text-slate-500">
                  COMBAT CONFIRMATIONS, RADAR THREAT HIGHLIGHTS & SCREEN SHAKE
                </p>
              </div>

              {/* Combat Confirmations */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Combat Confirmations
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Ask before firing ultimate abilities that spend AP or reveal stealth position.
                  </span>
                </div>
                <button
                  onClick={() => setConfirmAbilities(!confirmAbilities)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    confirmAbilities ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      confirmAbilities ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Enemy Move Highlights */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Enemy Move Highlights
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Highlight enemy attack range and radar threat sectors on hex map.
                  </span>
                </div>
                <button
                  onClick={() => setShowThreats(!showThreats)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    showThreats ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      showThreats ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Reduced Screen Shake */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Reduced Screen Shake
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Minimize viewport vibration during heavy railgun artillery impacts.
                  </span>
                </div>
                <button
                  onClick={() => setReduceShake(!reduceShake)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    reduceShake ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      reduceShake ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: Controls */}
          {activeTab === 'controls' && (
            <div className="max-w-3xl space-y-4">
              <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                  CONTROLS & KEYBINDS MAPPING
                </h4>
                <p className="font-tech text-xs text-slate-500">
                  TACTICAL MAP NAVIGATION & HOTKEY ASSIGNMENTS
                </p>
              </div>

              <div className="space-y-2">
                {[
                  { action: 'Pan Tactical Camera', key: 'RMB Drag / WASD' },
                  { action: 'Rotate Hex Battle Arena', key: 'Q / E' },
                  { action: 'Execute / End Turn', key: 'Enter / Space' },
                  { action: 'Toggle Tactical Sensor Grid', key: 'G' },
                  { action: 'Target Lock Next Mecha', key: 'Tab' },
                  { action: 'Cancel Action / Deselect', key: 'Esc' },
                ].map((kb, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm"
                  >
                    <span className="font-tech text-xs font-bold text-[#1A2332] uppercase">
                      {kb.action}
                    </span>
                    <kbd className="px-3 py-1 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded font-mono text-xs font-bold shadow-sm">
                      {kb.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: Privacy */}
          {activeTab === 'privacy' && (
            <div className="max-w-3xl space-y-4">
              <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                  DATA TELEMETRY & PRIVACY
                </h4>
                <p className="font-tech text-xs text-slate-500">
                  SECURITY COMPLIANCE & ANONYMOUS USAGE REPORTING
                </p>
              </div>

              <div className="p-4 bg-white border border-[#CBD5E1] rounded shadow-sm">
                <span className="font-display font-bold text-xs uppercase text-[#0284C7] block mb-1">
                  TELEMETRY STATUS: COMPLIANT
                </span>
                <p className="font-tech text-xs text-slate-600">
                  Minimal client analytics active (crash diagnostics & cluster latency synchronization only).
                </p>
              </div>

              {/* Anonymous Usage Stats */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Allow Anonymous Match Statistics
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Contribute anonymized battle damage telemetry to improve game balance.
                  </span>
                </div>
                <button
                  onClick={() => setAnonStats(!anonStats)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    anonStats ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      anonStats ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Personalized Tips */}
              <div className="p-4 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
                <div>
                  <span className="font-display font-bold text-sm uppercase text-[#1A2332] block">
                    Personalized Tactical Tips in Menus
                  </span>
                  <span className="font-tech text-xs text-slate-500">
                    Display situational advice based on your most deployed battleframes.
                  </span>
                </div>
                <button
                  onClick={() => setPersonalizedTips(!personalizedTips)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    personalizedTips ? 'bg-[#0284C7]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      personalizedTips ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
