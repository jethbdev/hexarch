import type { ProtocolId } from '$lib/engine/state/types';
import { PROTOCOL_NAMES, PROTOCOL_DESCRIPTIONS } from '$lib/engine/state/constants';

export interface ProtocolInfo {
  id: ProtocolId;
  name: string;
  commanderName: string;
  commanderTitle: string;
  portraitUrl?: string;
  modelUrl?: string;
  description: string;
  category: string;
  theme: string;
  timing: string;
  heroModifier: string;
  trigger: string;
  effect: string;
  flavor: string;
  intensity: string;
  intensityPct?: number;
  colorHex?: string;
  accentHex?: string;
  synergies: Array<{ name: string; role: string; desc: string }>;
  draftTip: string;

  simType: 'movement_boost' | 'defense_shield' | 'radar_sweep' | 'siege_strike' | 'stealth_ambush' | 'ew_disrupt' | 'counter_strike' | 'logistics_repair' | 'overwatch_zone' | 'vanguard_crit';
}


export const PROTOCOLS: ProtocolInfo[] = [
  {
    id: 'blitz',
    name: PROTOCOL_NAMES.blitz,
    commanderName: 'Vale',
    commanderTitle: 'Apex Fleet Interceptor',
    portraitUrl: '/models/commanders/vale/portrait.png',
    modelUrl: '/models/commanders/vale/idle.fbx',
    colorHex: '#38bdf8',
    accentHex: '#0284c7',
    description: PROTOCOL_DESCRIPTIONS.blitz,
    category: 'mobility',
    theme: 't-blue',
    timing: 'Rounds 1–2',
    heroModifier: '+1 TILE MOVE',
    trigger: 'First Move action executed each turn during early rounds 1–2.',
    effect: 'Selected vessel gains +1 additional tile of movement speed without extra AP cost.',
    flavor: 'Strike fast. The initiative belongs to those who seize it in the opening moments.',
    intensity: 'High Impact',
    intensityPct: 80,
    synergies: [
      { name: 'Destroyer', role: 'Fast Recon', desc: 'Secure central capture zones on round 1.' },
      { name: 'Cruiser', role: 'Frontline Escort', desc: 'Rapidly close distance to establish firing lines.' },
      { name: 'Amphibious Assault', role: 'Flanker', desc: 'Traverse difficult island terrain ahead of enemy radar.' }
    ],
    draftTip: 'Draft when facing slower battleship fleets or maps with distant strategic control points.',
    simType: 'movement_boost'
  },
  {
    id: 'fortress',
    name: PROTOCOL_NAMES.fortress,
    commanderName: 'Brann',
    commanderTitle: 'Iron Bastion Warlord',
    colorHex: '#f59e0b',
    accentHex: '#d97706',
    description: PROTOCOL_DESCRIPTIONS.fortress,
    category: 'defense',
    theme: 't-gold',
    timing: 'Continuous Passive',
    heroModifier: '+2 ARMOR PLATING',
    trigger: 'Allied vessel positioned adjacent to Flagship or landmass island hexes.',
    effect: 'Incoming kinetic and explosive damage reduced by a flat +2 Armor threshold.',
    flavor: 'Let them break against our hulls like waves upon the iron cliffside.',
    intensity: 'Maximum Defense',
    intensityPct: 90,
    synergies: [
      { name: 'Dreadnought', role: 'Anchor Flagship', desc: 'Creates an impenetrable defensive pocket for allies.' },
      { name: 'Carrier', role: 'Backline Support', desc: 'Protects vulnerable hangar bays from enemy torpedo runs.' },
      { name: 'Battleship', role: 'Heavy Artillery', desc: 'Survives long-range counter-battery fire.' }
    ],
    draftTip: 'Draft when defending narrow straits or playing an attrition/control strategy.',
    simType: 'defense_shield'
  },
  {
    id: 'recon_protocol',
    name: PROTOCOL_NAMES.recon_protocol,
    commanderName: 'Isolde',
    commanderTitle: 'Sensory Array Director',
    portraitUrl: '/models/commanders/isolde/portrait.png',
    modelUrl: '/models/commanders/isolde/idle.fbx',
    colorHex: '#06b6d4',
    accentHex: '#0891b2',
    description: PROTOCOL_DESCRIPTIONS.recon_protocol,
    category: 'intel',
    theme: 't-cyan',
    timing: 'Passive Radar',
    heroModifier: '+2 RADAR VISION',
    trigger: 'Continuous sensory array operation across all fleet hulls.',
    effect: 'Extends fog-of-war vision radius by +2 hexes and reveals cloaked enemy vessels in visual range.',
    flavor: 'Knowledge is the premier weapon; radar sees what darkness conceals.',
    intensity: 'Tactical Intel',
    intensityPct: 65,
    synergies: [
      { name: 'Destroyer', role: 'Sonar Interceptor', desc: 'Pushes radar range deep into enemy territory.' },
      { name: 'Submarine Hunter', role: 'Anti-Sub', desc: 'Instantly unmasks submerged U-boats.' },
      { name: 'Missile Cruiser', role: 'Long-Range Strike', desc: 'Locks onto targets without needing allied forward spotters.' }
    ],
    draftTip: 'Essential against stealth submarine compositions or dense storm fog maps.',
    simType: 'radar_sweep'
  },
  {
    id: 'siege',
    name: PROTOCOL_NAMES.siege,
    commanderName: 'Draven',
    commanderTitle: 'Bulwark Demolisher',
    portraitUrl: '/models/commanders/draven/portrait.png',
    modelUrl: '/models/commanders/draven/idle.fbx',
    colorHex: '#dc2626',
    accentHex: '#991b1b',
    description: PROTOCOL_DESCRIPTIONS.siege,
    category: 'offense',
    theme: 't-red',
    timing: 'On Heavy Attack',
    heroModifier: '+35% SIEGE DMG',
    trigger: 'Attacking fortified island bastions, enemy flagships, or defensive control points.',
    effect: 'Deals +35% bonus armor-piercing damage and ignores 1 point of fortification shielding.',
    flavor: 'No bulwark stands forever against concentrated high-explosive ordnance.',
    intensity: 'Devastating Firepower',
    intensityPct: 95,
    synergies: [
      { name: 'Battleship', role: 'Main Gun Battery', desc: 'Obliterates island garrisons in single salvos.' },
      { name: 'Heavy Cruiser', role: 'Siege Support', desc: 'Cracks heavy armor on enemy command ships.' },
      { name: 'Torpedo Boat', role: 'Point-Blank Burst', desc: 'Maximizes alpha-strike burst potential.' }
    ],
    draftTip: 'Pick when the opponent is turtling around islands or fielding armored flagships.',
    simType: 'siege_strike'
  },
  {
    id: 'silent',
    name: PROTOCOL_NAMES.silent,
    commanderName: 'Kade',
    commanderTitle: 'Abyssal Phantom',
    colorHex: '#a855f7',
    accentHex: '#7e22ce',
    description: PROTOCOL_DESCRIPTIONS.silent,
    category: 'stealth',
    theme: 't-purple',
    timing: 'First Ambush',
    heroModifier: '+10 AMBUSH DMG',
    trigger: 'Submerged or cloaked vessel launching attack from stealth concealment.',
    effect: 'First strike deals +10 flat bonus critical damage and maintains submarine dive state for 1 additional round.',
    flavor: 'Quiet as the oceanic abyss, lethal as the crushing deep.',
    intensity: 'Lethal Ambush',
    intensityPct: 85,
    synergies: [
      { name: 'Attack Submarine', role: 'Deep Stalker', desc: 'Executes one-hit crippling blows on enemy capital ships.' },
      { name: 'Stealth Infiltrator', role: 'Shadow Raider', desc: 'Bypasses frontlines to assassinate carriers.' },
      { name: 'Mine Layer', role: 'Covert Area Denial', desc: 'Deploys hazard fields undetected.' }
    ],
    draftTip: 'Crucial for submarine-centric decks looking to punish isolated enemy cruisers.',
    simType: 'stealth_ambush'
  },
  {
    id: 'electronic_warfare',
    name: PROTOCOL_NAMES.electronic_warfare,
    commanderName: 'Nyx',
    commanderTitle: 'Neural Jammer & EW Specialist',
    portraitUrl: '/models/commanders/nyx/portrait.png',
    colorHex: '#10b981',
    accentHex: '#059669',
    description: PROTOCOL_DESCRIPTIONS.electronic_warfare,
    category: 'disruption',
    theme: 't-green',
    timing: 'Aura Effect',
    heroModifier: '2-HEX DISRUPT',
    trigger: 'Enemy vessel enters within 2 hexes of allied active EW jammer units.',
    effect: 'Scrambles enemy radar, disables tactical active abilities, and increases enemy AP move costs by +1.',
    flavor: 'Blind their sensors, sever their neural links, leave them drifting in darkness.',
    intensity: 'High Disruption',
    intensityPct: 75,
    synergies: [
      { name: 'EW Vessel', role: 'Disruption Node', desc: 'Shuts down enemy capital weapon charge cycles.' },
      { name: 'Corvette', role: 'Fast Jammer', desc: 'Dart into enemy formation to neutralize active abilities.' },
      { name: 'Cruiser', role: 'Combat Anchor', desc: 'Prevents enemy escape during brawls.' }
    ],
    draftTip: 'Hard counters ability-heavy opponents and burst damage combos.',
    simType: 'ew_disrupt'
  },
  {
    id: 'rapid_response',
    name: PROTOCOL_NAMES.rapid_response,
    commanderName: 'Rurik',
    commanderTitle: 'Counter-Battery Strategist',
    portraitUrl: '/models/commanders/rurik/portrait.png',
    modelUrl: '/models/commanders/rurik/idle.fbx',
    colorHex: '#ef4444',
    accentHex: '#ea580c',
    description: PROTOCOL_DESCRIPTIONS.rapid_response,
    category: 'counterattack',
    theme: 't-orange',
    timing: 'Reaction Phase',
    heroModifier: '+15% COUNTER-STRIKE',
    trigger: 'Allied unit is targeted by an adjacent enemy melee or short-range strike.',
    effect: 'Immediately executes a free counter-battery reaction attack dealing +15% retaliatory damage.',
    flavor: 'Every strike against our line is answered in kind before the smoke clears.',
    intensity: 'Reactive Strike',
    intensityPct: 70,
    synergies: [
      { name: 'Destroyer', role: 'Screening Escort', desc: 'Punishes flanking torpedo boats immediately.' },
      { name: 'Heavy Frigate', role: 'Brawler', desc: 'Wins close-quarters damage trades automatically.' },
      { name: 'Patrol Craft', role: 'Chokepoint Guard', desc: 'Secures narrow sea lanes against intruders.' }
    ],
    draftTip: 'Draft against aggressive melee rush fleets or swarm tactics.',
    simType: 'counter_strike'
  },
  {
    id: 'logistics',
    name: PROTOCOL_NAMES.logistics,
    commanderName: 'Petra',
    commanderTitle: 'Chief Supply & Tender Marshal',
    portraitUrl: '/models/commanders/petra/portrait.png',
    modelUrl: '/models/commanders/petra/idle.fbx',
    colorHex: '#eab308',
    accentHex: '#ca8a04',
    description: PROTOCOL_DESCRIPTIONS.logistics,
    category: 'utility',
    theme: 't-gold',
    timing: 'End of Turn',
    heroModifier: '+50% REPAIR / REARM',
    trigger: 'Vessel docked at supply harbor or stationed within 1 hex of an allied Support Carrier.',
    effect: 'Restores +50% more hull points per turn and replenishes depleted tactical ability charges.',
    flavor: 'Amateurs discuss tactics; true naval commanders master logistics.',
    intensity: 'Sustained Warfare',
    intensityPct: 60,
    synergies: [
      { name: 'Support Carrier', role: 'Mobile Repair Bay', desc: 'Keeps vanguard ships fighting indefinitely.' },
      { name: 'Dreadnought', role: 'Endurance Flagship', desc: 'Repairs massive hull damage between battle rounds.' },
      { name: 'Repair Tender', role: 'Field Medic', desc: 'Doubles repair rate on damaged allies.' }
    ],
    draftTip: 'Best for late-game scaling battles and high-health capital ship formations.',
    simType: 'logistics_repair'
  },
  {
    id: 'overwatch',
    name: PROTOCOL_NAMES.overwatch,
    commanderName: 'Sable',
    commanderTitle: 'Precision Sector Sentinel',
    portraitUrl: '/models/commanders/sable/portrait.png',
    modelUrl: '/models/commanders/sable/idle.fbx',
    colorHex: '#f43f5e',
    accentHex: '#be123c',
    description: PROTOCOL_DESCRIPTIONS.overwatch,
    category: 'defense',
    theme: 't-rose',
    timing: 'Enemy Turn',
    heroModifier: '3-HEX INTERCEPT',
    trigger: 'First enemy vessel moving through designated 3-hex firing corridor during opponent turn.',
    effect: 'Halts enemy movement instantly and fires an interception salvo at 80% weapon efficiency.',
    flavor: 'Hold the sightline. Nothing crosses without paying the iron toll.',
    intensity: 'Area Denial',
    intensityPct: 85,
    synergies: [
      { name: 'Artillery Cruiser', role: 'Zone Controller', desc: 'Locks down critical chokepoints and capture gates.' },
      { name: 'Battleship', role: 'Heavy Turret', desc: 'Stops enemy flanking attempts dead in their tracks.' },
      { name: 'Missile Platform', role: 'Long-Range Trap', desc: 'Ambush rushing enemy scouts.' }
    ],
    draftTip: 'Select when holding capture points against fast mobile scout units.',
    simType: 'overwatch_zone'
  },
  {
    id: 'vanguard',
    name: PROTOCOL_NAMES.vanguard,
    commanderName: 'Aurelia',
    commanderTitle: 'First Spear Vanguard',
    portraitUrl: '/models/commanders/aurelia/portrait.png',
    modelUrl: '/models/commanders/aurelia/idle.fbx',
    colorHex: '#fbbf24',
    accentHex: '#f59e0b',
    description: PROTOCOL_DESCRIPTIONS.vanguard,
    category: 'offense',
    theme: 't-amber',
    timing: 'Round 1 Opening',
    heroModifier: '+15% CRIT ENGAGE',
    trigger: 'First combat attack executed during Round 1.',
    effect: 'Guarantees a critical strike dealing +15% bonus armor damage with 100% accuracy.',
    flavor: 'The vanguard does not ask for permission; it breaks the enemy line.',
    intensity: 'First Blood',
    intensityPct: 90,
    synergies: [
      { name: 'Strike Cruiser', role: 'Lead Assailant', desc: 'Deals devastating opening round damage.' },
      { name: 'Destroyer Squad', role: 'Alpha Strike', desc: 'Quickly eliminates enemy scout vessels.' },
      { name: 'Fast Frigate', role: 'Spearhead', desc: 'Forces opponent into early defensive posturing.' }
    ],
    draftTip: 'Ideal for aggressive rush strategies aimed at securing an early numerical advantage.',
    simType: 'vanguard_crit'
  }
];

export const COMMANDERS = PROTOCOLS;

export const PROTOCOL_CATEGORIES = [
  { key: 'all', label: 'ALL' },
  { key: 'mobility', label: 'MOBILITY' },
  { key: 'defense', label: 'DEFENSE' },
  { key: 'offense', label: 'OFFENSE' },
  { key: 'intel', label: 'INTEL' },
  { key: 'stealth', label: 'STEALTH' },
  { key: 'disruption', label: 'DISRUPTION' },
  { key: 'counterattack', label: 'COUNTER' },
  { key: 'utility', label: 'UTILITY' }
];

export function getCommanderById(id: string): ProtocolInfo | undefined {
  return PROTOCOLS.find((p) => p.id === id || p.commanderName.toLowerCase() === id.toLowerCase());
}

