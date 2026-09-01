import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Server,
  Bot,
  Sliders,
  Radio,
  AlertCircle,
  Database,
  Users,
  Eye,
  CheckCircle2,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { FilterTabs } from '../common/FilterTabs';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { ADMIN_SERVER_NODES } from '../../data/mockData';

export const AdminScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'servers' | 'bots' | 'economy' | 'broadcast'>('servers');
  const [botAggression, setBotAggression] = useState(75);
  const [flankingWeight, setFlankingWeight] = useState(80);
  const [retreatThreshold, setRetreatThreshold] = useState(25);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [isBroadcastSent, setIsBroadcastSent] = useState(false);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    soundEngine.playPurchase();
    setIsBroadcastSent(true);
    setTimeout(() => {
      setIsBroadcastSent(false);
      setBroadcastMessage('');
    }, 2500);
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
              MISSION CONTROL // SECTOR ADMIN OVERSIGHT
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
            SERVER NODES, AI SIMULATION TUNING, ECONOMY BALANCE & GLOBAL BROADCASTS
          </p>
        </div>

        {/* Unified FilterTabs Selector */}
        <FilterTabs
          tabs={[
            { key: 'servers' as const, label: 'SERVER NODES', icon: <Server className="w-3.5 h-3.5" /> },
            { key: 'bots' as const, label: 'AI BOT TUNING', icon: <Bot className="w-3.5 h-3.5" /> },
            { key: 'economy' as const, label: 'ECONOMY TELEMETRY', icon: <Database className="w-3.5 h-3.5" /> },
            { key: 'broadcast' as const, label: 'GLOBAL BROADCAST', icon: <Radio className="w-3.5 h-3.5" /> },
          ]}
          active={activeTab}
          onChange={(k) => setActiveTab(k as 'servers' | 'bots' | 'economy' | 'broadcast')}
          size="sm"
        />
      </div>

      {/* Main Admin Content Matrix */}
      <div className="relative z-20">
        {/* Servers Tab */}
        {activeTab === 'servers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ADMIN_SERVER_NODES.map((node) => (
              <div
                key={node.id}
                className="p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-tr flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[9px] font-tech font-extrabold uppercase rounded">
                      REGION // {node.region}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-tech font-bold text-[#10b981]">
                      <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                      {node.status}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-lg uppercase text-[#1A2332]">
                    {node.name}
                  </h3>

                  <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                    <div className="p-2 bg-white rounded border border-[#CBD5E1]">
                      <span className="text-[9px] font-tech font-bold text-slate-500 uppercase block">LATENCY</span>
                      <span className="text-base font-display font-black text-[#10b981]">{node.pingMs} MS</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-[#CBD5E1]">
                      <span className="text-[9px] font-tech font-bold text-slate-500 uppercase block">SERVER LOAD</span>
                      <span className="text-base font-display font-black text-[#0284C7]">{node.loadPct}%</span>
                    </div>
                    <div className="p-2 bg-white rounded border border-[#CBD5E1]">
                      <span className="text-[9px] font-tech font-bold text-slate-500 uppercase block">ACTIVE MATCHES</span>
                      <span className="text-base font-display font-black text-[#1A2332]">{node.activeMatches.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-300 flex items-center justify-between">
                  <span className="text-[10px] font-tech text-slate-500 uppercase">
                    HEALTH CHECK: PASSING (99.98% UPTIME)
                  </span>
                  <button
                    onClick={() => soundEngine.playClick()}
                    className="text-[10px] font-tech font-bold text-[#0284C7] hover:text-[#1A2332] uppercase cursor-pointer"
                  >
                    RUN DIAGNOSTICS ›
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI Bots Tuning Tab */}
        {activeTab === 'bots' && (
          <div className="p-6 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-dual max-w-3xl">
            <h3 className="text-xl font-black font-display uppercase text-[#1A2332] mb-1">
              NEURAL COMBAT AI CALIBRATION
            </h3>
            <p className="text-xs font-tech text-slate-600 uppercase mb-5">
              ADJUST BEHAVIOR PROFILE FOR SIMULATION BOTS AND PRACTICE ARENAS
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <div className="flex justify-between text-xs font-tech font-bold text-[#1A2332] mb-1">
                  <span>COMBAT AGGRESSIVENESS INDEX</span>
                  <span className="text-[#0284C7]">{botAggression}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={botAggression}
                  onChange={(e) => setBotAggression(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-tech font-bold text-[#1A2332] mb-1">
                  <span>HEX FLANKING & AMBUSH WEIGHT</span>
                  <span className="text-[#0284C7]">{flankingWeight}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={flankingWeight}
                  onChange={(e) => setFlankingWeight(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-tech font-bold text-[#1A2332] mb-1">
                  <span>TACTICAL RETREAT / DEFENSE THRESHOLD</span>
                  <span className="text-[#0284C7]">{retreatThreshold}% HP</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={retreatThreshold}
                  onChange={(e) => setRetreatThreshold(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#1A2332]/10 flex items-center justify-between">
              <span className="text-xs font-tech text-slate-500">
                ACTIVE AI PROFILE: <strong className="text-[#1A2332]">ASPIRANT_TACTICAL_V4</strong>
              </span>
              <HudButton
                variant="cta"
                size="md"
                glow
                onClick={() => soundEngine.playCta()}
              >
                APPLY PARAMETERS
              </HudButton>
            </div>
          </div>
        )}

        {/* Economy Telemetry Tab */}
        {activeTab === 'economy' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm">
              <span className="text-[10px] font-tech font-bold text-slate-500 uppercase block">
                TOTAL NANITES IN CIRCULATION
              </span>
              <h4 className="text-2xl font-black font-display text-[#1A2332] mt-1">
                48,290,150
              </h4>
              <span className="text-xs font-tech text-[#10b981] block mt-1">+12.4% THIS WEEK</span>
            </div>

            <div className="p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm">
              <span className="text-[10px] font-tech font-bold text-slate-500 uppercase block">
                ACTIVE SEASON PASS HOLDERS
              </span>
              <h4 className="text-2xl font-black font-display text-[#0284C7] mt-1">
                14,820
              </h4>
              <span className="text-xs font-tech text-slate-500 block mt-1">78.2% CONVERSION RATE</span>
            </div>

            <div className="p-5 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-chamfer-sm">
              <span className="text-[10px] font-tech font-bold text-slate-500 uppercase block">
                TACTICAL CRATES OPENED
              </span>
              <h4 className="text-2xl font-black font-display text-[#F59E0B] mt-1">
                128,450
              </h4>
              <span className="text-xs font-tech text-[#10b981] block mt-1">PITY DROP ACTIVE (10-PULL)</span>
            </div>
          </div>
        )}

        {/* Global Broadcast Tab */}
        {activeTab === 'broadcast' && (
          <div className="p-6 bg-[#E8ECF0] border-2 border-[#CBD5E1] clip-diagonal-dual max-w-2xl">
            <h3 className="text-xl font-black font-display uppercase text-[#1A2332] mb-1">
              SYSTEM BROADCAST TRANSMITTER
            </h3>
            <p className="text-xs font-tech text-slate-600 uppercase mb-4">
              DISPATCH AN EMERGENCY POPUP NOTICE TO ALL ACTIVE PLAYERS IN SECTOR-07
            </p>

            <form onSubmit={handleSendBroadcast} className="flex flex-col gap-3">
              <textarea
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                placeholder="TYPE HIGH COMMAND ALERT..."
                rows={4}
                className="w-full p-3 text-xs font-tech font-bold uppercase bg-white text-[#1A2332] border-2 border-[#CBD5E1] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm"
              />

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-tech text-slate-500">
                  {isBroadcastSent ? '✓ BROADCAST DISPATCHED TO 6,160 CLIENTS' : 'PRIORITY LEVEL: HIGH'}
                </span>

                <HudButton
                  variant="cta"
                  size="md"
                  glow
                  type="submit"
                  leftIcon={<Send className="w-4 h-4 text-[#4DD9FF]" />}
                >
                  TRANSMIT ALERT
                </HudButton>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
