export type ScreenType =
  | 'main_menu'
  | 'commanders'
  | 'fleet'
  | 'shop'
  | 'customize'
  | 'leaderboard'
  | 'profile'
  | 'settings'
  | 'inbox'
  | 'game'
  | 'auth'
  | 'tutorial'
  | 'admin'
  | 'design_system';

export type ShopCategory = 'featured' | 'skins' | 'currency' | 'bundles' | 'crates';

export type GameModeType = 'ranked' | 'classic' | 'brawl' | 'protocol_clash' | 'custom';

export type CurrencyType = 'nanite';

export interface CurrencyBalance {
  nanite: number;
}

export interface PlayerProfile {
  name: string;
  title: string;
  level: number;
  exp: number;
  maxExp: number;
  rank: {
    name: string;
    tier: string;
    stars: number;
    points: number;
  };
  avatarUrl?: string;
  bannerTag: string;
  winRate: number;
  favoriteHero: string;
  userId?: string;
  rankRating?: number;
}

export interface ShopItem {
  id: string;
  name: string;
  subtitle: string;
  hero: string;
  category: ShopCategory;
  price: number;
  currency: CurrencyType;
  originalPrice?: number;
  discountPercent?: number;
  rarity: 'standard' | 'rare' | 'epic' | 'aspirant_legendary';
  isLimitedTime?: boolean;
  timeLeftSeconds?: number;
  badge?: string;
  description: string;
  perks: string[];
  statsBonus?: string;
  imagePlaceholderType: 'striker' | 'aegis' | 'valkyrie' | 'phantom' | 'nanite_pack' | 'core_bundle';
  accentColor?: string;
}

export interface HeroModel {
  id: string;
  name: string;
  codename: string;
  role: 'Assassin' | 'Mage' | 'Marksman' | 'Fighter' | 'Tank';
  skinName: string;
  skinSeries: string;
  tagline: string;
  combatRating: number;
  illustrationType: 'aegis' | 'striker' | 'valkyrie' | 'phantom';
  quote: string;
  abilities: {
    name: string;
    type: 'Passive' | 'Skill 1' | 'Skill 2' | 'Ultimate';
    desc: string;
  }[];
}

export interface GameModeInfo {
  id: GameModeType;
  title: string;
  subtitle: string;
  players: string;
  mapName: string;
  bannerColor: string;
  tag: string;
  description?: string;
  reward?: string;
}

// Commander / Protocol Models (Futuristic Aspirant Anime Battle)
export interface CommanderProtocol {
  id: string;
  name: string;
  commanderName: string;
  commanderTitle: string;
  category: 'mobility' | 'defense' | 'offense' | 'intel' | 'stealth' | 'disruption' | 'counterattack' | 'utility';
  theme: string;
  colorHex: string;
  accentHex: string;
  heroModifier: string;
  timing: string;
  trigger: string;
  effect: string;
  flavor: string;
  intensity: string;
  intensityPct: number;
  portraitUrl?: string;
  modelUrl?: string;
  synergies: Array<{ name: string; role: string; desc: string }>;
  draftTip: string;
}

// Battleframe Unit Models (Futuristic Aspirant Mecha Battle)
export interface FleetUnit {
  id: string;
  name: string;
  designation: string;
  category?: 'sea' | 'land' | 'amphibious' | string;
  domain: 'striker' | 'aegis' | 'valkyrie' | 'phantom' | 'artillery' | 'carrier';
  tier: 'T1' | 'T2' | 'T3' | 'T4' | 'APEX_FRAME';
  role: string;
  stats: {
    armor: number;       // Barrier / Plating
    firepower: number;   // Energy / Kinetic output
    range: number;       // Target lock range in hexes
    mobility: number;    // Boost velocity
    apCost: number;      // Action points
    hullHealth: number;  // Frame Integrity (HP)
  };
  weapons: string[];
  specialAbility: {
    name: string;
    desc: string;
    cooldownTurns: number;
  };
  doctrineSynergy: string;
  lore: string;
  isUnlocked: boolean;
}

// Customization Models
export interface CustomizationItem {
  id: string;
  type: 'board' | 'camo' | 'banner' | 'soundtrack' | 'emote';
  name: string;
  rarity: 'standard' | 'rare' | 'epic' | 'legendary';
  previewColor: string;
  description: string;
  isEquipped: boolean;
  isUnlocked: boolean;
  cost?: number;
  metaInfo?: string;
}

// Leaderboard Models
export interface LeaderboardEntry {
  rank: number;
  playerName: string;
  tier: 'Aspirant Apex' | 'Sovereign' | 'Ascendant' | 'Archon' | 'Sentinel' | 'Striker' | 'Vanguard' | 'Initiate' | string;
  division: string;
  rating: number; // RR
  winRate: number; // percentage
  matchesCount: number;
  favoriteCommander: string;
  avatarSeed: string;
  badgeTag: string;
  isCurrentUser?: boolean;
}

// Operative Dossier Match Record
export interface MatchRecord {
  id: string;
  result: 'VICTORY' | 'DEFEAT';
  gameMode: string;
  mapName: string;
  commanderUsed: string;
  duration: string;
  rrChange: number;
  score: string;
  date: string;
  mvp: boolean;
  unitsDestroyed: number;
}

// Comms / Mail Message
export interface MailMessage {
  id: string;
  sender: string;
  title: string;
  category: 'system' | 'season' | 'rewards' | 'combat';
  date: string;
  isRead: boolean;
  isClaimed: boolean;
  body: string;
  reward?: {
    type: CurrencyType | 'crate' | 'skin';
    amount?: number;
    name: string;
  };
}

// Tactical Academy Mission
export interface TutorialMission {
  id: string;
  step: number;
  title: string;
  category: string;
  duration: string;
  description: string;
  objectives: string[];
  tacticalTip: string;
  reward: string;
  isCompleted: boolean;
}

// Mission Control / Admin Telemetry
export interface ServerNodeStatus {
  id: string;
  name: string;
  region: string;
  pingMs: number;
  loadPct: number;
  activeMatches: number;
  status: 'OPTIMAL' | 'DEGRADED' | 'MAINTENANCE';
}
