import React, { useState } from 'react';
import { PlayerProfile, ItemRarity } from '../types';
import { CurrencyTokenIcon } from './HudIcons';
import {
  Sparkles,
  Shield,
  Zap,
  Waves,
  Award,
  Lock,
  Check,
  ChevronRight,
  Gift,
  Clock,
  Flame,
  Star,
  Crosshair,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Play,
} from 'lucide-react';

interface BattlePassViewProps {
  profile: PlayerProfile;
  onUpdateProfile: (updates: Partial<PlayerProfile>) => void;
  onNavigateToShop: () => void;
  onNavigateToPlay: () => void;
}

interface PassTier {
  level: number;
  freeReward: {
    name: string;
    type: 'CREDITS' | 'ATTACHMENT' | 'AVATAR' | 'CHIP' | 'EMOTE';
    amount?: number;
    icon: string;
    rarity: ItemRarity;
  } | null;
  premiumReward: {
    name: string;
    type: 'SKIN' | 'CREDITS' | 'COMMANDER_SKIN' | 'TITLE' | 'WEAPON_FX' | 'AVATAR' | 'ATTACHMENT';
    vehicleType?: 'LAND' | 'SEA' | 'AMPHIBIOUS';
    amount?: number;
    icon: string;
    rarity: ItemRarity;
  };
}

const PASS_TIERS: PassTier[] = [
  {
    level: 1,
    freeReward: { name: '300 Combat Credits', type: 'CREDITS', amount: 300, icon: 'credits', rarity: 'STANDARD' },
    premiumReward: { name: 'Dawnbreaker Tank Camo', type: 'SKIN', vehicleType: 'LAND', icon: 'shield', rarity: 'RARE' },
  },
  {
    level: 2,
    freeReward: { name: 'Sub-Sonar Signal Chip', type: 'ATTACHMENT', icon: 'cpu', rarity: 'STANDARD' },
    premiumReward: { name: '500 Combat Credits', type: 'CREDITS', amount: 500, icon: 'credits', rarity: 'RARE' },
  },
  {
    level: 3,
    freeReward: { name: 'Iron Recruit Avatar', type: 'AVATAR', icon: 'user', rarity: 'STANDARD' },
    premiumReward: { name: 'Abyssal Blue Cruiser Skin', type: 'SKIN', vehicleType: 'SEA', icon: 'waves', rarity: 'EPIC' },
  },
  {
    level: 4,
    freeReward: null,
    premiumReward: { name: 'Kinetic Turbo Engine Mod', type: 'ATTACHMENT', icon: 'zap', rarity: 'EPIC' },
  },
  {
    level: 5,
    freeReward: { name: '500 Combat Credits', type: 'CREDITS', amount: 500, icon: 'credits', rarity: 'RARE' },
    premiumReward: { name: 'Emerald Hover-Skimmer FX', type: 'SKIN', vehicleType: 'AMPHIBIOUS', icon: 'sparkles', rarity: 'EPIC' },
  },
  {
    level: 6,
    freeReward: { name: 'T-99 Heavy Armor Plate', type: 'ATTACHMENT', icon: 'shield', rarity: 'STANDARD' },
    premiumReward: { name: '750 Combat Credits', type: 'CREDITS', amount: 750, icon: 'credits', rarity: 'EPIC' },
  },
  {
    level: 7,
    freeReward: { name: 'Salvo Salute Emote', type: 'EMOTE', icon: 'award', rarity: 'RARE' },
    premiumReward: { name: 'Archon of Iron Title', type: 'TITLE', icon: 'star', rarity: 'EPIC' },
  },
  {
    level: 8,
    freeReward: null,
    premiumReward: { name: 'Plasma Particle Tracer FX', type: 'WEAPON_FX', icon: 'crosshair', rarity: 'LEGENDARY' },
  },
  {
    level: 9,
    freeReward: { name: '600 Combat Credits', type: 'CREDITS', amount: 600, icon: 'credits', rarity: 'RARE' },
    premiumReward: { name: '1,000 Combat Credits', type: 'CREDITS', amount: 1000, icon: 'credits', rarity: 'EPIC' },
  },
  {
    level: 10,
    freeReward: { name: 'Commander Korvin Chip (x2)', type: 'CHIP', amount: 2, icon: 'award', rarity: 'EPIC' },
    premiumReward: { name: 'Void Obsidian Goliath Tank', type: 'SKIN', vehicleType: 'LAND', icon: 'flame', rarity: 'LEGENDARY' },
  },
  {
    level: 11,
    freeReward: { name: 'Hydro-Stabilizer Fin', type: 'ATTACHMENT', icon: 'waves', rarity: 'STANDARD' },
    premiumReward: { name: 'Neon Wave Warship Trim', type: 'SKIN', vehicleType: 'SEA', icon: 'waves', rarity: 'EPIC' },
  },
  {
    level: 12,
    freeReward: { name: '700 Combat Credits', type: 'CREDITS', amount: 700, icon: 'credits', rarity: 'RARE' },
    premiumReward: { name: 'Storm-Breaker Hydrofoil Skin', type: 'SKIN', vehicleType: 'AMPHIBIOUS', icon: 'sparkles', rarity: 'LEGENDARY' },
  },
  {
    level: 13,
    freeReward: null,
    premiumReward: { name: '1,200 Combat Credits', type: 'CREDITS', amount: 1200, icon: 'credits', rarity: 'EPIC' },
  },
  {
    level: 14,
    freeReward: { name: 'Aegis Sentinel Avatar', type: 'AVATAR', icon: 'shield', rarity: 'RARE' },
    premiumReward: { name: 'Overlord Tactical HUD Frame', type: 'AVATAR', icon: 'cpu', rarity: 'LEGENDARY' },
  },
  {
    level: 15,
    freeReward: { name: '1,000 Combat Credits', type: 'CREDITS', amount: 1000, icon: 'credits', rarity: 'EPIC' },
    premiumReward: { name: 'Apex Admiral Volkov Cybernetic Skin', type: 'COMMANDER_SKIN', icon: 'star', rarity: 'LEGENDARY' },
  },
];

