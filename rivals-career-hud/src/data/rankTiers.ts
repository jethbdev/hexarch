import { RankTier } from '../types';

export const RANK_TIERS: RankTier[] = [
  {
    id: 'tier-01',
    tierNumber: 1,
    tierCode: 'TIER 01',
    name: 'ENSIGN',
    shortName: 'ENS',
    minRr: 0,
    maxRr: 299,
    rrRangeText: '0 – 299 RR',
    requiredRrText: '0 RR',
    description: 'Standard naval recruit clearance. Focuses on core command tactics and fleet navigation.',
    seasonReward: 'Standard Issue Hull Decals',
    rewardType: 'DECAL',
    clearance: 'INITIATE CLEARANCE',
    theme: {
      name: 'Gunmetal Slate',
      primaryHex: '#94a3b8',
      secondaryHex: '#64748b',
      glowHex: '#cbd5e1',
      accentBadge: 'bg-slate-700 text-slate-200 border-slate-500',
      bgGradient: 'from-[#1e293b] via-[#334155] to-[#0f172a]',
      cardBg: '#1e293b',
      borderHex: '#475569',
      textColor: 'text-slate-200',
    },
  },
  {
    id: 'tier-02',
    tierNumber: 2,
    tierCode: 'TIER 02',
    name: 'LIEUTENANT',
    shortName: 'LT',
    minRr: 300,
    maxRr: 699,
    rrRangeText: '300 – 699 RR',
    requiredRrText: '+300 RR',
    description: 'Proven field officer capable of coordinating fast skirmishers and reconnaissance wings.',
    seasonReward: 'Cobalt Camouflage Pattern',
    rewardType: 'CAMO',
    clearance: 'OPERATIONAL CLEARANCE',
    theme: {
      name: 'Cobalt Ice',
      primaryHex: '#3b82f6',
      secondaryHex: '#1d4ed8',
      glowHex: '#60a5fa',
      accentBadge: 'bg-blue-900 text-blue-200 border-blue-500',
      bgGradient: 'from-[#1e3a5f] via-[#1d4ed8] to-[#0c1e38]',
      cardBg: '#132845',
      borderHex: '#2563eb',
      textColor: 'text-blue-200',
    },
  },
  {
    id: 'tier-03',
    tierNumber: 3,
    tierCode: 'TIER 03',
    name: 'COMMANDER',
    shortName: 'CDR',
    minRr: 700,
    maxRr: 1099,
    rrRangeText: '700 – 1099 RR',
    requiredRrText: '+700 RR',
    description: 'Experienced tactician with mastery over specialized vessel abilities and area denial.',
    seasonReward: 'Cyan Vector Gun Barrel Trim',
    rewardType: 'WEAPON_TRIM',
    clearance: 'TACTICAL COMMAND',
    theme: {
      name: 'Electric Cyan',
      primaryHex: '#06b6d4',
      secondaryHex: '#0891b2',
      glowHex: '#22d3ee',
      accentBadge: 'bg-cyan-950 text-cyan-200 border-cyan-400',
      bgGradient: 'from-[#0e3b43] via-[#0891b2] to-[#06242a]',
      cardBg: '#0b2e35',
      borderHex: '#06b6d4',
      textColor: 'text-cyan-200',
    },
  },
  {
    id: 'tier-04',
    tierNumber: 4,
    tierCode: 'TIER 04',
    name: 'CAPTAIN',
    shortName: 'CAPT',
    minRr: 1100,
    maxRr: 1499,
    rrRangeText: '1100 – 1499 RR',
    requiredRrText: '+1100 RR',
    description: 'Elite capital ship captain capable of turning the tide in high-stakes naval engagements.',
    seasonReward: 'Emerald Titanium Hull Plating',
    rewardType: 'HULL_PLATING',
    clearance: 'FLEET SUPERVISORY',
    theme: {
      name: 'Emerald Jade',
      primaryHex: '#10b981',
      secondaryHex: '#047857',
      glowHex: '#34d399',
      accentBadge: 'bg-emerald-950 text-emerald-200 border-emerald-400',
      bgGradient: 'from-[#0b3d2c] via-[#059669] to-[#06241a]',
      cardBg: '#093023',
      borderHex: '#10b981',
      textColor: 'text-emerald-200',
    },
  },
  {
    id: 'tier-05',
    tierNumber: 5,
    tierCode: 'TIER 05',
    name: 'COMMODORE',
    shortName: 'CDRE',
    minRr: 1500,
    maxRr: 1899,
    rrRangeText: '1500 – 1899 RR',
    requiredRrText: '+1500 RR',
    description: 'Flotilla leader with deep strategic insight across multi-theatre warfare.',
    seasonReward: 'Royal Amethyst Crest & Sound FX',
    rewardType: 'CREST_SFX',
    clearance: 'ADMIRALTY STAFF',
    theme: {
      name: 'Royal Amethyst',
      primaryHex: '#a855f7',
      secondaryHex: '#7e22ce',
      glowHex: '#c084fc',
      accentBadge: 'bg-purple-950 text-purple-200 border-purple-400',
      bgGradient: 'from-[#3b1754] via-[#7e22ce] to-[#1f0b2e]',
      cardBg: '#2a0f3d',
      borderHex: '#a855f7',
      textColor: 'text-purple-200',
    },
  },
  {
    id: 'tier-06',
    tierNumber: 6,
    tierCode: 'TIER 06',
    name: 'ADMIRAL',
    shortName: 'ADM',
    minRr: 1900,
    maxRr: 2299,
    rrRangeText: '1900 – 2299 RR',
    requiredRrText: '+1900 RR',
    description: 'Master naval strategist commanding entire theatre battle groups.',
    seasonReward: 'Golden Command Aura & Title',
    rewardType: 'AURA_TITLE',
    clearance: 'HIGH COMMAND',
    theme: {
      name: 'Solar Amber',
      primaryHex: '#f59e0b',
      secondaryHex: '#d97706',
      glowHex: '#fbbf24',
      accentBadge: 'bg-amber-950 text-amber-200 border-amber-400',
      bgGradient: 'from-[#4a2e05] via-[#d97706] to-[#261502]',
      cardBg: '#382003',
      borderHex: '#f59e0b',
      textColor: 'text-amber-200',
    },
  },
  {
    id: 'tier-07',
    tierNumber: 7,
    tierCode: 'TIER 07',
    name: 'FLEET ADMIRAL',
    shortName: 'FADM',
    minRr: 2300,
    maxRr: 2699,
    rrRangeText: '2300 – 2699 RR',
    requiredRrText: '+2300 RR',
    description: 'Top-tier apex warlord responsible for strategic theatre hegemony.',
    seasonReward: 'Ruby Crimson Nova Banner',
    rewardType: 'BANNER',
    clearance: 'SUPREME THEATRE COMMAND',
    theme: {
      name: 'Crimson Nova',
      primaryHex: '#ef4444',
      secondaryHex: '#b91c1c',
      glowHex: '#f87171',
      accentBadge: 'bg-rose-950 text-rose-200 border-rose-500',
      bgGradient: 'from-[#4c0d0d] via-[#dc2626] to-[#260505]',
      cardBg: '#3a0808',
      borderHex: '#ef4444',
      textColor: 'text-rose-200',
    },
  },
  {
    id: 'tier-08',
    tierNumber: 8,
    tierCode: 'TIER 08',
    name: 'GRAND ADMIRAL',
    shortName: 'GADM',
    minRr: 2700,
    maxRr: 3500,
    rrRangeText: '2700 – MAX RR',
    requiredRrText: '+2700 RR',
    description: 'Pinnacle fleet sovereign. Restricted exclusively to the top global commanders.',
    seasonReward: 'Solar Imperial Wings & Animated Holo-Avatar',
    rewardType: 'HOLO_AVATAR',
    clearance: 'GLOBAL FLEET SOVEREIGN',
    theme: {
      name: 'Celestial Sovereign',
      primaryHex: '#facc15',
      secondaryHex: '#e11d48',
      glowHex: '#ffffff',
      accentBadge: 'bg-gradient-to-r from-amber-500 to-rose-600 text-white border-yellow-300',
      bgGradient: 'from-[#420d2d] via-[#7c1543] to-[#1a0413]',
      cardBg: '#350a24',
      borderHex: '#facc15',
      textColor: 'text-yellow-100',
    },
  },
];

