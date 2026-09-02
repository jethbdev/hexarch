/**
 * types.ts — Master TypeScript types for Hex Naval Tactics engine.
 *
 * Owns ALL type definitions, interfaces, and type aliases used across
 * the engine. No logic lives here — pure declarations only.
 */

// ---------------------------------------------------------------------------
// Hex Coordinate
// ---------------------------------------------------------------------------

/** Axial hex coordinate (q = column-like axis, r = row-like axis). */
export interface HexCoord {
	q: number;
	r: number;
}

// ---------------------------------------------------------------------------
// Enums / Unions
// ---------------------------------------------------------------------------

/** Match flow: deploy / map prep → combat → end screen. */
export type GamePhase = 'setup' | 'battle' | 'end';

export type MatchType = 'sea' | 'land';

export type Faction = 'blue' | 'red';

export type TerrainType = 'open' | 'island' | 'storm' | 'current' | 'high_terrain';

export type FogState = 'black' | 'gray' | 'visible';

/** Sea units */
export type SeaUnitType =
	| 'destroyer'
	| 'battleship'
	| 'submarine'
	| 'carrier'
	| 'corvette'
	| 'hacker_ship'
	| 'dreadnought';

/** Land units */
export type LandUnitType =
	| 'tank'
	| 'artillery'
	| 'recon'
	| 'land_hacker'
	| 'anti_air'
	| 'flame_tank'
	| 'combat_drone'
	| 'mine_layer';

/** Amphibious units (future-proofed, not yet active) */
export type AmphibiousUnitType = 'marine_squad' | 'hovercraft';

export type UnitType = SeaUnitType | LandUnitType | AmphibiousUnitType;

export type ProtocolId =
	| 'blitz'
	| 'fortress'
	| 'recon_protocol'
	| 'siege'
	| 'silent'
	| 'electronic_warfare'
	| 'rapid_response'
	| 'logistics'
	| 'overwatch'
	| 'vanguard';

// ---------------------------------------------------------------------------
// Unit Types
// ---------------------------------------------------------------------------

export interface BaseUnitStats {
	type: UnitType;
	hp: number;
	move: number;
	range: number;
	damage: number;
	vision: number;
	abilityName: string;
	abilityCooldown: number;
	/** AP cost to activate the ability (1 or 2). */
	abilityCost: number;
	/** Category: 'sea' | 'land' | 'amphibious'. */
	category: 'sea' | 'land' | 'amphibious';
}

export interface UnitStats {
	type: UnitType;
	hp: number;
	maxHp: number;
	move: number;
	range: number;
	damage: number;
	vision: number;
	abilityName: string;
	abilityCooldown: number;
	/** AP cost to activate the ability (1 or 2). */
	abilityCost: number;
	/** Category: 'sea' | 'land' | 'amphibious'. */
	category: 'sea' | 'land' | 'amphibious';
	currentCooldown: number;
	hasMoved: boolean;
	/** Whether this unit has used its major action (attack / ability / scan) this turn. */
	hasActed: boolean;
	isStealthed: boolean;
	stealthRoundsLeft: number;
	isDefending: boolean;
	/** Whether reaction attack was used this round. */
	hasReacted: boolean;
	/** Marked for bonus damage (from Recon's Mark Target). */
	markedForBonus: boolean;
	/** Disabled by EMP Pulse — cannot use ability. */
	isDisabled: boolean;
}

export interface UnitState extends UnitStats {
	id: string;
	playerId: number;
	hex: HexCoord;
	faction: Faction;
	/** Skin variant key, defaults to 'default'. */
	skin: string;
}

// ---------------------------------------------------------------------------
// Map Types
// ---------------------------------------------------------------------------

export interface HexTile {
	q: number;
	r: number;
	terrain: TerrainType;
	isControlPoint: boolean;
	/** Player ID who owns this control point, or undefined. */
	controlPointOwner?: number;
	/** Capture progress in rounds (0–2). */
	captureProgress?: number;
}

export interface MapState {
	/** Number of columns (10 per spec). */
	cols: number;
	/** Number of rows (9 per spec). */
	rows: number;
	/** Hex radius in pixels for rendering (28 per spec). */
	hexRadius: number;
	/** Tile data keyed by `${q},${r}`. */
	tiles: Map<string, HexTile>;
	type: MatchType;
}

// ---------------------------------------------------------------------------
// Player Types
// ---------------------------------------------------------------------------

