import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  LogIn,
  Shield,
  KeyRound,
  UserPlus,
  Terminal,
  Zap,
  Check,
  ChevronRight,
  Lock,
  Radio,
  Globe,
} from 'lucide-react';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';

export interface AuthScreenProps {
  onAuthenticate?: (callsign: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticate }) => {
  const [mode, setMode] = useState<'signin' | 'signup' | 'guest'>('signin');
  const [callsign, setCallsign] = useState('KIRIN_07');
  const [passcode, setPasscode] = useState('••••••••••••');
  const [isConnectingWallet, setIsConnectingWallet] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playCta();
    if (onAuthenticate) {
      onAuthenticate(callsign);
    }
  };

  const handleWalletConnect = () => {
    soundEngine.playClick();
    setIsConnectingWallet(true);
    setTimeout(() => {
      setIsConnectingWallet(false);
      if (onAuthenticate) onAuthenticate('0x71A...4F82');
    }, 1200);
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex items-center justify-center select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="normal" withParticles={true} />

      <div className="relative z-20 w-full max-w-xl">
        {/* Main Neural Uplink Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 sm:p-8 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_20px_50px_rgba(13,20,31,0.3),0_0_30px_rgba(77,217,255,0.4)]"
        >
          {/* Top Holographic Emblem Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 bg-[#131B27] border-2 border-[#4DD9FF] clip-chamfer-md flex items-center justify-center text-[#4DD9FF] shadow-[0_0_18px_rgba(77,217,255,0.5)] mb-3">
              <Zap className="w-7 h-7 animate-pulse" />
            </div>

            <span className="text-[10px] font-tech font-extrabold text-[#0284C7] uppercase tracking-widest">
              SECURE NEURAL SYNC // PROTOCOL 4.2
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#1A2332] mt-1">
              OPERATIVE AUTHENTICATION
            </h2>
            <p className="text-xs font-tech text-slate-500 uppercase tracking-wide mt-0.5">
              ESTABLISH DIRECT COMMAND LINK TO SECTOR-07 COMBAT MECHA NETWORK
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center justify-center gap-1.5 p-1 bg-[#131B27] rounded-full border border-[#2B3B52] mb-6">
            {[
              { id: 'signin' as const, label: 'COMMAND SIGN IN' },
              { id: 'signup' as const, label: 'NEW OPERATIVE' },
              { id: 'guest' as const, label: 'GUEST ACCESS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playClick();
                  setMode(tab.id);
                }}
                className={`px-3.5 py-1 rounded-full text-[11px] font-bold font-display uppercase tracking-wider transition-all cursor-pointer ${
                  mode === tab.id
                    ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[10px] font-tech font-extrabold text-slate-600 uppercase block mb-1">
                OPERATIVE CALLSIGN / NEURAL ID
              </label>
              <input
                type="text"
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                placeholder="ENTER CALLSIGN..."
                className="w-full py-2.5 px-3 text-xs font-tech font-bold uppercase tracking-wider bg-white text-[#1A2332] border-2 border-[#CBD5E1] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm shadow-inner"
              />
            </div>

            {mode !== 'guest' && (
              <div>
                <label className="text-[10px] font-tech font-extrabold text-slate-600 uppercase block mb-1">
                  SECURITY CYPHER PASSKEY
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="ENTER CYPHER..."
                  className="w-full py-2.5 px-3 text-xs font-tech font-bold uppercase tracking-wider bg-white text-[#1A2332] border-2 border-[#CBD5E1] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm shadow-inner"
                />
              </div>
            )}

            {/* Primary Action Button */}
            <HudButton
              variant="cta"
              size="lg"
              glow
              type="submit"
              leftIcon={<LogIn className="w-5 h-5 text-[#4DD9FF]" />}
              className="w-full mt-2 text-base font-black py-3.5"
            >
              {mode === 'signin'
                ? 'INITIALIZE NEURAL LINK'
                : mode === 'signup'
                ? 'ENROLL NEW OPERATIVE'
                : 'ENTER AS SIMULATION GUEST'}
            </HudButton>

            {/* Web3 / Hardware Key Alternative */}
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-300"></div>
              <span className="flex-shrink mx-3 text-[10px] font-tech font-bold text-slate-400 uppercase">
                OR CONNECT HARDWARE WALLET
              </span>
              <div className="flex-grow border-t border-slate-300"></div>
            </div>

            <button
              type="button"
              onClick={handleWalletConnect}
              disabled={isConnectingWallet}
              className="w-full py-2.5 px-4 bg-[#131B27] hover:bg-[#1A2332] text-white border-2 border-[#2B3B52] hover:border-[#4DD9FF] clip-chamfer-sm text-xs font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
            >
              <KeyRound className="w-4 h-4 text-[#4DD9FF]" />
              <span>{isConnectingWallet ? 'SYNCHRONIZING WALLET...' : 'CONNECT WEB3 NEURAL WALLET'}</span>
            </button>
          </form>

          {/* Security Terminal Status Tag */}
          <div className="mt-5 pt-3 border-t border-[#1A2332]/10 flex items-center justify-between text-[10px] font-tech text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
              SECTOR-07 ONLINE • 24MS LATENCY
            </span>
            <span>ENCRYPTION // AES-GCM 256</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
