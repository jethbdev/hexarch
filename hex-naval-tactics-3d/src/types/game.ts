export type PlayerId = 0 | 1; // 0 = Blue Fleet, 1 = Red Fleet

export type GamePhase = 'PROTOCOL' | 'SETUP' | 'BATTLE' | 'END';

export type TerrainType = 'OPEN' | 'ISLAND' | 'STORM' | 'CURRENT' | 'HIGH_TERRAIN';

export type UnitType =
  | 'DESTROYER'
  | 'BATTLESHIP'
  | 'SUBMARINE'
  | 'CARRIER'
  | 'CORVETTE'
  | 'HACKER_SHIP'
  | 'DREADNOUGHT';

export type ProtocolType =
  | 'BLITZ'
  | 'FORTRESS'
  | 'RECON'
  | 'SIEGE'
  | 'SILENT'
  | 'ELECTRONIC_WARFARE'
  | 'RAPID_RESPONSE'
  | 'LOGISTICS'
  | 'OVERWATCH'
  | 'VANGUARD';

export interface AxialCoord {
  q: number;
  r: number;
}

export interface OffsetCoord {
  col: number;
  row: number;
}

export interface HexTile {
  col: number;
  row: number;
  q: number;
  r: number;
  terrain: TerrainType;
  isControlPoint?: PlayerId; // 0 for Blue CP (anchored at col 1), 1 for Red CP (anchored at col 18)
}

export interface UnitDefinition {
  type: UnitType;
  name: string;
  role: string;
  hp: number;
  move: number;
  range: number;
  damage: number;
  vision: number;
  abilityName: string;
  abilityApCost: number;
  abilityCooldown: number;
  abilityDescription: string;
  abilityTargetType: 'NONE' | 'HEX' | 'ENEMY_UNIT' | 'SELF';
  abilityRange?: number;
  abilityAoeRadius?: number;
  isScout?: boolean; // can use Scan
}

export interface UnitState {
  id: string;
  type: UnitType;
  owner: PlayerId;
  col: number;
  row: number;
  q: number;
  r: number;
  hp: number;
  maxHp: number;
  hasMoved: boolean;
  hasActed: boolean;
  hasReacted: boolean; // 1 reaction attack per round
  isDefending: boolean;
  isStealthed: boolean;
  stealthTimer: number; // rounds remaining
  empDisabledTimer: number; // rounds disabled
  abilityCooldownRemaining: number;
  isMarked?: boolean; // mark target modifier (+50% damage on next hit)
  revealedUntilRoundEnd?: boolean; // Siege protocol reveal
}

export type VisibilityState = 'BLACK_FOG' | 'GRAY_FOG' | 'VISIBLE';

export interface ProtocolDefinition {
  type: ProtocolType;
  name: string;
  category: 'Mobility' | 'Defense' | 'Intel' | 'Offense' | 'Stealth' | 'Disruption' | 'Counter' | 'Utility';
  description: string;
  summary: string;
}

export interface CombatForecastResult {
  attackerId: string;
  targetId: string;
  baseDamage: number;
  markMod: number;
  defendMod: number;
  protocolFlatMod: number;
  protocolPercentMod: number;
  finalDamage: number;
  targetCurrentHp: number;
  targetFinalHp: number;
  isLethal: boolean;
  notes: string[];
}

export interface ActionLogEntry {
  id: string;
  round: number;
  player: PlayerId;
  text: string;
  type: 'MOVE' | 'ATTACK' | 'ABILITY' | 'SCAN' | 'DEFEND' | 'REACTION' | 'CAPTURE' | 'SYSTEM' | 'STEALTH';
  timestamp: number;
}

export interface GameState {
  phase: GamePhase;
  round: number;
  activePlayer: PlayerId;
  ap: number;
  protocols: {
    0: ProtocolType | null;
    1: ProtocolType | null;
  };
  protocolUsedThisRound: {
    0: {
      blitzMoveUsed?: boolean;
      silentAttackUsed?: boolean;
      rapidResponseUsed?: boolean;
      vanguardAttackUsed?: boolean;
    };
    1: {
      blitzMoveUsed?: boolean;
      silentAttackUsed?: boolean;
      rapidResponseUsed?: boolean;
      vanguardAttackUsed?: boolean;
    };
  };
  fortressNullified: {
    0: boolean;
    1: boolean;
  };
  captureProgress: {
    0: number; // progress on Blue CP (progress made by Red)
    1: number; // progress on Red CP (progress made by Blue)
  };
  units: UnitState[];
  selectedUnitId: string | null;
  selectedAction: 'MOVE' | 'ATTACK' | 'ABILITY' | 'SCAN' | null;
  actionTargetCoords: AxialCoord[]; // valid hexes for selected action
  visibility: {
    0: Map<string, VisibilityState>; // key = `${q},${r}`
    1: Map<string, VisibilityState>;
  };
  discoveredHexes: {
    0: Set<string>;
    1: Set<string>;
  };
  winner: PlayerId | null;
  winReason: 'ELIMINATION' | 'CAPTURE' | null;
  logs: ActionLogEntry[];
}
