/**
 * FogOfWar.ts — Owns fog state management and visibility filtering.
 *
 * Manages the creation, updating, and querying of fog of war state.
 * Provides functions to filter units and map tiles based on what a
 * player can see, and to reveal specific hexes via abilities like Scan.
 * All functions are pure — no state mutation. New data structures are
 * returned rather than modifying inputs.
 */

import type { GameState, HexCoord, UnitState, FogOfWarState } from '../state/types';
import { hexKey, hexDistance } from '../map/HexMath';
import { STEALTH_DETECTOR_TYPES } from '../state/constants';
import { computeVisibleHexes, computeAllVisibility } from '../systems/VisionSystem';
import { hasClearLOS } from '../helpers/hexUtils';

// ---------------------------------------------------------------------------
// Fog State Lifecycle
// ---------------------------------------------------------------------------

/** Create initial fog state for a new game. Nothing is explored. */
export function createInitialFogState(): FogOfWarState {
	return {
		visible: [new Set<string>(), new Set<string>()],
		explored: [new Set<string>(), new Set<string>()],
	};
}

/** Update fog of war after a turn. Computes new visibility and updates explored sets. */
export function updateFogOfWar(state: GameState): FogOfWarState {
	return computeAllVisibility(state);
}

// ---------------------------------------------------------------------------
// Visibility Filtering
// ---------------------------------------------------------------------------

/**
 * Filter units to only those visible to a specific player.
 *
 * A unit is visible to a player if:
 * (a) It is owned by the player, OR
 * (b) It is not stealthed AND is in a visible hex, OR
 * (c) It is stealthed but detected by the player's units (destroyers
 *     within vision range and LOS can detect stealthed submarines).
 */
export function getVisibleUnits(state: GameState, playerId: number): UnitState[] {
	const visibleSet = state.fog.visible[playerId];

	// Collect the player's alive detector units for stealth detection
	const detectorTypes = STEALTH_DETECTOR_TYPES as readonly string[];
	const playerDetectors = state.units.filter(
		(u) => u.playerId === playerId && u.hp > 0 && detectorTypes.includes(u.type),
	);

	return state.units.filter((unit) => {
		// Dead units are never visible
		if (unit.hp <= 0) return false;

		// (a) Units owned by the player are always visible to them
		if (unit.playerId === playerId) return true;

		const unitHexKey = hexKey(unit.hex);

		// (b) Non-stealthed enemy units in visible hexes
		if (!unit.isStealthed && visibleSet.has(unitHexKey)) {
			return true;
		}

		// (c) Stealthed units detected by the player's detector units
		if (unit.isStealthed) {
			for (const detector of playerDetectors) {
				if (
					hexDistance(detector.hex, unit.hex) <= detector.vision &&
					hasClearLOS(state.map, detector.hex, unit.hex)
				) {
					return true;
				}
			}
		}

		return false;
	});
}

/**
 * Filter the map tiles to only those visible to a specific player.
 *
 * Visible hexes include full tile information. Explored (gray fog)
 * hexes show terrain type but no unit information. Black fog hexes
 * are excluded entirely.
 */
export function getVisibleMapTiles(state: GameState, playerId: number): Map<string, unknown> {
	const result = new Map<string, unknown>();
	const visibleSet = state.fog.visible[playerId];
	const exploredSet = state.fog.explored[playerId];

	for (const [key, tile] of state.map.tiles) {
		if (visibleSet.has(key)) {
			// Full info for visible tiles
			result.set(key, tile);
		} else if (exploredSet.has(key)) {
			// Gray fog: terrain type only (no units, no control point owner)
			result.set(key, {
				q: tile.q,
				r: tile.r,
				terrain: tile.terrain,
				isControlPoint: tile.isControlPoint,
			});
		}
		// Black fog hexes are not included
	}

	return result;
}

// ---------------------------------------------------------------------------
// Hex Reveal (for abilities like Scan)
// ---------------------------------------------------------------------------

/** Reveal a specific hex to a player (from ability or scan). Returns updated fog state. */
export function revealHexToPlayer(fog: FogOfWarState, hex: HexCoord, playerId: number): FogOfWarState {
	const key = hexKey(hex);

	const newVisible: [Set<string>, Set<string>] = [
		new Set(fog.visible[0]),
		new Set(fog.visible[1]),
	];
	const newExplored: [Set<string>, Set<string>] = [
		new Set(fog.explored[0]),
		new Set(fog.explored[1]),
	];

	newVisible[playerId].add(key);
	newExplored[playerId].add(key);

	return {
		visible: newVisible,
		explored: newExplored,
	};
}

/** Reveal all hexes within range to a player. Returns updated fog state. */
export function revealHexesToPlayer(fog: FogOfWarState, hexes: HexCoord[], playerId: number): FogOfWarState {
	const newVisible: [Set<string>, Set<string>] = [
		new Set(fog.visible[0]),
		new Set(fog.visible[1]),
	];
	const newExplored: [Set<string>, Set<string>] = [
		new Set(fog.explored[0]),
		new Set(fog.explored[1]),
	];

	for (const hex of hexes) {
		const key = hexKey(hex);
		newVisible[playerId].add(key);
		newExplored[playerId].add(key);
	}

	return {
		visible: newVisible,
		explored: newExplored,
	};
}
