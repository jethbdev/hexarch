/**
 * ReactionSystem.ts — Owns reaction attack triggers and resolution.
 *
 * Manages the full lifecycle of reaction (overwatch) attacks: determining
 * which units can react, detecting when a moving unit triggers a reaction
 * opportunity, executing the reaction attack with protocol bonuses
 * (Rapid Response), and resetting reaction flags each round.
 *
 * All functions are pure — no state mutation. New data structures are
 * returned rather than modifying inputs.
 */

import type { GameState, HexCoord, UnitState } from '../state/types';
import { REACTION_RANGE, RAPID_RESPONSE_BONUS_MULTIPLIER, REACTIONS_PER_ROUND } from '../state/constants';
import { hexKey, hexDistance } from '../map/HexMath';
import { getOccupyingUnit } from '../map/TerrainSystem';
import { applyDefendReduction, applyMarkTargetBonus, applyProtocolDamageBonus } from '../units/UnitCombat';

// ---------------------------------------------------------------------------
// Reaction Eligibility
// ---------------------------------------------------------------------------

/**
 * Check if a unit can perform a reaction attack.
 *
 * A unit can react if it is alive, hasn't already reacted this round,
 * and is not stealthed (stealthed units cannot trigger reactions).
 */
export function canReact(unit: UnitState): boolean {
	return unit.hp > 0 && !unit.hasReacted && !unit.isStealthed;
}

// ---------------------------------------------------------------------------
// Reaction Trigger Detection
// ---------------------------------------------------------------------------

/**
 * Check if a reaction attack is triggered when a unit moves from one hex
 * to another. Returns the list of enemy units that could react.
 *
 * A reaction triggers when the moving unit either:
 * (a) Enters the range of an enemy unit (the destination hex is within
 *     REACTION_RANGE of an enemy that can react), OR
 * (b) Leaves the range of an enemy unit (the origin hex was within
 *     REACTION_RANGE of an enemy, but the destination is not).
 *
 * Both conditions are checked so that moving away from an enemy also
 * grants a reaction opportunity.
 */
export function checkReactionTrigger(
	movingUnit: UnitState,
	fromHex: HexCoord,
	toHex: HexCoord,
	allUnits: UnitState[],
): UnitState[] {
	const reactors: UnitState[] = [];

	for (const unit of allUnits) {
		// Must be an enemy of the moving unit
		if (unit.playerId === movingUnit.playerId) continue;
		// Must be alive and able to react
		if (!canReact(unit)) continue;

		const distFrom = hexDistance(unit.hex, fromHex);
		const distTo = hexDistance(unit.hex, toHex);

		// (a) Moving unit enters enemy's reaction range
		const enteringRange = distTo <= REACTION_RANGE;
		// (b) Moving unit leaves enemy's reaction range
		const leavingRange = distFrom <= REACTION_RANGE && distTo > REACTION_RANGE;

		if (enteringRange || leavingRange) {
			reactors.push(unit);
		}
	}

	return reactors;
}

/**
 * Get all units that would trigger a reaction attack when moving to a hex.
 *
 * Similar to checkReactionTrigger but only considers the destination hex,
 * not the movement origin. Used for previewing which enemies would get
 * a reaction opportunity before committing to a move.
 */
export function getReactionTriggers(
	movingUnit: UnitState,
	targetHex: HexCoord,
	allUnits: UnitState[],
): UnitState[] {
	const reactors: UnitState[] = [];

	for (const unit of allUnits) {
		// Must be an enemy of the moving unit
		if (unit.playerId === movingUnit.playerId) continue;
		// Must be alive and able to react
		if (!canReact(unit)) continue;

		const dist = hexDistance(unit.hex, targetHex);

		if (dist <= REACTION_RANGE) {
			reactors.push(unit);
		}
	}

	return reactors;
}

// ---------------------------------------------------------------------------
// Reaction Execution
// ---------------------------------------------------------------------------

/**
 * Execute a reaction attack. Returns updated units array, damage dealt,
 * and whether the target was destroyed.
 *
 * Calculates damage using the reactor's base damage with modifiers:
 * - Mark Target bonus if the target is marked
 * - Defend reduction if the target is defending
 * - Protocol bonuses, including Rapid Response (+15% damage for the
 *   first reaction attack each round)
 *
 * Marks the reactor as hasReacted=true. Does not mutate input state.
 */
export function executeReaction(
	state: GameState,
	reactorId: string,
	targetId: string,
): { units: UnitState[]; damage: number; destroyed: boolean } {
	const reactor = state.units.find((u) => u.id === reactorId);
	const target = state.units.find((u) => u.id === targetId);

	if (!reactor || !target) {
		return { units: state.units, damage: 0, destroyed: false };
	}

	if (!canReact(reactor)) {
		return { units: state.units, damage: 0, destroyed: false };
	}

	// Calculate damage with reaction-specific protocol bonuses
	let damage = reactor.damage;

	// Mark Target bonus: +50% damage if target is marked
	damage = applyMarkTargetBonus(damage, target.markedForBonus);

	// Defend reduction: check if target is defending and if overwatch applies
	const overwatchActive = state.players.some(
		(p) => p.id === target.playerId && p.protocol === 'overwatch' && target.isDefending,
	);
	damage = applyDefendReduction(damage, target.isDefending, overwatchActive);

	// Protocol bonuses with isReaction=true for Rapid Response
	damage = applyProtocolDamageBonus(state, reactorId, damage, true);

	damage = Math.max(0, Math.floor(damage));

	// Apply damage and mark reactor as having reacted
	const newHp = Math.max(0, target.hp - damage);
	const targetDestroyed = newHp <= 0;

	const units = state.units.map((u) => {
		if (u.id === targetId) {
			return {
				...u,
				hp: newHp,
				markedForBonus: false,
			};
		}
		if (u.id === reactorId) {
			return {
				...u,
				hasReacted: true,
			};
		}
		return u;
	});

	return { units, damage, destroyed: targetDestroyed };
}

// ---------------------------------------------------------------------------
// Reaction Reset
// ---------------------------------------------------------------------------

/**
 * Reset all reaction flags at the start of a new round.
 *
 * Sets hasReacted to false for every unit, allowing them to perform
 * one reaction attack per round. Returns a new units array without
 * mutating the input.
 */
export function resetReactions(units: UnitState[]): UnitState[] {
	return units.map((unit) => ({
		...unit,
		hasReacted: false,
	}));
}
