/**
 * constants.ts — All magic numbers and configuration for Hex Naval Tactics.
 *
 * Owns AP costs, grid dimensions, balance tunables, protocol bonuses,
 * terrain rules, and any other hard-coded values the engine references.
 * No logic here — only constant exports.
 */

import type { MatchType, ProtocolId, TerrainType, UnitType } from './types';

// ---------------------------------------------------------------------------
// Grid & Layout
// ---------------------------------------------------------------------------

/** Number of hex columns (flat-top orientation). */
export const GRID_COLS = 18;

/** Number of hex rows. */
export const GRID_ROWS = 13;

/** Total connected playable tiles on the 18x13 Space Hub arena. */
export const TOTAL_TILES = 224;


/** Hex radius in pixels (map scale; larger = bigger battlefield on screen). */
export const HEX_RADIUS = 40;

/** Horizontal distance between hex centers in flat-top layout. */
export const HEX_WIDTH = Math.sqrt(3) * HEX_RADIUS;

/** Vertical distance between hex row centers in flat-top layout. */
export const HEX_HEIGHT = 2 * HEX_RADIUS;

/** Vertical spacing between rows (3/4 of hex height). */
export const HEX_ROW_STEP = HEX_HEIGHT * 0.75;

// ---------------------------------------------------------------------------
// Turn & AP
// ---------------------------------------------------------------------------

/** Action points granted per turn. */
export const AP_PER_TURN = 2;

/** AP cost to move a unit. */
export const AP_COST_MOVE = 1;

/** AP cost to attack. */
export const AP_COST_ATTACK = 1;

/** AP cost to scan. */
export const AP_COST_SCAN = 1;

/** AP cost to defend. */
export const AP_COST_DEFEND = 1;

/** AP cost to end a turn (0 — but listed for completeness). */
export const AP_COST_END_TURN = 0;

/** Maximum rounds before a match is forced to end (0 = unlimited). */
export const MAX_ROUNDS = 0;

// ---------------------------------------------------------------------------
// Control Points
// ---------------------------------------------------------------------------

/** Number of consecutive rounds a unit must stand on an enemy control point to capture it. */
export const CAPTURE_ROUNDS_REQUIRED = 2;

// ---------------------------------------------------------------------------
// Reaction Attacks
// ---------------------------------------------------------------------------

/** Maximum reaction attacks a unit may perform per round. */
export const REACTIONS_PER_ROUND = 1;

/** Range (in hexes) at which a unit triggers reaction attacks from adjacent enemies. */
export const REACTION_RANGE = 1;

// ---------------------------------------------------------------------------
// Stealth
// ---------------------------------------------------------------------------

/** Default number of rounds a submarine stays hidden after diving. */
export const STEALTH_DURATION = 2;

/** Units that can detect stealthed submarines without scanning. */
export const STEALTH_DETECTOR_TYPES: UnitType[] = ['destroyer'];

// ---------------------------------------------------------------------------
// Fog of War
// ---------------------------------------------------------------------------

/** Base vision for a hex tile with no unit (always 0 — only units provide vision). */
export const BASE_HEX_VISION = 0;

// ---------------------------------------------------------------------------
// Terrain Rules
// ---------------------------------------------------------------------------

export const TERRAIN_MOVEMENT_COST: Record<TerrainType, number> = {
	open: 1,
	island: 2,
	storm: 2,
	current: 1,
	high_terrain: 3
};

/** Whether a terrain type blocks movement entirely. */
export const TERRAIN_BLOCKS_MOVEMENT: Record<TerrainType, boolean> = {
	open: false,
	island: true,
	storm: true,
	current: false,
	high_terrain: true
};

/** Whether a terrain type blocks line-of-sight (for attacks/abilities). */
export const TERRAIN_BLOCKS_VISION: Record<TerrainType, boolean> = {
	open: false,
	island: true,
	storm: false,
	current: false,
	high_terrain: true
};

/** Whether a terrain type blocks placement (units cannot start on these tiles). */
export const TERRAIN_BLOCKS_PLACEMENT: Record<TerrainType, boolean> = {
	open: false,
	island: true,
	storm: true,
	current: false,
	high_terrain: false
};

/** Direction of current tiles — shifts units that end their turn on them. */
export const CURRENT_DIRECTION = { dq: 1, dr: 0 } as const;

/** Damage dealt per turn by storm tiles to units standing on them. */
export const STORM_DAMAGE_PER_TURN = 0;

/** Bonus movement when entering a current tile (moves 1 extra hex in current direction). */
export const CURRENT_BOOST = 1;

// ---------------------------------------------------------------------------
// Damage & Combat
// ---------------------------------------------------------------------------

/** Damage reduction percentage when a unit is defending (0–1). */
export const DEFEND_DAMAGE_REDUCTION = 0.5;

/** Bonus damage multiplier from Mark Target ability. */
export const MARK_TARGET_BONUS_MULTIPLIER = 0.5;

