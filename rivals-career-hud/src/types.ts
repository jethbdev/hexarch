export type CareerTab =
  | 'PLAY'
  | 'COMMANDERS'
  | 'LOADOUT'
  | 'BATTLEPASS'
  | 'PROFILE'
  | 'SHOP'
  | 'LEADERBOARD';

export type MainNavView =
  | 'PLAY'
  | 'COMMANDERS'
  | 'LOADOUT'
  | 'BATTLEPASS'
  | 'PROFILE'
  | 'SHOP'
  | 'LEADERBOARD'
  | 'AUTH';

// VEHICLE TYPES: LAND, SEA, AMPHIBIOUS
export type VehicleType = 'LAND' | 'SEA' | 'AMPHIBIOUS';

export interface VehicleSkin {
  id: string;
  name: string;
  rarity: ItemRarity;
  colorHex: string;
  accentHex: string;
  previewClass?: string;
  unlocked: boolean;
  cost?: number;
}

export interface CombatVehicle {
  id: string;
  name: string;
  codename: string;
  type: VehicleType;
  rarity: ItemRarity;
  role: string; // e.g. "Heavy Siege Tank", "Guided Missile Cruiser", "Assault Hovercraft"
  description: string;
  lore: string;
  colorHex: string;
  accentHex: string;
  unlocked: boolean;
  cost?: number;
  stats: {
    firepower: number; // 0 - 100
    armor: number; // 0 - 100
    speed: number; // 0 - 100
    range: number; // 0 - 100
    hullHp: number; // e.g. 3800
    dps: number; // e.g. 520
    apCost: number; // 1 or 2 AP
  };
  metrics: { label: string; value: string; positive?: boolean }[];
  defaultWeapons: {
    primaryTurret: string;
    secondarySystem: string;
    hullPlating: string;
    engineMod: string;
  };
  // Vehicle Skills & Active Abilities
  specialAbility: {
    name: string;
    description: string;
    cooldown: string;
    apCost?: number;
    effectType?: 'DAMAGE' | 'SHIELD' | 'MOBILITY' | 'ARTILLERY' | 'STEALTH';
  };
  availableSkins?: VehicleSkin[];
  equippedSkinId?: string;
}

// COMMANDER TYPES: Commanders provide strategic passive bonuses, fleet auras, and synergy buffs (No active skills)
export interface CommanderBuffTrait {
  id: string;
  name: string;
  category: 'AURA' | 'OFFENSE' | 'DEFENSE' | 'MOBILITY' | 'LOGISTICS';
  icon: string;
  description: string;
  landBoost: string; // e.g. "+35% Armor & Siege DMG"
  seaBoost: string; // e.g. "+40% Range & Torpedo DMG"
  amphibiousBoost: string; // e.g. "+50% Movement SPD & Crit"
  tacticalQuote: string;
}

export interface Commander {
  id: string;
  name: string;
  title: string;
  avatarIcon: string;
  specialty: 'SEA_SUPREMACY' | 'LAND_FORTRESS' | 'AMPHIBIOUS_BLITZ' | 'TECH_ECONOMY' | 'TACTICAL_STRIKE';
  primaryTypeBonus: VehicleType;
  rarity: ItemRarity;
  level: number;
  maxLevel: number;
  unlocked: boolean;
  cost?: number;
  lore: string;
  colorHex: string;
  accentHex: string;
  quote: string;
  // Passive Buffs & Bonus Traits (Commanders provide passive bonuses/buffs to the fleet)
  bonusTraits: CommanderBuffTrait[];
  synergyBuffs: {
    landBonus: string;
    seaBonus: string;
    amphibiousBonus: string;
    globalAuraBonus?: string;
  };
}

export interface MatchHistoryItem {
  id: string;
  heroName: string;
  heroRole: 'VANGUARD' | 'DUELIST' | 'STRATEGIST';
  heroAvatarColor: string;
  gameMode: string;
  mapName: string;
  outcome: 'VICTORY' | 'DEFEAT' | 'DRAW';
  score: string;
  duration: string;
  timeAgo: string;
  kills: number;
  deaths: number;
  assists: number;
  damageDealt: number;
  damageBlocked: number;
  healingDone: number;
  rrChange: number; // e.g. +28 or -19
  isMvp?: boolean;
  isSvp?: boolean;
  commanderUsed?: string;
  vehicleUsed?: string;
}

export interface LeaderboardPlayer {
  rank: number;
  name: string;
  callsign: string;
  uid: string;
  region: 'GLOBAL' | 'AMERICAS' | 'EUROPE' | 'ASIA';
  role: 'VANGUARD' | 'DUELIST' | 'STRATEGIST';
  rankTierNumber: number;
  rankRating: number;
  winRate: number; // e.g. 68.4
  wins: number;
  losses: number;
  kdRatio: number;
  mainHero: string;
  mainCommander?: string;
  winStreak: number;
  isCurrentUser?: boolean;
}