export interface PlayerState {
	id: number;
	faction: Faction;
	protocol: ProtocolId | null;
	/** The hex where this player's control point is located. */
	controlPointHex: HexCoord | null;
	/** Whether the player's protocol bonus has been consumed this round. */
	protocolUsedThisRound: boolean;
}

// ---------------------------------------------------------------------------
// Turn Types
// ---------------------------------------------------------------------------

export interface TurnState {
	/** Index of the player whose turn it is (0 or 1). */
	currentPlayer: number;
	/** Remaining AP for the current player this turn. */
	ap: number;
	/** Current round number (1-indexed). */
	round: number;
	phase: GamePhase;
	/** Whether the first move this turn has been used (for Blitz protocol). */
	firstMoveUsed: boolean;
	/** Whether the first offensive action this round has been used (for Vanguard protocol). */
	firstOffensiveUsed: boolean;
	/** Whether the first reaction attack this round has been used (for Rapid Response protocol). */
	firstReactionUsed: boolean;
}

// ---------------------------------------------------------------------------
// Fog of War
// ---------------------------------------------------------------------------

export interface FogOfWarState {
	/** Per-player sets of hex keys currently visible. */
	visible: [Set<string>, Set<string>];
	/** Per-player sets of hex keys ever explored (gray fog). */
	explored: [Set<string>, Set<string>];
}

// ---------------------------------------------------------------------------
// UI State
// ---------------------------------------------------------------------------

export interface UIState {
	selectedHex: HexCoord | null;
	selectedUnit: string | null;
	hoveredHex: HexCoord | null;
	movableHexes: Set<string>;
	attackableHexes: Set<string>;
	scannable: boolean;
	pendingAction: { type: 'move' | 'attack' | 'ability' | 'scan'; unitId: string } | null;
	/** Selected tactical perspective player (0 = Player 1/Aegis, 1 = Player 2/Void). Mirrors camera 180° for Player 2. */
	perspectivePlayer?: 0 | 1 | null;
	/** While > 0, `UnitLayer` is animating a unit move/settle — hide range/selection map chrome. */
	mapMoveAnimationDepth: number;
}

// ---------------------------------------------------------------------------
// Camera State
// ---------------------------------------------------------------------------

export interface CameraState {
	offsetX: number;
	offsetY: number;
	zoom: number;
}

// ---------------------------------------------------------------------------
// Debug State
// ---------------------------------------------------------------------------

export interface DebugState {
	enabled: boolean;
	showCoords: boolean;
	showFog: boolean;
	showPaths: boolean;
	showVision: boolean;
	showCenter: boolean;
	timerPaused?: boolean;
	highlightedBase?: 'p1' | 'p2' | 'both' | null;
	/**
	 * Preferred skin pack per player and unit (or `control_point`), e.g. `"0:destroyer"`.

	 * Used for tray previews, drag-deploy, and debug spawn. Values are always packs that
	 * actually define that unit (see {@link normalizeSkinPack}).
	 */
	skinPreferenceByPlayerUnit: Record<string, string>;
}


// ---------------------------------------------------------------------------
// Tutorial State
// ---------------------------------------------------------------------------

export interface TutorialState {
	active: boolean;
	step: number;
	highlightedHexes: Set<string>;
	/** `null` means all actions are allowed. */
	allowedActions: GameCommand['type'][] | null;
	message: string;
}

// ---------------------------------------------------------------------------
// Match Result
// ---------------------------------------------------------------------------

export interface MatchResult {
	winnerId: number;
	condition: 'elimination' | 'capture';
}

// ---------------------------------------------------------------------------
// Root Game State
// ---------------------------------------------------------------------------

export interface GameState {
	map: MapState;
	units: UnitState[];
	players: PlayerState[];
	turn: TurnState;
	fog: FogOfWarState;
	ui: UIState;
	camera: CameraState;
	debug: DebugState;
	tutorial: TutorialState;
	matchResult: MatchResult | null;
}

// ---------------------------------------------------------------------------
// Command Types
// ---------------------------------------------------------------------------