/** Bonus flat damage from Silent Protocol's first stealth attack. */
export const SILENT_PROTOCOL_BONUS = 10;

/** Bonus damage multiplier from Vanguard Protocol's first offensive. */
export const VANGUARD_BONUS_MULTIPLIER = 0.15;

/** Bonus damage multiplier from Rapid Response Protocol's first reaction. */
export const RAPID_RESPONSE_BONUS_MULTIPLIER = 0.15;

/** AoE damage multiplier (applied to the unit's base damage for hexes other than primary target). */
export const AOE_DAMAGE_MULTIPLIER = 0.5;

/** Flame Tank's Napalm Burst AoE applies burn for this many rounds. */
export const NAPALM_BURN_ROUNDS = 1;

/** Burn damage per round from Napalm. */
export const NAPALM_BURN_DAMAGE = 15;

// ---------------------------------------------------------------------------
// Ability-Specific Constants
// ---------------------------------------------------------------------------

/** Sonar Sweep (Destroyer) reveal radius. */
export const SONAR_RADIUS = 3;

/** Naval Barrage (Battleship) AoE radius. */
export const BARRAGE_RADIUS = 2;

/** Apocalypse Cannon (Dreadnought) AoE radius. */
export const APOCALYPSE_RADIUS = 3;

/** Cluster Strike (Artillery) AoE radius. */
export const CLUSTER_RADIUS = 2;

/** Napalm Burst (Flame Tank) AoE radius. */
export const NAPALM_RADIUS = 1;

/** Drone Recon (Carrier) — how many hexes the drone can move from carrier. */
export const DRONE_RECON_RANGE = 4;

/** Airstrike (Carrier) damage. */
export const AIRSTRIKE_DAMAGE = 30;

/** Airstrike (Carrier) range from carrier position. */
export const AIRSTRIKE_RANGE = 4;

/** EMP Pulse (Corvette) — how many rounds the target's ability is disabled. */
export const EMP_DISABLE_ROUNDS = 1;

/** Quick Strike (Combat Drone) — allows a bonus move after attacking. */
export const QUICK_STRIKE_BONUS_MOVE = 1;

/** Armor Push (Tank) duration in rounds — ignore reaction attacks. */
export const ARMOR_PUSH_DURATION = 1;

// ---------------------------------------------------------------------------
// Protocols
// ---------------------------------------------------------------------------

export const PROTOCOL_IDS: ProtocolId[] = [
	'blitz',
	'fortress',
	'recon_protocol',
	'siege',
	'silent',
	'electronic_warfare',
	'rapid_response',
	'logistics',
	'overwatch',
	'vanguard'
];

export const PROTOCOL_NAMES: Record<ProtocolId, string> = {
	blitz: 'Blitz Protocol',
	fortress: 'Fortress Protocol',
	recon_protocol: 'Recon Protocol',
	siege: 'Siege Protocol',
	silent: 'Silent Protocol',
	electronic_warfare: 'Electronic Warfare Protocol',
	rapid_response: 'Rapid Response Protocol',
	logistics: 'Logistics Protocol',
	overwatch: 'Overwatch Protocol',
	vanguard: 'Vanguard Protocol'
};

export const PROTOCOL_DESCRIPTIONS: Record<ProtocolId, string> = {
	blitz: 'First move each turn +1 tile (rounds 1–2)',
	fortress: 'First successful enemy capture round ignored',
	recon_protocol: 'All units +1 vision',
	siege: 'Battleship/Artillery/Flame Tank/Dreadnought AoE +1 radius; revealed until end of round',
	silent: 'Submarine first stealth attack per round +10 damage',
	electronic_warfare: 'Hacker Ship/Land Hacker ability cooldown −1',
	rapid_response: 'First reaction attack each round +15% damage',
	logistics: 'Destroyer/Recon/Carrier/Hacker Ship/Land Hacker: after Scan, may move 1 tile',
	overwatch: 'Defend action grants increased damage reduction until next turn',
	vanguard: 'First offensive action each round +15% damage'
};

// Protocol bonuses applied as numeric values

/** Blitz Protocol: extra movement range for first move (rounds 1–2 only). */
export const BLITZ_EXTRA_MOVE = 1;
/** Blitz Protocol: only active during these rounds. */
export const BLITZ_ACTIVE_ROUNDS = [1, 2];

/** Recon Protocol: vision bonus. */
export const RECON_VISION_BONUS = 1;

/** Siege Protocol: AoE radius bonus. */
export const SIEGE_AOE_RADIUS_BONUS = 1;

/** Electronic Warfare Protocol: cooldown reduction. */
export const EW_COOLDOWN_REDUCTION = 1;

/** Overwatch Protocol: extra damage reduction on top of defend. */
export const OVERWATCH_EXTRA_REDUCTION = 0.25;

/** Overwatch Protocol: total defend reduction when overwatch is active. */
export const OVERWATCH_TOTAL_REDUCTION = DEFEND_DAMAGE_REDUCTION + OVERWATCH_EXTRA_REDUCTION;

