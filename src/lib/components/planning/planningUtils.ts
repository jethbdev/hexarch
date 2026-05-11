/**
 * planningUtils.ts — Shared planning phase utilities.
 *
 * Owns deployment zone definitions, unit pools per map type,
 * auto-placement logic, and the handlePlanningComplete function
 * used by both the timer expiry and the "DONE" button.
 */

import type { HexCoord, UnitType, MatchType, HexTile } from '$lib/engine/state/types';
import { getState, setState } from '$lib/engine/state/gameState.svelte';
import { dispatch } from '$lib/engine/core/CommandDispatcher';
import {
	BLUE_START_COLUMNS,
	RED_START_COLUMNS,
	GRID_ROWS
} from '$lib/engine/state/constants';
import { offsetToAxial } from '$lib/engine/map/HexMath';

// ---------------------------------------------------------------------------
// Deployment Zones
// ---------------------------------------------------------------------------

/** Returns true if the given hex (in axial coords) is within the player's deployment zone. */
export const DEPLOY_ZONES: Record<number, (hex: HexCoord) => boolean> = {
	0: (hex) => {
		const cols = BLUE_START_COLUMNS;
		return cols.some((col) => {
			for (let row = 0; row < GRID_ROWS; row++) {
				const ax = offsetToAxial(col, row);
				if (ax.q === hex.q && ax.r === hex.r) return true;
			}
			return false;
		});
	},
	1: (hex) => {
		const cols = RED_START_COLUMNS;
		return cols.some((col) => {
			for (let row = 0; row < GRID_ROWS; row++) {
				const ax = offsetToAxial(col, row);
				if (ax.q === hex.q && ax.r === hex.r) return true;
			}
			return false;
		});
	}
};

/** Precomputed sets of valid deployment hex keys per player (cached on first call). */
const _zoneCache: Record<number, Set<string>> = {};

export function getDeployZoneKeys(playerId: number): Set<string> {
	if (_zoneCache[playerId]) return _zoneCache[playerId];
	const cols = playerId === 0 ? BLUE_START_COLUMNS : RED_START_COLUMNS;
	const keys = new Set<string>();
	for (const col of cols) {
		for (let row = 0; row < GRID_ROWS; row++) {
			const ax = offsetToAxial(col, row);
			keys.add(`${ax.q},${ax.r}`);
		}
	}
	_zoneCache[playerId] = keys;
	return keys;
}

/** Returns all deployment zone hexes (axial coords) for a given player. */
export function getDeployZoneHexes(playerId: number): HexCoord[] {
	const cols = playerId === 0 ? BLUE_START_COLUMNS : RED_START_COLUMNS;
	const result: HexCoord[] = [];
	for (const col of cols) {
		for (let row = 0; row < GRID_ROWS; row++) {
			result.push(offsetToAxial(col, row));
		}
	}
	return result;
}

// ---------------------------------------------------------------------------
// Unit Pools
// ---------------------------------------------------------------------------

export const SEA_UNITS: UnitType[] = [
	'destroyer',
	'battleship',
	'submarine',
	'carrier',
	'corvette',
	'hacker_ship',
	'dreadnought'
];

export const LAND_UNITS: UnitType[] = [
	'tank',
	'artillery',
	'recon',
	'land_hacker',
	'anti_air',
	'flame_tank',
	'combat_drone'
];

/** Get all available unit types for a match type. */
export function getUnitPool(mapType: MatchType): UnitType[] {
	return mapType === 'sea' ? SEA_UNITS : LAND_UNITS;
}

// ---------------------------------------------------------------------------
// Timer Constants
// ---------------------------------------------------------------------------

export const PLANNING_TIMER_NORMAL = 60;
export const PLANNING_TIMER_DEBUG = 999;

// ---------------------------------------------------------------------------
// Auto-Placement & Planning Complete
// ---------------------------------------------------------------------------

/**
 * Completes the planning phase for the current player.
 *
 * Auto-places any undeployed units into random valid hexes within
 * the player's deployment zone, then transitions to the battle phase.
 */
export function handlePlanningComplete(): void {
	const state = getState();
	const playerId = state.turn.currentPlayer;

	// Which unit types are already deployed?
	const deployedTypes = new Set(
		state.units.filter((u) => u.playerId === playerId).map((u) => u.type)
	);

	const allTypes = getUnitPool(state.map.type);
	const undeployedTypes = allTypes.filter((t) => !deployedTypes.has(t));

	if (undeployedTypes.length > 0) {
		// Find empty hexes in player's deployment zone
		const occupiedHexKeys = new Set(state.units.map((u) => `${u.hex.q},${u.hex.r}`));
		const zoneHexes = getDeployZoneHexes(playerId);
		const validHexes = zoneHexes.filter((hex) => {
			const key = `${hex.q},${hex.r}`;
			if (occupiedHexKeys.has(key)) return false;
			// Check terrain allows placement
			const tile = state.map.tiles.get(key);
			if (!tile) return false;
			if (tile.terrain === 'island' || tile.terrain === 'storm') return false;
			return true;
		});

		// Shuffle valid hexes
		for (let i = validHexes.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[validHexes[i], validHexes[j]] = [validHexes[j], validHexes[i]];
		}

		// Assign each undeployed unit to a random valid hex
		undeployedTypes.forEach((unitType, i) => {
			if (!validHexes[i]) return;
			dispatch({
				type: 'DEPLOY_UNIT',
				unitType,
				hex: validHexes[i],
				playerId
			});
		});
	}

	// Advance to battle phase
	dispatch({ type: 'FORCE_PHASE', phase: 'battle' });
}