export interface RankTier {
  id: string;
  tierNumber: number;
  tierCode: string;
  name: string;
  shortName: string;
  minRr: number;
  maxRr: number;
  rrRangeText: string;
  requiredRrText: string;
  description: string;
  seasonReward: string;
  rewardType: 'DECAL' | 'CAMO' | 'WEAPON_TRIM' | 'HULL_PLATING' | 'CREST_SFX' | 'AURA_TITLE' | 'BANNER' | 'HOLO_AVATAR';
  clearance: string;
  theme: {
    name: string;
    primaryHex: string;
    secondaryHex: string;
    glowHex: string;
    accentBadge: string;
    bgGradient: string;
    cardBg: string;
    borderHex: string;
    textColor: string;
  };
}

export interface PlayerStats {
  timePlayedMins: number;
  matchesPlayed: number;
  wins: number;
  kos: number;
  assists: number;
  bestKoStreak: number;
  winRate?: number;
  kdRatio?: number;
}

export interface PlayerProfile {
  name: string;
  uid: string;
  level: number;
  currentXp: number;
  maxXp: number;
  avatarIcon: string;
  honorRank: string;
  currency: number;
  selectedSeason: string;
  selectedMode: string;
  equippedBadges: (string | null)[];
  rankRating: number; // Current Rank Rating (RR)
  activeCommanderId: string;
  email?: string;
  callsignTag?: string;
  isLoggedIn?: boolean;
}

export interface SeasonOption {
  id: string;
  label: string;
  hasData: boolean;
  rank?: string;
  tier?: string;
}

export interface ModeOption {
  id: string;
  label: string;
}

// INBOX TYPES
export interface InboxMessage {
  id: string;
  sender: string;
  title: string;
  preview: string;
  content: string;
  date: string;
  category: 'DISPATCH' | 'REWARD' | 'ANNOUNCEMENT' | 'COMMENDATION';
  isRead: boolean;
  isClaimed: boolean;
  reward?: {
    currency?: number;
    xp?: number;
    badgeName?: string;
    itemTitle?: string;
  };
}

// SHOP TYPES
export type ItemRarity = 'STANDARD' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';
export type ShopCategory = 'ALL' | 'FEATURED' | 'VEHICLES' | 'COMMANDERS' | 'WEAPONS' | 'HULL_SKINS' | 'TRAILS' | 'EMOTES' | 'AVATARS';

export interface ShopItem {
  id: string;
  name: string;
  subtitle: string;
  category: ShopCategory;
  rarity: ItemRarity;
  price: number;
  originalPrice?: number;
  description: string;
  lore: string;
  previewColor: string;
  accentColor: string;
  tag?: string;
  featured?: boolean;
  owned?: boolean;
  itemType: 'VEHICLE' | 'COMMANDER' | 'WEAPON' | 'HULL' | 'TRAIL' | 'EMOTE' | 'AVATAR';
}

// LOADOUT TYPES - Land, Sea, Amphibious Fleet Configuration
export interface PlayerLoadout {
  equippedLandVehicleId: string;
  equippedSeaVehicleId: string;
  equippedAmphibiousVehicleId: string;
  activeDeployType: VehicleType;
  primaryTurretMod: string;
  secondarySystemMod: string;
  armorPlatingMod: string;
  propulsionMod: string;
}

// SETTINGS TYPES
export interface GameSettings {
  audio: {
    masterVolume: number;
    sfxVolume: number;
    musicVolume: number;
    voiceChatVolume: number;
    announcerVolume: number;
    muteOnBackground: boolean;
    hitmarkerAudio: 'CRISP' | 'RETRO' | 'BASS' | 'OFF';
  };
  video: {
    resolution: string;
    displayMode: 'BORDERLESS' | 'FULLSCREEN' | 'WINDOWED';
    frameCap: '60 FPS' | '144 FPS' | '240 FPS' | 'UNLIMITED';
    qualityPreset: 'LOW' | 'MEDIUM' | 'HIGH' | 'ULTRA';
    vSync: boolean;
    motionBlur: boolean;
    bloom: boolean;
    ambientOcclusion: boolean;
  };
  gameplay: {
    crosshairColor: string;
    crosshairDot: boolean;
    damageNumbers: 'STACKING' | 'FLOATING' | 'OFF';
    autoReload: boolean;
    miniMapScale: number;
    cameraFov: number;
    screenShake: boolean;
  };
  controls: {
    mouseSensitivity: number;
    scopedSensitivity: number;
    invertYAxis: boolean;
    keybinds: { [action: string]: string };
  };
}