/** Phase where players select their command protocol (before setup). */
export const PHASE_PROTOCOL = 'protocol' as const;

// ---------------------------------------------------------------------------
// Unit Categories
// ---------------------------------------------------------------------------

export const SEA_UNIT_TYPES: UnitType[] = [
	'destroyer',
	'battleship',
	'submarine',
	'carrier',
	'corvette',
	'hacker_ship',
	'dreadnought'
];

export const LAND_UNIT_TYPES: UnitType[] = [
	'tank',
	'artillery',
	'recon',
	'land_hacker',
	'anti_air',
	'flame_tank',
	'combat_drone'
];

export const AMPHIBIOUS_UNIT_TYPES: UnitType[] = ['marine_squad', 'hovercraft'];

/** Units that can perform the Scan action. */
export const SCAN_CAPABLE_TYPES: UnitType[] = [
	'destroyer',
	'carrier',
	'recon',
	'hacker_ship',
	'land_hacker'
];

/** Units that benefit from Logistics Protocol bonus move after scanning. */
export const LOGISTICS_BONUS_MOVE_TYPES: UnitType[] = [
	'destroyer',
	'recon',
	'carrier',
	'hacker_ship',
	'land_hacker'
];

/** Units that gain AoE radius from Siege Protocol. */
export const SIEGE_AOE_TYPES: UnitType[] = ['battleship', 'artillery', 'flame_tank', 'dreadnought'];

/** Units affected by Electronic Warfare Protocol cooldown reduction. */
export const EW_COOLDOWN_TYPES: UnitType[] = ['hacker_ship', 'land_hacker'];

// ---------------------------------------------------------------------------
export const ALL_BATTLEFRAME_UNIT_TYPES: UnitType[] = [
	'tank',
	'artillery',
	'anti_air',
	'recon',
	'submarine',
	'land_hacker',
	'hovercraft',
	'mine_layer',
	'flame_tank',
	'destroyer',
	'combat_drone',
	'battleship',
	'carrier',
	'corvette',
	'hacker_ship',
	'dreadnought'
];

/** Max units per player. */
export const MAX_UNITS_PER_PLAYER = 7;

/** Which unit types are valid for a given match type. */
export const MATCH_UNIT_TYPES: Record<MatchType, UnitType[]> = {
	sea: ALL_BATTLEFRAME_UNIT_TYPES,
	land: ALL_BATTLEFRAME_UNIT_TYPES
};

/** Default debug skin prefs: every match unit + control point per player → `default`. */
export function buildDefaultDebugSkinPreferences(mapType: MatchType): Record<string, string> {
	const out: Record<string, string> = {};
	const types = MATCH_UNIT_TYPES[mapType];
	for (const pid of [0, 1]) {
		out[`${pid}:control_point`] = 'default';
		for (const ut of types) {
			out[`${pid}:${ut}`] = 'default';
		}
	}
	return out;
}

// ---------------------------------------------------------------------------
// Starting Positions (column indices)
// ---------------------------------------------------------------------------

/** Blue player (player 0) starts on left columns. */
export const BLUE_START_COLUMNS = [0, 1, 2, 3, 4];

/** Red player (player 1) starts on right columns (mirrored 5 columns). */
export const RED_START_COLUMNS = [13, 14, 15, 16, 17];

/** Column index for blue control point. */
export const BLUE_CONTROL_POINT_COL = 1;

/** Column index for red control point. */
export const RED_CONTROL_POINT_COL = 16;

/** Center column for UI overlays (`floor(GRID_COLS / 2)`). */
export const CENTER_COL = 9;


// ---------------------------------------------------------------------------
// UUID Prefixes (for debugging)
// ---------------------------------------------------------------------------

export const UNIT_ID_PREFIX = 'unit_';
export const PLAYER_ID_PREFIX = 'player_';

// ---------------------------------------------------------------------------
// Default State Values
// ---------------------------------------------------------------------------

export const DEFAULT_CAMERA: { offsetX: number; offsetY: number; zoom: number } = {
	offsetX: 0,
	offsetY: 0,
	zoom: 1
};

export const DEFAULT_DEBUG = {
	enabled: false,
	showCoords: false,
	showFog: true,
	showPaths: false,
	showVision: false,
	showCenter: false,
	timerPaused: true
};



export const DEFAULT_TUTORIAL = {
	active: false,
	step: 0,
	highlightedHexes: new Set<string>(),
	allowedActions: null as string[] | null,
	message: ''
};

export const DEFAULT_UI = {
	selectedHex: null as null,
	selectedUnit: null as string | null,
	hoveredHex: null as null,
	movableHexes: new Set<string>(),
	attackableHexes: new Set<string>(),
	scannable: false,
	pendingAction: null as { type: 'move' | 'attack' | 'ability' | 'scan'; unitId: string } | null,
	mapMoveAnimationDepth: 0
};
