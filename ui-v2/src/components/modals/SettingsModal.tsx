import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Volume2,
  VolumeX,
  Monitor,
  Gamepad2,
  Shield,
  Keyboard,
  Lock,
  User,
  LogOut,
  Check,
  ChevronRight,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { RankIcon } from '../common/RankIcon';
import { soundEngine } from '../../tokens/theme';
import { PlayerProfile } from '../../types';

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  player?: PlayerProfile;
  onSignOut?: () => void;
  onOpenAdmin?: () => void;
}

type SettingsTab = 'audio' | 'video' | 'gameplay' | 'controls' | 'privacy' | 'profile';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  isMuted,
  onToggleMute,
  player,
  onSignOut,
  onOpenAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('audio');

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

  if (!isOpen) return null;

  const navGroups: Array<{
    title: string;
    items: Array<{ id: SettingsTab; label: string; icon: React.ReactNode }>;
  }> = [
    {
      title: 'ACCOUNT',
      items: [{ id: 'profile', label: 'Operative Profile', icon: <User className="w-3.5 h-3.5" /> }],
    },
    {
      title: 'GAME',
      items: [
        { id: 'audio', label: 'Audio Telemetry', icon: <Volume2 className="w-3.5 h-3.5" /> },
        { id: 'video', label: 'Display & Video', icon: <Monitor className="w-3.5 h-3.5" /> },
        { id: 'gameplay', label: 'Combat Gameplay', icon: <Gamepad2 className="w-3.5 h-3.5" /> },
      ],
    },
    {
      title: 'INPUT',
      items: [{ id: 'controls', label: 'Controls & Keybinds', icon: <Keyboard className="w-3.5 h-3.5" /> }],
    },
    {
      title: 'PRIVACY',
      items: [{ id: 'privacy', label: 'Data & Privacy', icon: <Lock className="w-3.5 h-3.5" /> }],
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0D141F]/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          className="relative w-full max-w-4xl h-[620px] bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_0_40px_rgba(77,217,255,0.4)] flex flex-col overflow-hidden"
        >
          {/* Background Ambient Grid */}
          <div className="absolute inset-0 bg-speed-lines opacity-25 pointer-events-none" />

          {/* Modal Header */}
          <div className="relative z-10 px-6 py-3.5 bg-[#DFE5EC] border-b border-[#CBD5E1] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-[#0284C7] rotate-45 shadow-[0_0_8px_#0284C7]" />
              <div>
                <h3 className="font-display font-black text-lg sm:text-xl uppercase italic tracking-wider text-[#1A2332] leading-none">
                  SYSTEM & PROTOCOL CONFIGURATION
                </h3>
                <span className="font-tech text-[10px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">
                  SETTINGS TELEMETRY & CONTROLS MAPPING
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              title="Close (Esc)"
              className="w-8 h-8 rounded bg-[#131B27] hover:bg-[#1A2332] text-white hover:text-[#4DD9FF] border border-[#2B3B52] flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body: Left Sidebar + Right Content Pane */}
          <div className="relative z-10 flex-1 flex overflow-hidden">
            {/* Left Sidebar Navigation */}
            <aside className="w-56 sm:w-64 bg-[#DFE5EC] border-r border-[#CBD5E1] p-3 flex flex-col justify-between shrink-0 overflow-y-auto custom-scrollbar">
              <div className="flex flex-col gap-4">
                {navGroups.map((group, gIdx) => (
                  <div key={gIdx}>
                    <span className="font-mono text-[9px] font-bold text-slate-500 uppercase tracking-widest px-2 block mb-1">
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
                            className={`flex items-center gap-2.5 px-3 py-2 text-xs font-display font-black uppercase tracking-wider text-left clip-chamfer-sm transition-all cursor-pointer ${
                              isActive
                                ? 'bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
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

              {/* Bottom Logout & Admin Gateway */}
              <div className="pt-3 border-t border-[#CBD5E1] flex flex-col gap-1.5">
                {onOpenAdmin && (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenAdmin();
                    }}
                    className="flex items-center justify-between px-3 py-1.5 bg-[#CBD5E1] hover:bg-white text-[#0284C7] border border-[#94A3B8] text-[10px] font-tech font-bold uppercase rounded cursor-pointer transition-colors"
                  >
                    <span>MISSION CONTROL /ADMIN</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    if (onSignOut) onSignOut();
                    else onClose();
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 border border-red-300 text-xs font-display font-black uppercase tracking-wider rounded cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>LOG OUT OPERATIVE</span>
                </button>
              </div>
            </aside>

            {/* Right Settings Content Section */}
            <main className="flex-1 p-5 sm:p-6 overflow-y-auto custom-scrollbar bg-[#E8ECF0]">
              {/* Profile Section */}
              {activeTab === 'profile' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      OPERATIVE IDENTITY DOSSIER
                    </h4>
                    <p className="font-tech text-xs text-slate-500">
                      TELEMETRY, CLEARANCE LEVEL & CALLSIGN CONFIGURATION
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-[#CBD5E1] clip-chamfer-md flex items-center gap-4 shadow-sm">
                    <div className="relative">
                      <div className="w-14 h-14 bg-[#131B27] border-2 border-[#4DD9FF] rounded-lg flex items-center justify-center text-xl font-black text-[#4DD9FF]">
                        {player?.name?.charAt(0) || 'K'}
                      </div>
                      <div className="absolute -bottom-1 -right-1">
                        <RankIcon rank="aspirant_grandmaster" size="xs" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-black text-lg uppercase text-[#1A2332]">
                          {player?.name || 'KIRIN_07'}
                        </h4>
                        <span className="font-mono text-xs text-slate-500">
                          UID: {player?.userId || '100004135'}
                        </span>
                      </div>
                      <p className="font-tech text-xs text-[#0284C7] font-bold uppercase">
                        {player?.title || 'Apex Cyber Vanguard'} • ASPIRANT GRANDMASTER
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-white border border-[#CBD5E1] rounded text-center shadow-sm">
                      <span className="text-[10px] font-tech text-slate-500 uppercase block">LEVEL</span>
                      <span className="font-display font-black text-lg text-[#1A2332]">Lv. {player?.level || 42}</span>
                    </div>
                    <div className="p-3 bg-white border border-[#CBD5E1] rounded text-center shadow-sm">
                      <span className="text-[10px] font-tech text-slate-500 uppercase block">WIN RATE</span>
                      <span className="font-display font-black text-lg text-[#10B981]">{player?.winRate || 68.4}%</span>
                    </div>
                    <div className="p-3 bg-white border border-[#CBD5E1] rounded text-center shadow-sm">
                      <span className="text-[10px] font-tech text-slate-500 uppercase block">RANK RATING</span>
                      <span className="font-display font-black text-lg text-[#0284C7]">3,385 RR</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Audio Section */}
              {activeTab === 'audio' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      AUDIO TELEMETRY CONFIGURATION
                    </h4>
                    <p className="font-tech text-xs text-slate-500">
                      MANAGE MASTER AUDIO, MUSIC CHANNELS & REAL-TIME WEAPON SOUND EFFECTS
                    </p>
                  </div>

                  {/* Mute All Toggle */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded space-y-1.5 shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                      className="px-3 py-1.5 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                    >
                      <option>System Default</option>
                      <option>Headphones (Spatial Surround)</option>
                      <option>Studio Monitors</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Video Section */}
              {activeTab === 'video' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      DISPLAY & GRAPHICAL FIDELITY
                    </h4>
                    <p className="font-tech text-xs text-slate-500">
                      RESOLUTION SCALING, REFRESH LIMITS & SHADER PERFORMANCE
                    </p>
                  </div>

                  {/* Fullscreen Toggle */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                      className="px-3 py-1.5 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Ultra</option>
                    </select>
                  </div>

                  {/* Frame Limit */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                      className="px-3 py-1.5 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded text-xs font-tech font-bold focus:outline-none focus:border-[#0284C7]"
                    >
                      <option>60 FPS</option>
                      <option>120 FPS</option>
                      <option>144 FPS</option>
                      <option>Unlimited</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Gameplay Section */}
              {activeTab === 'gameplay' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      COMBAT & GAMEPLAY TELEMETRY
                    </h4>
                    <p className="font-tech text-xs text-slate-500">
                      COMBAT CONFIRMATIONS, RADAR THREAT HIGHLIGHTS & SCREEN SHAKE
                    </p>
                  </div>

                  {/* Combat Confirmations */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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

                  {/* Enemy Threat Highlights */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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

              {/* Controls Section */}
              {activeTab === 'controls' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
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
                        className="p-3 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm"
                      >
                        <span className="font-tech text-xs font-bold text-[#1A2332] uppercase">
                          {kb.action}
                        </span>
                        <kbd className="px-2.5 py-1 bg-[#DFE5EC] text-[#1A2332] border border-[#CBD5E1] rounded font-mono text-xs font-bold shadow-sm">
                          {kb.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Privacy Section */}
              {activeTab === 'privacy' && (
                <div className="space-y-4">
                  <div className="border-b border-[#CBD5E1] pb-2 mb-3">
                    <h4 className="font-display font-black text-base uppercase text-[#1A2332]">
                      DATA TELEMETRY & PRIVACY
                    </h4>
                    <p className="font-tech text-xs text-slate-500">
                      SECURITY COMPLIANCE & ANONYMOUS USAGE REPORTING
                    </p>
                  </div>

                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded shadow-sm">
                    <span className="font-display font-bold text-xs uppercase text-[#0284C7] block mb-1">
                      TELEMETRY STATUS: COMPLIANT
                    </span>
                    <p className="font-tech text-xs text-slate-600">
                      Minimal client analytics active (crash diagnostics & cluster latency synchronization only).
                    </p>
                  </div>

                  {/* Anonymous Usage Stats */}
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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
                  <div className="p-3.5 bg-white border border-[#CBD5E1] rounded flex items-center justify-between shadow-sm">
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

          {/* Modal Footer */}
          <div className="relative z-10 px-6 py-3 bg-[#DFE5EC] border-t border-[#CBD5E1] flex items-center justify-between">
            <span className="font-mono text-[10px] text-slate-500 uppercase">
              ASPIRANT HUD // CONFIG REVISION 4.2
            </span>

            <HudButton
              variant="cta"
              size="md"
              glow
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
            >
              SAVE & APPLY CHANGES
            </HudButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
