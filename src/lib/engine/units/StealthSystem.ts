/**
 * StealthSystem.ts — Submarine/hidden unit stealth, detection, and visibility logic.
 *
 * Owns all rules for activating stealth (submarine dive), ticking down
 * stealth timers, detecting hidden units, and determining whether a
 * unit is visible to a given player.
 *
 * Detection is based on the STEALTH_DETECTOR_TYPES constant — only
 * specific unit types (e.g. Destroyer) can reveal stealthed units
 * when they are within detection range.
 *
 * All functions are pure — no state mutations, no side effects.
 */

import type { UnitState, MapState, GameState, HexCoord } from '../state/types';
import { STEALTH_DURATION, STEALTH_DETECTOR_TYPES } from '../state/constants';
import { hexKey, hexDistance } from '../map/HexMath';
import { getOccupyingUnit } from '../map/TerrainSystem';

// ---------------------------------------------------------------------------
// Stealth Activation
// ---------------------------------------------------------------------------

/**
 * Activate stealth for a unit (e.g. submarine dive).
 *
 * Sets `isStealthed` to true and `stealthRoundsLeft` to STEALTH_DURATION.
 * Returns a new unit object — the input is not mutated.
 */
export function activateStealth(unit: UnitState): UnitState {
	return {
		...unit,
		isStealthed: true,
		stealthRoundsLeft: STEALTH_DURATION,
	};
}

// ---------------------------------------------------------------------------
// Stealth Timer
// ---------------------------------------------------------------------------

/**
 * Decrement stealth timers at the end of each round.
 *
 * For every unit that is currently stealthed, reduce `stealthRoundsLeft`
 * by 1. When the counter reaches 0, the unit is automatically revealed
 * (`isStealthed` set to false).
 *
 * Returns a new array — the input is not mutated.
 */
export function tickStealthTimers(units: UnitState[]): UnitState[] {
	return units.map((unit) => {
		if (!unit.isStealthed) return unit;

		const newRoundsLeft = unit.stealthRoundsLeft - 1;

		if (newRoundsLeft <= 0) {
			return {
				...unit,
				isStealthed: false,
				stealthRoundsLeft: 0,
			};
		}

		return {
			...unit,
			stealthRoundsLeft: newRoundsLeft,
		};
	});
}

// ---------------------------------------------------------------------------
// Stealth Queries
// ---------------------------------------------------------------------------

/**
 * Check if a unit is currently in stealth mode.
 *
 * This is a simple flag check — it does not consider detection.
 * A stealthed unit may still be visible to opponents if they
 * have detector units nearby (see `isUnitDetected`).
 */
export function isUnitStealthed(unit: UnitState): boolean {
	return unit.isStealthed;
}

/**
 * Check if a unit is visible to a specific player.
 *
 * Visibility rules:
 * 1. A unit is always visible to its own player.
 * 2. A non-stealthed unit is visible to all players.
 * 3. A stealthed unit is only visible if detected by one of
 *    the viewer's detector-type units within their vision range.
 */
export function isUnitVisibleTo(
	unit: UnitState,
	viewerPlayerId: number,
	allUnits: UnitState[],
): boolean {
	// Rule 1: Units are always visible to their own player
	if (unit.playerId === viewerPlayerId) {
		return true;
	}

	// Rule 2: Non-stealthed units are always visible
	if (!unit.isStealthed) {
		return true;
	}

	// Rule 3: Stealthed units are only visible if detected
	return isUnitDetected(unit, viewerPlayerId, allUnits);
}

/**
 * Check if a stealthed unit is detected by any of the viewer's detector units.
 *
 * A detector unit is one whose `type` is listed in STEALTH_DETECTOR_TYPES
 * (currently only 'destroyer'). Detection occurs when the detector is
 * within its own `vision` range of the stealthed unit.
 */
export function isUnitDetected(
	unit: UnitState,
	viewerPlayerId: number,
	allUnits: UnitState[],
): boolean {
	// Only stealthed units can be "detected" — non-stealthed units are just visible
	if (!unit.isStealthed) {
		return true;
	}

	// Find all detector-type units belonging to the viewer
	const detectorUnits = allUnits.filter(
		(u) =>
			u.playerId === viewerPlayerId &&
			u.hp > 0 &&
			(STEALTH_DETECTOR_TYPES as readonly string[]).includes(u.type),
	);

	// Check if any detector is within its vision range of the stealthed unit
	for (const detector of detectorUnits) {
		const dist = hexDistance(detector.hex, unit.hex);
		if (dist <= detector.vision) {
			return true;
		}
	}

	return false;
}

// ---------------------------------------------------------------------------
// Stealth Reveal
// ---------------------------------------------------------------------------

/**
 * Reveal a stealthed unit (from scan, attack, or other game events).
 *
 * Sets `isStealthed` to false and `stealthRoundsLeft` to 0.
 * Returns a new unit object — the input is not mutated.
 */
export function revealUnit(unit: UnitState): UnitState {
	return {
		...unit,
		isStealthed: false,
		stealthRoundsLeft: 0,
	};
}

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

/**
 * Get all units that are currently in stealth mode.
 *
 * Useful for UI highlighting and for game logic that needs to
 * process all hidden units (e.g. end-of-round stealth resolution).
 */
export function getStealthedUnits(units: UnitState[]): UnitState[] {
	return units.filter((u) => u.isStealthed);
}