export type GameCommand =
	| { type: 'SELECT_PROTOCOL'; playerId: number; protocol: ProtocolId }
	| { type: 'MOVE_UNIT'; unitId: string; targetHex: HexCoord }
	| { type: 'ATTACK'; attackerId: string; targetId: string }
	| { type: 'USE_ABILITY'; unitId: string; abilityTarget?: HexCoord | string }
	| { type: 'SCAN'; unitId: string }
	| { type: 'DEFEND'; unitId: string }
	| { type: 'END_TURN' }
	| { type: 'END_ROUND' }
	| { type: 'FORCE_PHASE'; phase: GamePhase }
	| { type: 'FORCE_OUTCOME'; outcome: 'victory' | 'defeat' }
	| { type: 'SWITCH_PLAYER'; playerId: number }
	| { type: 'REROLL_MAP' }
	| { type: 'SET_MAP_TYPE'; mapType: MatchType }
	| {
			type: 'DEPLOY_UNIT';
			unitType: UnitType;
			hex: HexCoord;
			playerId: number;
			/** Skin pack id (e.g. `default`, `benin_bronze`). Omitted → `default`. */
			skin?: string;
	  }
	| { type: 'DEPLOY_CONTROL_POINT'; hex: HexCoord; playerId: number };

// ---------------------------------------------------------------------------
// Event Bus Types
// ---------------------------------------------------------------------------

export interface EventMap {
	'unit:moved': { unitId: string; from: HexCoord; to: HexCoord; path: HexCoord[] };
	'unit:attacked': { attackerId: string; targetId: string; damage: number };
	'unit:destroyed': { unitId: string; playerId: number };
	'unit:ability': { unitId: string; ability: string; targetHex?: HexCoord; aoeHexes?: HexCoord[] };
	'unit:defending': { unitId: string; attackerId?: string };
	'unit:reaction': { reactorId: string; triggerHex: HexCoord; attackerId?: string };
	'unit:stealthed': { unitId: string; roundsLeft: number };
	'unit:revealed': { unitId: string };
	'unit:disabled': { unitId: string };
	'unit:marked': { unitId: string };
	'capture:progress': { playerId: number; hex: HexCoord; progress: number };
	'capture:complete': { playerId: number; hex: HexCoord };
	'capture:interrupted': { playerId: number; hex: HexCoord };
	'turn:ended': { playerId: number };
	'round:ended': { round: number };
	'fog:updated': { playerId: number };
	'game:victory': { winnerId: number; condition: 'elimination' | 'capture' };
	'game:phase': { phase: GamePhase };
	'command:rejected': { command: GameCommand; reason: string };
	'ability:sonar': { unitId: string; revealedUnits: string[] };
	'ability:barrage': { unitId: string; affectedHexes: HexCoord[] };
	'ability:dive': { unitId: string };
	'ability:drone_recon': { unitId: string };
	'ability:airstrike': { unitId: string; targetHex: HexCoord };
	'ability:emp': { unitId: string; targetId: string };
	'ability:intercept': { unitId: string; targetId: string };
	'ability:apocalypse': { unitId: string; affectedHexes: HexCoord[] };
	'ability:armor_push': { unitId: string };
	'ability:cluster': { unitId: string; affectedHexes: HexCoord[] };
	'ability:mark_target': { unitId: string; targetId: string };
	'ability:radar_breach': { unitId: string; targetId: string };
	'ability:drone_jam': { unitId: string; targetHex: HexCoord };
	'ability:napalm': { unitId: string; affectedHexes: HexCoord[] };
	'ability:quick_strike': { unitId: string; targetId: string };
	'reaction:triggered': { reactorId: string; targetId: string };
	'protocol:activated': { playerId: number; protocol: ProtocolId };
	'scan:performed': { unitId: string; revealedHexes: HexCoord[] };
	'unit:deployed': { unitId: string; hex: HexCoord; playerId: number };
}

// ---------------------------------------------------------------------------
// Result / Feedback Types
// ---------------------------------------------------------------------------

export interface CommandResult {
	success: boolean;
	reason?: string;
	events?: Array<{ type: keyof EventMap; payload: EventMap[keyof EventMap] }>;
}

export interface DamageResult {
	targetId: string;
	damage: number;
	hpRemaining: number;
	destroyed: boolean;
}

export interface MovePathResult {
	path: HexCoord[];
	cost: number;
}

export interface AbilityResult {
	success: boolean;
	reason?: string;
	affectedUnits: string[];
	affectedHexes: HexCoord[];
}

// ---------------------------------------------------------------------------
// Pathfinding Types
// ---------------------------------------------------------------------------

export interface PathNode {
	hex: HexCoord;
	/** Cumulative movement cost to reach this hex. */
	cost: number;
	/** Parent hex in the path. */
	parent: HexCoord | null;
}

// ---------------------------------------------------------------------------
// Vision Types
// ---------------------------------------------------------------------------

export interface VisionResult {
	visible: Set<string>;
	newlyExplored: Set<string>;
	lostVisibility: Set<string>;
}
