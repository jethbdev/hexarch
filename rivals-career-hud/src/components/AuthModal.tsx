import React, { useState } from 'react';
import { PlayerProfile } from '../types';
import { RivalsEmblem } from './HudIcons';
import { X, User, Key, Mail, Shield, Check, LogIn, UserPlus, Lock, Sparkles, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
}

const AVATAR_OPTIONS = [
  { id: 'default', name: 'Vanguard Gold', color: 'from-amber-400 to-yellow-600' },
  { id: 'cobalt', name: 'Cobalt SpecOps', color: 'from-blue-500 to-indigo-700' },
  { id: 'cyan', name: 'Cyber Ghost', color: 'from-cyan-400 to-teal-700' },
  { id: 'emerald', name: 'Emerald Sentinel', color: 'from-emerald-400 to-green-700' },
  { id: 'crimson', name: 'Crimson Valkyrie', color: 'from-rose-500 to-red-800' },
  { id: 'purple', name: 'Void Sovereign', color: 'from-purple-500 to-fuchsia-900' },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
}) => {
  // Tab Switcher state: 'LOGIN' or 'REGISTER'
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Form Fields
  const [callsign, setCallsign] = useState(profile.name);
  const [email, setEmail] = useState(profile.email || 'crunchwrap.command@fleet.net');
  const [password, setPassword] = useState('••••••••••••');
  const [clearancePin, setClearancePin] = useState('7702');
  const [selectedAvatar, setSelectedAvatar] = useState('default');
  const [rememberTerminal, setRememberTerminal] = useState(true);

  // Status message
  const [feedback, setFeedback] = useState<{ type: 'SUCCESS' | 'ERROR'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!callsign.trim()) {
      setFeedback({ type: 'ERROR', text: 'Operative callsign cannot be empty.' });
      return;
    }

    if (authMode === 'LOGIN') {
      onUpdateProfile({
        name: callsign.trim(),
        email: email.trim(),
        isLoggedIn: true,
      });
      setFeedback({
        type: 'SUCCESS',
        text: `Operative [${callsign}] verified. Clearance credentials accepted.`,
      });
    } else {
      // REGISTER
      const generatedUid = '1000' + Math.floor(10000 + Math.random() * 90000);
      onUpdateProfile({
        name: callsign.trim(),
        email: email.trim(),
        uid: generatedUid,
        level: 1,
        currentXp: 0,
        currency: (profile.currency || 0) + 1000, // 1000 sign-up bonus credits!
        isLoggedIn: true,
      });
      setFeedback({
        type: 'SUCCESS',
        text: `New Callsign Registered! +1,000 Sign-up Requisition Credits credited.`,
      });
    }

    setTimeout(() => {
      setFeedback(null);
      onClose();
    }, 1200);
  };

  const handleSignOut = () => {
    onUpdateProfile({
      isLoggedIn: false,
    });
    setFeedback({
      type: 'SUCCESS',
      text: 'Operative signed out. Terminal locked in Guest mode.',
    });
    setTimeout(() => {
      setFeedback(null);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-lg bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                OPERATIVE TERMINAL AUTHENTICATION
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Fleet Security & Combat Identity Protocol
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Page Switcher Tabs: SIGN IN vs CREATE ACCOUNT */}
        <div className="p-4 bg-[#090d16] border-b border-[#1c2738]">
          <div className="grid grid-cols-2 gap-2 bg-[#121a28] p-1 border border-[#1e2a3c]">
            <button
              type="button"
              onClick={() => {
                setAuthMode('LOGIN');
                setFeedback(null);
              }}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-black uppercase tracking-wider font-hud transition-all cursor-pointer ${
                authMode === 'LOGIN'
                  ? 'bg-[#f5c518] text-black shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>SIGN IN / LOGIN</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthMode('REGISTER');
                setFeedback(null);
              }}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-black uppercase tracking-wider font-hud transition-all cursor-pointer ${
                authMode === 'REGISTER'
                  ? 'bg-cyan-400 text-black shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>CREATE ACCOUNT</span>
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-[#0d131f]">
          {/* Feedback Banner */}
          {feedback && (
            <div
              className={`p-3 text-xs font-bold font-hud flex items-center gap-2 border ${
                feedback.type === 'SUCCESS'
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                  : 'bg-rose-950/80 border-rose-500 text-rose-300'
              }`}
            >
              {feedback.type === 'SUCCESS' ? (
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Callsign Handle */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                OPERATIVE CALLSIGN / HANDLE
              </span>
              <span className="text-[10px] font-mono text-slate-500">REQUIRED</span>
            </label>
            <input
              type="text"
              required
              maxLength={16}
              value={callsign}
              onChange={(e) => setCallsign(e.target.value)}
              placeholder="e.g. Crunchwrap, ShadowPilot"
              className="w-full bg-[#090e17] border border-[#1b283b] focus:border-cyan-400 px-3.5 py-2.5 text-sm text-white font-mono uppercase focus:outline-none transition-colors"
            />
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              SECURE FLEET COMMS EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="pilot@fleetcommand.net"
              className="w-full bg-[#090e17] border border-[#1b283b] focus:border-cyan-400 px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none transition-colors"
            />
          </div>

          {/* Password & Clearance PIN */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-400" />
                PASSWORD
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#090e17] border border-[#1b283b] focus:border-amber-400 px-3.5 py-2 text-sm text-white font-mono focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                SECURITY PIN (4 DIGIT)
              </label>
              <input
                type="text"
                maxLength={4}
                value={clearancePin}
                onChange={(e) => setClearancePin(e.target.value)}
                className="w-full bg-[#090e17] border border-[#1b283b] focus:border-amber-400 px-3.5 py-2 text-sm text-amber-300 font-mono text-center font-bold focus:outline-none"
              />
            </div>
          </div>

          {/* Avatar Option (Visible in Register Mode) */}
          {authMode === 'REGISTER' && (
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-300 uppercase font-hud mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                SELECT OPERATIVE EMBLEM COLOR
              </label>
              <div className="grid grid-cols-6 gap-2">
                {AVATAR_OPTIONS.map((avatar) => (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar.id)}
                    className={`h-10 rounded-none bg-gradient-to-br ${avatar.color} flex items-center justify-center border transition-transform cursor-pointer ${
                      selectedAvatar === avatar.id
                        ? 'border-white scale-110 shadow-[0_0_10px_rgba(255,255,255,0.6)]'
                        : 'border-white/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <RivalsEmblem className="w-5 h-5 text-white" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberTerminal}
                onChange={(e) => setRememberTerminal(e.target.checked)}
                className="rounded-none accent-cyan-400"
              />
              <span className="font-hud uppercase text-[11px]">Remember Operative Session</span>
            </label>

            <span className="text-slate-500 font-mono text-[10px]">ENCRYPTION: AES-256</span>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#1b283b] flex items-center justify-between gap-3">
            {profile.isLoggedIn !== false ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900/80 border border-rose-700/60 text-rose-300 text-xs font-bold font-hud uppercase transition-colors cursor-pointer"
              >
                DISCONNECT SESSION
              </button>
            ) : (
              <div className="text-[11px] text-slate-500 font-mono">GUEST OPERATIVE</div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-[#1b2536] hover:bg-[#26344b] text-slate-200 font-bold uppercase text-xs font-hud tracking-wider transition-colors cursor-pointer border border-[#2c3d58]"
              >
                CANCEL
              </button>

              <button
                type="submit"
                className={`px-6 py-2 text-xs font-black uppercase tracking-wider font-hud transition-all cursor-pointer shadow ${
                  authMode === 'LOGIN'
                    ? 'bg-[#f5c518] hover:bg-[#eab308] text-black'
                    : 'bg-cyan-400 hover:bg-cyan-300 text-black'
                }`}
              >
                {authMode === 'LOGIN' ? 'VERIFY & SIGN IN' : 'REGISTER & CLAIM +1,000 CR'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