/**
 * Helper to get rank tier by tier number (1 to 8)
 */
export function getRankTierByNumber(tierNumber: number): RankTier {
  const found = RANK_TIERS.find((tier) => tier.tierNumber === tierNumber);
  return found || RANK_TIERS[0];
}

/**
 * Helper to get the player's current rank tier based on their RR
 */
export function getRankTierByRr(rr: number): RankTier {
  const safeRr = Math.max(0, rr);
  const found = RANK_TIERS.find((tier) => safeRr >= tier.minRr && safeRr <= tier.maxRr);
  if (found) return found;
  if (safeRr >= 2700) return RANK_TIERS[RANK_TIERS.length - 1];
  return RANK_TIERS[0];
}

/**
 * Helper to get the next tier
 */
export function getNextRankTier(currentTier: RankTier): RankTier | null {
  const currentIndex = RANK_TIERS.findIndex((t) => t.id === currentTier.id);
  if (currentIndex >= 0 && currentIndex < RANK_TIERS.length - 1) {
    return RANK_TIERS[currentIndex + 1];
  }
  return null; // Already at max rank
}

/**
 * Calculates current progress percentage towards the next rank
 */
export function getRankProgressPercent(rr: number, currentTier: RankTier): number {
  if (currentTier.tierNumber === 8) {
    // Max tier
    return Math.min(100, Math.max(0, ((rr - 2700) / 800) * 100));
  }
  const tierSpan = currentTier.maxRr - currentTier.minRr + 1;
  const progressInTier = rr - currentTier.minRr;
  return Math.min(100, Math.max(0, (progressInTier / tierSpan) * 100));
}
