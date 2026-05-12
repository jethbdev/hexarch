/**
 * UnitMovement.ts — Movement validation, pathfinding integration,
 * current-drift, and Blitz protocol logic.
 *
 * Owns all logic related to moving units on the hex grid:
 * - Validating whether a move is legal (AP, range, occupancy, terrain)
 * - Computing the set of hexes a unit can reach this turn
 * - Executing a move immutably (new unit position, flags, AP)
 * - Determining if a unit can move at all this turn
 * - Looking up per-hex terrain movement costs
 * - Applying end-of-turn drift from current tiles
 * - Calculating Blitz Protocol movement bonuses
 */

import type { HexCoord, UnitState, MapState, GameState } from '../state/types';
import { AP_COST_MOVE, BLITZ_EXTRA_MOVE, BLITZ_ACTIVE_ROUNDS } from '../state/constants';
// Only computeMovementRange is imported; reconstructPath and MovementRangeResult
// are available from pathfinding.ts but not needed here.
import { computeMovementRange, reconstructPath } from '../helpers/pathfinding';
import { hexKey, hexEquals, isInBounds } from '../map/HexMath';
import {
	getOccupyingUnit,
	isTerrainPassable,
	getTerrainAt,
	getMovementCost
} from '../map/TerrainSystem';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Build the friendly- and enemy-occupied hex-key sets needed by
 * `computeMovementRange`, scoped to a single unit's perspective.
 */
function buildOccupancySets(
	units: UnitState[],
	unitPlayerId: number,
	unitId: string
): { friendlyOccupied: Set<string>; enemyOccupied: Set<string> } {
	const friendlyOccupied = new Set<string>();
	const enemyOccupied = new Set<string>();

	for (const u of units) {
		if (u.id === unitId) continue;
		const key = hexKey(u.hex);
		if (u.playerId === unitPlayerId) {
			friendlyOccupied.add(key);
		} else {
			enemyOccupied.add(key);
		}
	}

	return { friendlyOccupied, enemyOccupied };
}

// ---------------------------------------------------------------------------
// Exported Functions
// ---------------------------------------------------------------------------

/** Validate that a unit can move to the target hex. Returns error message or null. */
export function validateMove(state: GameState, unitId: string, targetHex: HexCoord): string | null {
	const unit = state.units.find((u) => u.id === unitId);
	if (!unit) return 'Unit not found';
	if (unit.hp <= 0) return 'Unit is destroyed';
	if (unit.playerId !== state.turn.currentPlayer) return 'Unit does not belong to current player';
	if (unit.hasMoved) return 'Unit has already moved this turn';
	if (state.turn.ap < AP_COST_MOVE) return 'Not enough AP to move';
	if (hexEquals(unit.hex, targetHex)) return 'Target hex is the same as current hex';

	// Terrain passability
	const targetTerrain = getTerrainAt(state.map, targetHex);
	if (!isTerrainPassable(targetTerrain)) return 'Target hex terrain is impassable';

	// Occupancy — cannot move onto an enemy-occupied hex
	const occupant = getOccupyingUnit(state.units, targetHex);
	if (occupant && occupant.playerId !== unit.playerId) {
		return 'Target hex is occupied by an enemy';
	}

	// Reachability via pathfinding
	const blitzBonus = getBlitzMoveBonus(state, unitId);
	const { friendlyOccupied, enemyOccupied } = buildOccupancySets(
		state.units,
		unit.playerId,
		unitId
	);

	const rangeResult = computeMovementRange({
		map: state.map,
		origin: unit.hex,
		maxMove: unit.move,
		moveBonus: blitzBonus,
		friendlyOccupied,
		enemyOccupied
	});

	const targetKey = hexKey(targetHex);
	if (!rangeResult.reachable.has(targetKey)) {
		return 'Target hex is out of movement range';
	}

	return null;
}

/** Compute the set of hexes a unit can move to this turn. Returns hex keys. */
export function getMovableHexes(state: GameState, unitId: string): Set<string> {
	const unit = state.units.find((u) => u.id === unitId);
	if (!unit || unit.hp <= 0) return new Set();

	const blitzBonus = getBlitzMoveBonus(state, unitId);
	const { friendlyOccupied, enemyOccupied } = buildOccupancySets(
		state.units,
		unit.playerId,
		unitId
	);

	const rangeResult = computeMovementRange({
		map: state.map,
		origin: unit.hex,
		maxMove: unit.move,
		moveBonus: blitzBonus,
		friendlyOccupied,
		enemyOccupied
	});

	// Filter out hexes occupied by enemies — they block stopping but the
	// pathfinder may still include them in the reachable set for routing.
	const movable = new Set<string>();
	for (const key of rangeResult.reachable) {
		if (!enemyOccupied.has(key)) {
			movable.add(key);
		}
	}

	return movable;
}