export const BattlePassView: React.FC<BattlePassViewProps> = ({
  profile,
  onUpdateProfile,
  onNavigateToShop,
  onNavigateToPlay,
}) => {
  // Current Pass State
  const [passLevel, setPassLevel] = useState(12);
  const [currentXp, setCurrentXp] = useState(650);
  const maxXp = 1000;
  const [isPremiumUnlocked, setIsPremiumUnlocked] = useState(false);
  const [claimedFree, setClaimedFree] = useState<number[]>([1, 2, 3, 5, 6, 7, 9, 10, 11]);
  const [claimedPremium, setClaimedPremium] = useState<number[]>([1, 2, 3]);
  const [claimNotification, setClaimNotification] = useState<string | null>(null);

  // Missions
  const [missions, setMissions] = useState([
    {
      id: 'm1',
      title: 'Win 3 Single-Player Skirmishes',
      progress: 2,
      target: 3,
      xpReward: 400,
      claimed: false,
    },
    {
      id: 'm2',
      title: 'Inflict 5,000 damage with Amphibious Hovercraft',
      progress: 5000,
      target: 5000,
      xpReward: 350,
      claimed: false,
    },
    {
      id: 'm3',
      title: 'Activate Commander Ultimate Skill in 2 Matches',
      progress: 2,
      target: 2,
      xpReward: 300,
      claimed: false,
    },
    {
      id: 'm4',
      title: 'Deploy Heavy Land Tanks across 5 Sectors',
      progress: 4,
      target: 5,
      xpReward: 500,
      claimed: false,
    },
  ]);

  const handleClaimReward = (level: number, isPremium: boolean, rewardName: string, creditAmount?: number) => {
    if (isPremium) {
      if (!isPremiumUnlocked) {
        setClaimNotification('TACTICAL ELITE PASS REQUIRED TO CLAIM THIS REWARD!');
        setTimeout(() => setClaimNotification(null), 2500);
        return;
      }
      if (claimedPremium.includes(level)) return;
      setClaimedPremium((prev) => [...prev, level]);
    } else {
      if (claimedFree.includes(level)) return;
      setClaimedFree((prev) => [...prev, level]);
    }

    if (creditAmount) {
      onUpdateProfile({ currency: profile.currency + creditAmount });
    }

    setClaimNotification(`CLAIMED: ${rewardName}!`);
    setTimeout(() => setClaimNotification(null), 2500);
  };

  const handleClaimAllAvailable = () => {
    let earnedCredits = 0;
    const newClaimedFree = [...claimedFree];
    const newClaimedPremium = [...claimedPremium];

    PASS_TIERS.forEach((tier) => {
      if (tier.level <= passLevel) {
        if (tier.freeReward && !newClaimedFree.includes(tier.level)) {
          newClaimedFree.push(tier.level);
          if (tier.freeReward.amount) earnedCredits += tier.freeReward.amount;
        }
        if (isPremiumUnlocked && !newClaimedPremium.includes(tier.level)) {
          newClaimedPremium.push(tier.level);
          if (tier.premiumReward.amount) earnedCredits += tier.premiumReward.amount;
        }
      }
    });

    setClaimedFree(newClaimedFree);
    setClaimedPremium(newClaimedPremium);
    if (earnedCredits > 0) {
      onUpdateProfile({ currency: profile.currency + earnedCredits });
    }
    setClaimNotification(`ALL AVAILABLE REWARDS CLAIMED! (+${earnedCredits} CREDITS)`);
    setTimeout(() => setClaimNotification(null), 3000);
  };

  const handleClaimMission = (id: string, xp: number) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, claimed: true } : m))
    );
    const newXp = currentXp + xp;
    if (newXp >= maxXp) {
      setPassLevel((prev) => Math.min(50, prev + 1));
      setCurrentXp(newXp - maxXp);
      setClaimNotification(`BATTLE PASS LEVEL UP! REACHED TIER ${passLevel + 1}!`);
    } else {
      setCurrentXp(newXp);
      setClaimNotification(`+${xp} BATTLE PASS XP EARNED!`);
    }
    setTimeout(() => setClaimNotification(null), 2500);
  };

  const handleUnlockPremiumPass = () => {
    const cost = 1200;
    if (profile.currency < cost) {
      setClaimNotification(`INSUFFICIENT CREDITS! REQUIRES ${cost} CR`);
      setTimeout(() => setClaimNotification(null), 2500);
      return;
    }
    onUpdateProfile({ currency: profile.currency - cost });
    setIsPremiumUnlocked(true);
    setClaimNotification('TACTICAL ELITE PASS UNLOCKED! ALL PREMIUM REWARDS UNLOCKED!');
    setTimeout(() => setClaimNotification(null), 3500);
  };

  return (
    <div className="relative z-20 flex-1 w-full flex flex-col min-h-0 overflow-y-auto px-4 sm:px-6 py-3 select-none">
      {/* Toast Notification */}
      {claimNotification && (
        <div className="fixed top-20 right-8 z-50 bg-[#0f172a] border-2 border-amber-400 px-5 py-3 text-amber-300 font-hud font-black text-sm tracking-wider uppercase shadow-[0_0_30px_rgba(245,197,24,0.5)] animate-in fade-in slide-in-from-top-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{claimNotification}</span>
        </div>
      )}

      {/* HEADER BANNER: Season Status & Progression Bar */}
      <div className="grid grid-cols-12 gap-4 items-stretch mb-4">
        {/* Left 8 Cols: Season Info & Pass Progress */}
        <div
          className="col-span-12 lg:col-span-8 bg-gradient-to-r from-[#141b2a] via-[#101726] to-[#0b101c] border border-[#27384f] p-4 sm:p-5 flex flex-col justify-between shadow-xl relative overflow-hidden"
          style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%)' }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 bg-amber-400 text-black text-[10px] font-black font-hud uppercase tracking-widest">
                SEASON 0: DAWN OF IRON
              </span>
              <span className="text-xs font-mono text-cyan-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>48 DAYS REMAINING</span>
              </span>
              {isPremiumUnlocked ? (
                <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-[10px] font-bold font-mono">
                  ELITE PASS ACTIVE
                </span>
              ) : (
                <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-bold font-mono">
                  FREE PASS TIER
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black italic tracking-wide text-white font-hud uppercase">
              TACTICAL BATTLE PASS
            </h1>
            <p className="text-xs text-slate-300 max-w-xl mt-1">
              Level up by completing single-player operations and tactical combat missions to unlock exclusive Land, Sea, and Amphibious warship skins and Commander cosmetics.
            </p>
          </div>

          {/* XP Meter & Current Level */}
          <div className="mt-4 pt-3 border-t border-[#1c293d]">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold font-hud text-sm">TIER {passLevel}</span>
                <span className="text-slate-400 font-mono">/ 50 MAX</span>
              </div>
              <span className="text-cyan-400 font-bold font-mono">
                {currentXp} / {maxXp} XP (NEXT TIER: {maxXp - currentXp} XP NEEDED)
              </span>
            </div>

            <div className="w-full h-3 bg-[#0a0f18] border border-[#202d42] overflow-hidden p-0.5">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-yellow-300 transition-all duration-500 shadow-[0_0_10px_rgba(245,197,24,0.6)]"
                style={{ width: `${(currentXp / maxXp) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Pass Action CTA Card */}
        <div className="col-span-12 lg:col-span-4 bg-[#0d1422] border border-[#24334a] p-4 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1b273b] pb-2">
            <span className="text-xs font-hud font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>TACTICAL ELITE PASS</span>
            </span>
            <span className="text-[10px] font-mono text-amber-300 font-bold">PREMIUM ACCESS</span>
          </div>

          <div className="my-3 text-xs font-mono text-slate-300 space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-300">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Unlock all 50 Premium Tier Rewards</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-300">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>+25% Bonus XP on Single-Player Skirmishes</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-300">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Instant Legendary Goliath Tank Camo</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {!isPremiumUnlocked ? (
              <button
                onClick={handleUnlockPremiumPass}
                className="w-full py-2.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-hud font-black text-xs uppercase tracking-wider hover:brightness-110 shadow-[0_0_20px_rgba(245,197,24,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2"
                style={{ transform: 'skewX(-6deg)' }}
              >
                <span style={{ transform: 'skewX(6deg)' }} className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>UPGRADE PASS (1,200 CR)</span>
                </span>
              </button>
            ) : (
              <div className="w-full py-2 bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-hud font-black text-xs uppercase text-center">
                PREMIUM ELITE PASS UNLOCKED
              </div>
            )}

            <button
              onClick={handleClaimAllAvailable}
              className="w-full py-2 bg-[#1b2537] hover:bg-[#25354e] border border-[#344865] text-slate-200 font-hud font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>CLAIM ALL AVAILABLE</span>
            </button>
          </div>
        </div>
      </div>

      {/* REWARDS TRACK CAROUSEL / GRID */}
      <div className="flex-1 bg-[#090e18] border border-[#1d293d] p-3 sm:p-4 mb-4 flex flex-col">
        <div className="flex items-center justify-between border-b border-[#1b273b] pb-2 mb-3">
          <div className="flex items-center gap-3">
            <h3 className="text-sm sm:text-base font-black italic text-white font-hud uppercase tracking-wider">
              SEASON TIER REWARDS (TIERS 1 - 15)
            </h3>
            <span className="text-[10px] font-mono text-slate-400">
              Scroll horizontally to inspect unlocked & upcoming loot
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 bg-slate-600 inline-block" />
              <span>FREE TRACK</span>
            </span>
            <span className="flex items-center gap-1.5 text-amber-400 font-bold">
              <span className="w-2.5 h-2.5 bg-amber-400 inline-block" />
              <span>TACTICAL ELITE TRACK</span>
            </span>
          </div>
        </div>

        {/* Horizontal Scrollable Tier List */}
        <div className="flex gap-3 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-slate-700">
          {PASS_TIERS.map((tier) => {
            const isReached = tier.level <= passLevel;
            const isCurrent = tier.level === passLevel;
            const isFreeClaimed = claimedFree.includes(tier.level);
            const isPremiumClaimed = claimedPremium.includes(tier.level);

            return (
              <div
                key={tier.level}
                className={`flex-shrink-0 w-52 flex flex-col justify-between border transition-all duration-200 ${
                  isCurrent
                    ? 'bg-[#141f32] border-amber-400 shadow-[0_0_20px_rgba(245,197,24,0.3)]'
                    : isReached
                    ? 'bg-[#0d1422] border-cyan-500/40'
                    : 'bg-[#080c14] border-[#182333] opacity-85'
                }`}
              >
                {/* Tier Number Badge */}
                <div
                  className={`px-2.5 py-1 flex items-center justify-between text-xs font-mono font-bold ${
                    isCurrent
                      ? 'bg-amber-400 text-black'
                      : isReached
                      ? 'bg-cyan-500/20 text-cyan-300 border-b border-cyan-500/30'
                      : 'bg-[#121a28] text-slate-400 border-b border-[#1c2738]'
                  }`}
                >
                  <span className="font-hud font-black text-xs">TIER {tier.level}</span>
                  {isCurrent && <span className="text-[10px] font-black uppercase">CURRENT</span>}
                  {isReached && !isCurrent && <span className="text-[10px] text-emerald-400">UNLOCKED</span>}
                  {!isReached && <span className="text-[10px] text-slate-500">LOCKED</span>}
                </div>

                {/* Free Track Reward Box */}
                <div className="p-2.5 border-b border-[#172233] bg-[#0b101c]/80 flex flex-col justify-between min-h-[110px]">
                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mb-1">
                    <span className="font-bold">FREE REWARD</span>
                    {tier.freeReward && isFreeClaimed && (
                      <span className="text-emerald-400 flex items-center gap-0.5">
                        <Check className="w-2.5 h-2.5" /> CLAIMED
                      </span>
                    )}
                  </div>

                  {tier.freeReward ? (
                    <div>
                      <div className="text-xs font-hud font-black text-slate-200 line-clamp-1">
                        {tier.freeReward.name}
                      </div>
                      <span
                        className={`text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 inline-block mt-0.5 border ${
                          tier.freeReward.rarity === 'LEGENDARY'
                            ? 'text-amber-300 border-amber-400/50 bg-amber-400/10'
                            : tier.freeReward.rarity === 'EPIC'
                            ? 'text-purple-300 border-purple-400/50 bg-purple-400/10'
                            : tier.freeReward.rarity === 'RARE'
                            ? 'text-cyan-300 border-cyan-400/50 bg-cyan-400/10'
                            : 'text-slate-400 border-slate-600 bg-slate-800/40'
                        }`}
                      >
                        {tier.freeReward.rarity}
                      </span>
                    </div>
                  ) : (
                    <div className="text-[10px] font-mono text-slate-500 italic my-auto">
                      No Free Reward
                    </div>
                  )}

                  {tier.freeReward && isReached && !isFreeClaimed && (
                    <button
                      onClick={() =>
                        handleClaimReward(tier.level, false, tier.freeReward!.name, tier.freeReward!.amount)
                      }
                      className="w-full mt-1.5 py-1 bg-cyan-400 hover:bg-cyan-300 text-black font-hud font-black text-[10px] uppercase cursor-pointer transition-all"
                    >
                      CLAIM FREE
                    </button>
                  )}
                </div>

                {/* Tactical Elite (Premium) Reward Box */}
                <div className="p-2.5 bg-gradient-to-b from-[#111827] to-[#0c121e] flex flex-col justify-between min-h-[135px]">
                  <div className="flex items-center justify-between text-[9px] font-mono text-amber-400 mb-1">
                    <span className="font-bold flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" /> ELITE PASS
                    </span>
                    {isPremiumClaimed && (
                      <span className="text-emerald-400 flex items-center gap-0.5">
                        <Check className="w-2.5 h-2.5" /> CLAIMED
                      </span>
                    )}
                    {!isPremiumUnlocked && <Lock className="w-3 h-3 text-slate-500" />}
                  </div>

                  <div>
                    <div className="text-xs font-hud font-black text-amber-200 line-clamp-2">
                      {tier.premiumReward.name}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <span
                        className={`text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 inline-block border ${
                          tier.premiumReward.rarity === 'LEGENDARY'
                            ? 'text-amber-300 border-amber-400/50 bg-amber-400/20'
                            : tier.premiumReward.rarity === 'EPIC'
                            ? 'text-purple-300 border-purple-400/50 bg-purple-400/20'
                            : 'text-cyan-300 border-cyan-400/50 bg-cyan-400/20'
                        }`}
                      >
                        {tier.premiumReward.rarity}
                      </span>
                      {tier.premiumReward.vehicleType && (
                        <span className="text-[9px] font-mono text-slate-300">
                          {tier.premiumReward.vehicleType}
                        </span>
                      )}
                    </div>
                  </div>

                  {isReached && !isPremiumClaimed && (
                    <button
                      onClick={() =>
                        handleClaimReward(
                          tier.level,
                          true,
                          tier.premiumReward.name,
                          tier.premiumReward.amount
                        )
                      }
                      className={`w-full mt-1.5 py-1.5 font-hud font-black text-[10px] uppercase cursor-pointer transition-all ${
                        isPremiumUnlocked
                          ? 'bg-amber-400 hover:bg-yellow-300 text-black shadow-[0_0_10px_rgba(245,197,24,0.4)]'
                          : 'bg-[#1b2538] hover:bg-[#253650] text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {isPremiumUnlocked ? 'CLAIM ELITE' : 'UNLOCK & CLAIM'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MISSIONS & CHALLENGES PANEL */}
      <div className="bg-[#0b101c] border border-[#1e2a3c] p-4">
        <div className="flex items-center justify-between border-b border-[#1b273b] pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-black italic text-white font-hud uppercase tracking-wider">
              BATTLE PASS TACTICAL DIRECTIVES & CHALLENGES
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Resets daily at 00:00 UTC
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {missions.map((m) => (
            <div
              key={m.id}
              className="bg-[#101726] border border-[#202e42] p-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className="text-cyan-400 font-bold">XP REWARD</span>
                  <span className="text-amber-400 font-bold">+{m.xpReward} PASS XP</span>
                </div>
                <div className="text-xs font-hud font-bold text-slate-200 line-clamp-2">
                  {m.title}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#182333]">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                  <span>PROGRESS</span>
                  <span>
                    {m.progress} / {m.target}
                  </span>
                </div>

                <div className="w-full h-1.5 bg-[#090d15] overflow-hidden mb-2">
                  <div
                    className="h-full bg-cyan-400"
                    style={{ width: `${Math.min(100, (m.progress / m.target) * 100)}%` }}
                  />
                </div>

                {m.progress >= m.target && !m.claimed ? (
                  <button
                    onClick={() => handleClaimMission(m.id, m.xpReward)}
                    className="w-full py-1 bg-amber-400 hover:bg-yellow-300 text-black font-hud font-black text-[10px] uppercase cursor-pointer"
                  >
                    CLAIM +{m.xpReward} XP
                  </button>
                ) : m.claimed ? (
                  <div className="w-full py-1 text-center text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                    COMPLETED
                  </div>
                ) : (
                  <button
                    onClick={onNavigateToPlay}
                    className="w-full py-1 bg-[#162030] hover:bg-[#202f48] text-slate-300 font-hud font-bold text-[10px] uppercase cursor-pointer"
                  >
                    DEPLOY TO COMPLETE
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
