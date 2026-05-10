/**
 * CooldownSystem.ts — Owns cooldown ticking at end of round and per-round flag resets.
 *
 * Manages ability cooldowns: ticking them down each round, setting them when
 * abilities are activated, and applying Electronic Warfare protocol bonuses
 * that reduce cooldowns for hacker units. Also resets per-round combat flags
 * (hasMoved, hasActed, hasReacted, isDefending) at the start of each round.
 *
 * All functions are pure — no state mutation. New data structures are
 * returned rather than modifying inputs.
 */

import type { GameState, UnitState } from '../state/types';
import { EW_COOLDOWN_TYPES, EW_COOLDOWN_REDUCTION } from '../state/constants';
import { hexKey } from '../map/HexMath';

// ---------------------------------------------------------------------------
// Cooldown Ticking
// ---------------------------------------------------------------------------

/**
 * Tick all cooldowns at end of round.
 *
 * For each unit, if currentCooldown > 0, decrement by 1. If the player
 * has Electronic Warfare protocol active and the unit's type is in
 * EW_COOLDOWN_TYPES, decrement by an additional 1 (total of 2).
 * Returns a new units array without mutating the input.
 */
export function tickCooldowns(units: UnitState[], state?: GameState): UnitState[] {
	return units.map((unit) => {
		if (unit.currentCooldown <= 0) return unit;

		let reduction = 1;

		// If a GameState is provided, check if the player has Electronic Warfare protocol
		if (state) {
			const player = state.players.find((p) => p.id === unit.playerId);
			if (player?.protocol === 'electronic_warfare') {
				const ewTypes = EW_COOLDOWN_TYPES as readonly string[];
				if (ewTypes.includes(unit.type)) {
					reduction += EW_COOLDOWN_REDUCTION;
				}
			}
		}

		return {
			...unit,
			currentCooldown: Math.max(0, unit.currentCooldown - reduction),
		};
	});
}

// ---------------------------------------------------------------------------
// Cooldown Setting & Queries
// ---------------------------------------------------------------------------

/** Set a unit's ability cooldown. Returns updated unit. */
export function setCooldown(unit: UnitState, cooldown: number): UnitState {
	return {
		...unit,
		currentCooldown: cooldown,
	};
}

/** Check if a unit's ability is on cooldown. */
export function isOnCooldown(unit: UnitState): boolean {
	return unit.currentCooldown > 0;
}

/**
 * Get the effective cooldown for a unit, considering protocol bonuses.
 *
 * If the player has Electronic Warfare protocol and the unit's type is
 * in EW_COOLDOWN_TYPES, the effective cooldown is reduced by
 * EW_COOLDOWN_REDUCTION (minimum 0). This is used when setting a new
 * cooldown to apply the protocol discount up front.
 */
export function getEffectiveCooldown(unit: UnitState, state: GameState): number {
	const player = state.players.find((p) => p.id === unit.playerId);
	if (!player || player.protocol !== 'electronic_warfare') {
		return unit.currentCooldown;
	}

	const ewTypes = EW_COOLDOWN_TYPES as readonly string[];
	if (!ewTypes.includes(unit.type)) {
		return unit.currentCooldown;
	}

	return Math.max(0, unit.currentCooldown - EW_COOLDOWN_REDUCTION);
}

// ---------------------------------------------------------------------------
// Per-Round Flag Reset
// ---------------------------------------------------------------------------

/**
 * Reset all per-round flags at the start of a new round.
 *
 * Sets hasMoved, hasActed, hasReacted, and isDefending to false
 * for every unit. Returns a new units array without mutating the input.
 */
export function resetPerRoundFlags(units: UnitState[]): UnitState[] {
	return units.map((unit) => ({
		...unit,
		hasMoved: false,
		hasActed: false,
		hasReacted: false,
		isDefending: false,
	}));
}