/**
 * Execute a move: update unit position, mark hasMoved, decrement AP.
 * Returns new units array — does NOT mutate the input.
 *
 * Note: AP decrement (state.turn.ap −= AP_COST_MOVE) and Blitz flag
 * updates (state.turn.firstMoveUsed) must be applied by the calling
 * reducer / command handler, because those live on TurnState, not on units.
 */
export function executeMove(state: GameState, unitId: string, targetHex: HexCoord): UnitState[] {
	return state.units.map((u) => {
		if (u.id !== unitId) return u;
		return {
			...u,
			hex: { q: targetHex.q, r: targetHex.r },
			hasMoved: true
		};
	});
}

/** Check if a unit can move this turn (has AP, hasn't moved yet, etc.) */
export function canUnitMove(state: GameState, unitId: string): boolean {
	const unit = state.units.find((u) => u.id === unitId);
	if (!unit) return false;
	if (unit.hp <= 0) return false;
	if (unit.hasMoved) return false;
	if (unit.playerId !== state.turn.currentPlayer) return false;
	if (state.turn.ap < AP_COST_MOVE) return false;
	return true;
}

/** Get the movement cost from one hex to another based on terrain. */
export function getMovementCostForHex(map: MapState, hex: HexCoord): number {
	const terrain = getTerrainAt(map, hex);
	return getMovementCost(terrain);
}

/**
 * Apply current tile drift at end of turn (if unit is on a 'current' tile).
 * Returns updated unit — immutable, does not mutate the input.
 *
 * Current tiles push the unit one hex in the +q direction (dq=1, dr=0).
 * The drift is skipped if the target hex is out of bounds or impassable.
 */
export function applyCurrentDrift(unit: UnitState, map: MapState): UnitState {
	const terrain = getTerrainAt(map, unit.hex);
	if (terrain !== 'current') return unit;

	const driftTarget: HexCoord = {
		q: unit.hex.q + 1,
		r: unit.hex.r
	};

	// Validate drift destination
	if (!isInBounds(driftTarget, map.cols, map.rows)) return unit;
	const driftTerrain = getTerrainAt(map, driftTarget);
	if (!isTerrainPassable(driftTerrain)) return unit;

	return { ...unit, hex: driftTarget };
}

/**
 * Apply Blitz Protocol bonus: +1 move range for first move in rounds 1–2.
 *
 * Conditions:
 *  - The unit's player has selected the 'blitz' protocol
 *  - The first move this turn has not yet been used (firstMoveUsed === false)
 *  - The current round is within BLITZ_ACTIVE_ROUNDS ([1, 2])
 *
 * Returns the extra movement range (0 or BLITZ_EXTRA_MOVE).
 */
export function getBlitzMoveBonus(state: GameState, unitId: string): number {
	const unit = state.units.find((u) => u.id === unitId);
	if (!unit) return 0;

	const player = state.players[unit.playerId];
	if (!player || player.protocol !== 'blitz') return 0;
	if (state.turn.firstMoveUsed) return 0;
	if (!BLITZ_ACTIVE_ROUNDS.includes(state.turn.round)) return 0;

	return BLITZ_EXTRA_MOVE;
}

/**
 * One shortest-cost path of hexes from `fromHex` to `goalHex`, using the same
 * reachability rules as {@link validateMove}. Caller must pass `state` from
 * **before** the unit is moved (so `unit.hex` matches `fromHex`).
 */
export function computeMovePathHexes(
	state: GameState,
	unitId: string,
	fromHex: HexCoord,
	goalHex: HexCoord
): HexCoord[] {
	const unit = state.units.find((u) => u.id === unitId);
	if (!unit) return [fromHex, goalHex];

	const blitzBonus = getBlitzMoveBonus(state, unitId);
	const { friendlyOccupied, enemyOccupied } = buildOccupancySets(
		state.units,
		unit.playerId,
		unitId
	);

	const rangeResult = computeMovementRange({
		map: state.map,
		origin: fromHex,
		maxMove: unit.move,
		moveBonus: blitzBonus,
		friendlyOccupied,
		enemyOccupied
	});

	const path = reconstructPath(rangeResult.parents, goalHex);
	if (path.length < 2) return [fromHex, goalHex];
	return path;
}
