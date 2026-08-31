import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { RivalsEmblem } from './HudIcons';
import {
  Shield,
  KeyRound,
  UserCheck,
  UserPlus,
  Lock,
  Mail,
  Fingerprint,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Terminal,
  Cpu,
  Radio,
  Zap,
} from 'lucide-react';

interface AuthPageProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onReturnToGame: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  profile,
  onUpdateProfile,
  onReturnToGame,
}) => {
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Form states
  const [callsign, setCallsign] = useState(profile.name || 'Crunchwrap');
  const [email, setEmail] = useState(profile.email || 'crunchwrap.command@fleet.net');
  const [password, setPassword] = useState('••••••••••••');
  const [clearancePin, setClearancePin] = useState('4135');
  const [selectedEmblemColor, setSelectedEmblemColor] = useState('#facc15');
  const [rememberSession, setRememberSession] = useState(true);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const EMBLEM_COLORS = [
    { name: 'Imperial Gold', hex: '#facc15' },
    { name: 'Plasma Cyan', hex: '#06b6d4' },
    { name: 'Crimson Vanguard', hex: '#ef4444' },
    { name: 'Emerald Sentinel', hex: '#10b981' },
    { name: 'Cosmic Violet', hex: '#a855f7' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessNotice(null);

    setTimeout(() => {
      setIsLoading(false);
      if (authMode === 'REGISTER') {
        const generatedUid = '1000' + Math.floor(10000 + Math.random() * 90000);
        onUpdateProfile({
          name: callsign.trim() || 'Operative',
          email: email.trim(),
          uid: generatedUid,
          isLoggedIn: true,
          currency: profile.currency + 1000,
        });
        setSuccessNotice(`OPERATIVE IDENTITY INITIALIZED! +1,000 REQUISITION CREDITS GRANTED. UID: ${generatedUid}`);
      } else {
        onUpdateProfile({
          name: callsign.trim() || 'Crunchwrap',
          email: email.trim(),
          isLoggedIn: true,
        });
        setSuccessNotice('SECURITY CLEARANCE CONFIRMED. OPERATIVE CREDENTIALS SYNCHRONIZED.');
      }

      setTimeout(() => {
        onReturnToGame();
      }, 1200);
    }, 800);
  };

  const handleGuestLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onUpdateProfile({
        name: 'Cadet-' + Math.floor(100 + Math.random() * 900),
        isLoggedIn: true,
      });
      onReturnToGame();
    }, 500);
  };

  return (
    <div className="relative w-full h-full min-h-[620px] flex flex-col justify-between overflow-y-auto bg-[#070a10] text-slate-200 select-none p-4 sm:p-8">
      {/* Background Cyber Grid & Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#111a2e] via-[#070b14] to-[#04060a] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#223355 1px, transparent 1px), linear-gradient(90deg, #223355 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Top Header Bar */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between border-b border-[#1c283c] pb-4">
        <button
          onClick={onReturnToGame}
          className="flex items-center gap-2 px-4 py-2 bg-[#121927] hover:bg-[#1d293d] border border-[#24334a] text-slate-300 hover:text-white font-hud text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer"
          style={{ transform: 'skewX(-8deg)' }}
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" style={{ transform: 'skewX(8deg)' }} />
          <span style={{ transform: 'skewX(8deg)' }}>RETURN TO BRIDGE</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-[0_0_12px_rgba(245,197,24,0.4)]">
            <RivalsEmblem className="w-6 h-6 text-black" color="#000000" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-black italic tracking-widest text-white font-hud uppercase">
              FLEET OPERATIVE ACCESS PORTAL
            </span>
            <span className="text-[10px] font-mono text-cyan-400">SECURE PROTOCOL v4.9 // AUTHENTICATION</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">NETWORK: ENCRYPTED</span>
        </div>
      </div>

      {/* Main Terminal Body */}
      <div className="relative z-10 w-full max-w-5xl mx-auto my-auto py-6 grid grid-cols-12 gap-6 items-center">
        {/* Left Side: Operative Badge Hologram & Terminal Diagnostics */}
        <div className="col-span-12 lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#0c121e]/90 border border-[#1d2a3f] shadow-2xl relative">
          <div className="w-full flex items-center justify-between border-b border-[#1f2d44] pb-2 mb-6">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-slate-300">OPERATIVE DOSSIER TERMINAL</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">STATUS: READY</span>
          </div>

          {/* Large Emblem Preview */}
          <div className="relative my-4 group">
            <div
              className="w-32 h-32 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all duration-300 relative"
              style={{
                backgroundColor: selectedEmblemColor,
                clipPath: 'polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%)',
              }}
            >
              <RivalsEmblem className="w-20 h-20 text-black drop-shadow-md" color="#000000" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#090d16] border border-[#2b3a52] px-3 py-0.5 text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest whitespace-nowrap">
              CLEARANCE LV.{profile.level}
            </div>
          </div>

          {/* Identity Parameters */}
          <div className="w-full mt-6 space-y-2 font-mono text-xs text-slate-400 bg-[#080d16] p-3 border border-[#162030]">
            <div className="flex justify-between">
              <span>CALLSIGN:</span>
              <span className="text-white font-bold">{callsign || 'CRUNCHWRAP'}</span>
            </div>
            <div className="flex justify-between">
              <span>FLEET UID:</span>
              <span className="text-cyan-400">{profile.uid}</span>
            </div>
            <div className="flex justify-between">
              <span>CURRENT RANK:</span>
              <span className="text-amber-400">ENSIGN (350 RR)</span>
            </div>
            <div className="flex justify-between">
              <span>SECURITY PROTOCOL:</span>
              <span className="text-emerald-400">256-BIT QUANTUM</span>
            </div>
          </div>
        </div>

        {/* Right Side: Login / Register Form */}
        <div className="col-span-12 lg:col-span-7 flex flex-col bg-[#0e1524]/95 border border-[#23334d] p-6 sm:p-8 shadow-2xl relative">
          {/* Top Switcher Tabs */}
          <div className="flex items-center gap-2 mb-6 border-b border-[#213047] pb-4">
            <button
              onClick={() => setAuthMode('LOGIN')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 font-hud font-black italic uppercase text-sm sm:text-base tracking-wider transition-all cursor-pointer ${
                authMode === 'LOGIN'
                  ? 'bg-[#f5c518] text-black shadow-[0_0_15px_rgba(245,197,24,0.4)]'
                  : 'bg-[#141d2d] text-slate-400 hover:text-white hover:bg-[#1a263a]'
              }`}
              style={{ transform: 'skewX(-8deg)' }}
            >
              <UserCheck className="w-4 h-4" style={{ transform: 'skewX(8deg)' }} />
              <span style={{ transform: 'skewX(8deg)' }}>OPERATIVE LOGIN</span>
            </button>

            <button
              onClick={() => setAuthMode('REGISTER')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 font-hud font-black italic uppercase text-sm sm:text-base tracking-wider transition-all cursor-pointer ${
                authMode === 'REGISTER'
                  ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'bg-[#141d2d] text-slate-400 hover:text-white hover:bg-[#1a263a]'
              }`}
              style={{ transform: 'skewX(-8deg)' }}
            >
              <UserPlus className="w-4 h-4" style={{ transform: 'skewX(8deg)' }} />
              <span style={{ transform: 'skewX(8deg)' }}>NEW RECRUIT / SIGN UP</span>
            </button>
          </div>

          {/* Notification Feedback */}
          {successNotice && (
            <div className="mb-4 p-3 bg-emerald-950/80 border border-emerald-500/80 text-emerald-300 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Callsign Input */}
            <div>
              <label className="block text-xs font-hud font-bold text-slate-300 uppercase tracking-wider mb-1">
                OPERATIVE CALLSIGN (HANDLE)
              </label>
              <div className="relative flex items-center">
                <Shield className="absolute left-3 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  placeholder="e.g. Crunchwrap, ShadowStrike"
                  className="w-full pl-9 pr-3 py-2 bg-[#090e18] border border-[#263750] focus:border-cyan-400 text-white text-sm font-hud tracking-wide outline-none transition-colors"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-hud font-bold text-slate-300 uppercase tracking-wider mb-1">
                FLEET COMMS EMAIL
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operative@fleet.net"
                  className="w-full pl-9 pr-3 py-2 bg-[#090e18] border border-[#263750] focus:border-cyan-400 text-white text-sm font-mono outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password & Clearance PIN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-hud font-bold text-slate-300 uppercase tracking-wider mb-1">
                  SECURITY PASSPHRASE
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#090e18] border border-[#263750] focus:border-cyan-400 text-white text-sm font-mono outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-hud font-bold text-slate-300 uppercase tracking-wider mb-1">
                  4-DIGIT CLEARANCE PIN
                </label>
                <div className="relative flex items-center">
                  <KeyRound className="absolute left-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    maxLength={4}
                    value={clearancePin}
                    onChange={(e) => setClearancePin(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#090e18] border border-[#263750] focus:border-cyan-400 text-white text-sm font-mono tracking-widest outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Emblem Color Picker (if registering) */}
            {authMode === 'REGISTER' && (
              <div>
                <label className="block text-xs font-hud font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  INITIAL EMBLEM FREQUENCY COLOR
                </label>
                <div className="flex items-center gap-3">
                  {EMBLEM_COLORS.map((c) => (
                    <button
                      type="button"
                      key={c.hex}
                      onClick={() => setSelectedEmblemColor(c.hex)}
                      className={`w-8 h-8 rounded-none border-2 transition-all cursor-pointer flex items-center justify-center ${
                        selectedEmblemColor === c.hex ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Remember Session */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200">
                <input
                  type="checkbox"
                  checked={rememberSession}
                  onChange={(e) => setRememberSession(e.target.checked)}
                  className="accent-cyan-400 rounded-none w-3.5 h-3.5 cursor-pointer"
                />
                <span>Persist Terminal Session</span>
              </label>

              <button
                type="button"
                onClick={handleGuestLogin}
                className="text-cyan-400 hover:underline font-mono"
              >
                Instant Cadet Login (Skip)
              </button>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={isLoading}
                className={`flex-1 py-3 font-hud font-black italic uppercase text-base tracking-wider transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2 ${
                  authMode === 'REGISTER'
                    ? 'bg-cyan-400 hover:bg-cyan-300 text-black shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                    : 'bg-[#f5c518] hover:bg-yellow-400 text-black shadow-[0_0_20px_rgba(245,197,24,0.4)]'
                }`}
                style={{ transform: 'skewX(-8deg)' }}
              >
                <span style={{ transform: 'skewX(8deg)' }} className="flex items-center gap-2">
                  {isLoading ? (
                    <span>TRANSMITTING CREDENTIALS...</span>
                  ) : authMode === 'REGISTER' ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>INITIALIZE OPERATIVE ACCOUNT (+1,000 CR)</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>AUTHENTICATE & ENTER BRIDGE</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between border-t border-[#1c283c] pt-3 text-[11px] font-mono text-slate-500">
        <span>MARVEL RIVALS // OPERATIVE AUTHENTICATION SYSTEM</span>
        <span>CONNECTED REGION: AUTO-DETECT (US-EAST / VIRGINIA)</span>
      </div>
    </div>
  );
};
