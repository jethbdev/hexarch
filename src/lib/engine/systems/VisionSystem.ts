/**
 * VisionSystem.ts — Owns computing visible tiles per player.
 *
 * Handles all fog-of-war visibility calculations: determining which hexes
 * each player can see based on their units' vision ranges, line-of-sight
 * checks through terrain, and protocol bonuses (Recon). Also provides
 * queries for checking if a hex is visible, explored, or in black fog
 * for a given player.
 *
 * All functions are pure — no state mutation. New data structures are
 * returned rather than modifying inputs.
 */

import type { GameState, HexCoord, UnitState, VisionResult, MapState, FogOfWarState } from '../state/types';
import { GRID_COLS, GRID_ROWS, RECON_VISION_BONUS } from '../state/constants';
import { hexKey, hexDistance, hexesInRangeInBounds, hexLine, isInBounds } from '../map/HexMath';
import { getTile, isTerrainBlockingVision } from '../helpers/hexUtils';

// ---------------------------------------------------------------------------
// Line of Sight
// ---------------------------------------------------------------------------

/**
 * Check if there is clear line of sight from `from` to `to` on the given map.
 *
 * Traces a hex line between the two points and checks each intermediate
 * hex for terrain that blocks vision. Start and end hexes are not checked
 * — only hexes between them.
 */
function hasLineOfSightOnMap(map: MapState, from: HexCoord, to: HexCoord): boolean {
	if (hexDistance(from, to) <= 1) return true;

	const line = hexLine(from, to);
	// Skip start and end hexes; only check intermediate hexes
	for (let i = 1; i < line.length - 1; i++) {
		if (isTerrainBlockingVision(map, line[i])) {
			return false;
		}
	}
	return true;
}

// ---------------------------------------------------------------------------
// Visible Hex Computation
// ---------------------------------------------------------------------------

/**
 * Compute all hexes visible to a player's units.
 *
 * For each alive unit belonging to the player, computes hexes within the
 * unit's vision range that have clear line of sight. If the player has
 * Recon Protocol active, each unit's vision range is increased by 1.
 * Combines all visible hexes into a single set of hex keys.
 */
export function computeVisibleHexes(state: GameState, playerId: number): Set<string> {
	const player = state.players.find((p) => p.id === playerId);
	const hasRecon = player?.protocol === 'recon_protocol';
	const visionBonus = hasRecon ? RECON_VISION_BONUS : 0;

	const visible = new Set<string>();

	const playerUnits = state.units.filter(
		(u) => u.playerId === playerId && u.hp > 0,
	);

	for (const unit of playerUnits) {
		const effectiveVision = unit.vision + visionBonus;
		const candidates = hexesInRangeInBounds(unit.hex, effectiveVision, state.map.cols, state.map.rows);

		for (const hex of candidates) {
			// A unit can always see its own hex
			if (hexDistance(unit.hex, hex) === 0) {
				visible.add(hexKey(hex));
				continue;
			}

			// Check line of sight — terrain must not block
			if (hasLineOfSightOnMap(state.map, unit.hex, hex)) {
				visible.add(hexKey(hex));
			}
		}
	}

	return visible;
}

// ---------------------------------------------------------------------------
// All-Players Visibility
// ---------------------------------------------------------------------------

/**
 * Compute visibility for all players and return an updated FogOfWarState.
 *
 * For each player, computes the new visible set. Newly visible hexes are
 * added to the explored set (gray fog → visible). Previously visible
 * hexes that are no longer visible transition to gray fog (explored but
 * not currently visible). Explored hexes are never lost — they accumulate
 * over the course of the game.
 */
export function computeAllVisibility(state: GameState): FogOfWarState {
	const newVisible: [Set<string>, Set<string>] = [new Set(), new Set()];
	const newExplored: [Set<string>, Set<string>] = [new Set(), new Set()];

	for (let playerId = 0; playerId < 2; playerId++) {
		const visibleForPlayer = computeVisibleHexes(state, playerId);
		newVisible[playerId] = visibleForPlayer;

		// Merge previous explored with newly visible to never lose explored hexes
		const previousExplored = state.fog.explored[playerId];
		const mergedExplored = new Set(previousExplored);

		for (const key of visibleForPlayer) {
			mergedExplored.add(key);
		}

		newExplored[playerId] = mergedExplored;
	}

	return {
		visible: newVisible,
		explored: newExplored,
	};
}

// ---------------------------------------------------------------------------
// Visibility Queries
// ---------------------------------------------------------------------------

/**
 * Check if a specific hex is visible to a player.
 *
 * A hex is visible if its key is in the player's current visible set,
 * meaning one or more of the player's alive units can currently see it.
 */
export function isHexVisibleTo(state: GameState, hex: HexCoord, playerId: number): boolean {
	const key = hexKey(hex);
	return state.fog.visible[playerId].has(key);
}

/**
 * Check if a hex has been explored by a player (gray fog or better).
 *
 * An explored hex is one that the player has seen at some point during
 * the game, even if it is not currently visible. In gray fog, the player
 * can see terrain but not enemy units.
 */
export function isHexExploredBy(state: GameState, hex: HexCoord, playerId: number): boolean {
	const key = hexKey(hex);
	return state.fog.explored[playerId].has(key);
}

/**
 * Get the fog state of a hex for a specific player.
 *
 * Returns:
 * - `'visible'` if the hex is in the player's current visible set.
 * - `'gray'` if the hex has been explored but is not currently visible.
 * - `'black'` if the hex has never been explored by this player.
 */
export function getFogState(state: GameState, hex: HexCoord, playerId: number): 'black' | 'gray' | 'visible' {
	const key = hexKey(hex);

	if (state.fog.visible[playerId].has(key)) {
		return 'visible';
	}

	if (state.fog.explored[playerId].has(key)) {
		return 'gray';
	}

	return 'black';
}
