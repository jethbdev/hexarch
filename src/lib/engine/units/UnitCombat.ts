/**
 * UnitCombat.ts — Attack validation, damage calculation, and combat resolution.
 *
 * Owns all logic for validating attacks, computing damage with modifiers
 * (Mark Target, defending, protocols), executing attacks on the unit array,
 * and determining attackable hexes. No state mutation — all functions are
 * pure and return new data structures.
 */

import type { HexCoord, UnitState, MapState, GameState } from '../state/types';
import {
	AP_COST_ATTACK,
	DEFEND_DAMAGE_REDUCTION,
	MARK_TARGET_BONUS_MULTIPLIER,
	SILENT_PROTOCOL_BONUS,
	VANGUARD_BONUS_MULTIPLIER,
	RAPID_RESPONSE_BONUS_MULTIPLIER,
	AOE_DAMAGE_MULTIPLIER,
	OVERWATCH_TOTAL_REDUCTION
} from '../state/constants';
import { hexKey, hexDistance, hexEquals, hexesInRangeInBounds } from '../map/HexMath';
import { getOccupyingUnit } from '../map/TerrainSystem';
import { hexesWithinDistance } from '../helpers/pathfinding';
import { hasClearLOS } from '../helpers/hexUtils';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Find a unit by ID in the units array. */
function findUnit(units: UnitState[], unitId: string): UnitState | undefined {
	return units.find((u) => u.id === unitId);
}

/** Check if two units belong to different players. */
function areEnemies(a: UnitState, b: UnitState): boolean {
	return a.playerId !== b.playerId;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

/**
 * Validate that an attack is possible. Returns an error message or null.
 *
 * Checks: unit exists, is alive, belongs to current player, has AP,
 * hasn't acted this turn, target exists, target is alive, target is
 * an enemy, target is within attack range, and line of sight is clear.
 */
export function validateAttack(
	state: GameState,
	attackerId: string,
	targetId: string
): string | null {
	const { units, map } = state;
	const attacker = findUnit(units, attackerId);
	const target = findUnit(units, targetId);

	if (!attacker) return `Unit ${attackerId} not found`;
	if (!target) return `Target ${targetId} not found`;

	if (attacker.hp <= 0) return 'Attacker is destroyed';
	if (target.hp <= 0) return 'Target is already destroyed';

	if (attacker.playerId !== state.turn.currentPlayer) return 'Not your turn';
	if (attacker.playerId === target.playerId) return 'Cannot attack friendly units';

	if (state.turn.ap < AP_COST_ATTACK) return 'Not enough AP to attack';
	if (attacker.hasActed) return 'Unit has already acted this turn';

	if (!isInRange(attacker.hex, target.hex, attacker.range)) {
		return 'Target is out of range';
	}

	if (!hasClearLOS(map, attacker.hex, target.hex)) {
		return 'Line of sight is blocked';
	}

	return null;
}

// ---------------------------------------------------------------------------
// Damage Calculation
// ---------------------------------------------------------------------------

/**
 * Calculate damage for an attack, including all modifiers.
 *
 * Applies modifiers in order:
 * 1. Base damage from attacker
 * 2. Mark Target bonus (+50%)
 * 3. Defending reduction (50%)
 * 4. Protocol bonuses (Vanguard, Silent, Rapid Response)
 */
export function calculateDamage(state: GameState, attackerId: string, targetId: string): number {
	const attacker = findUnit(state.units, attackerId);
	const target = findUnit(state.units, targetId);
	if (!attacker || !target) return 0;

	let damage = attacker.damage;

	// Mark Target bonus: +50% damage if target is marked
	damage = applyMarkTargetBonus(damage, target.markedForBonus);

	// Defending reduction: 50% reduction if target is defending
	damage = applyDefendReduction(damage, target.isDefending, false);

	// Protocol bonuses
	damage = applyProtocolDamageBonus(state, attackerId, damage, false);

	return Math.max(0, Math.floor(damage));
}

// ---------------------------------------------------------------------------
// Attack Execution
// ---------------------------------------------------------------------------

/**
 * Execute an attack: deal damage, mark hasActed, decrement AP.
 * Returns { units, damage, destroyed } — does not mutate state.
 */
export function executeAttack(
	state: GameState,
	attackerId: string,
	targetId: string
): { units: UnitState[]; damage: number; destroyed: boolean } {
	const error = validateAttack(state, attackerId, targetId);
	if (error) {
		return { units: state.units, damage: 0, destroyed: false };
	}

	const damage = calculateDamage(state, attackerId, targetId);

	const newUnits = state.units.map((u) => {
		if (u.id === targetId) {
			const newHp = Math.max(0, u.hp - damage);
			return {
				...u,
				hp: newHp,
				// Clear mark regardless of whether the target survived
				markedForBonus: false
			};
		}
		if (u.id === attackerId) {
			return {
				...u,
				hasActed: true
			};
		}
		return u;
	});

	// Decrement AP via the turn state (caller is responsible for applying)
	const target = findUnit(state.units, targetId)!;
	const destroyed = target.hp - damage <= 0;

	return { units: newUnits, damage, destroyed };
}

// ---------------------------------------------------------------------------
// Can Attack Check
// ---------------------------------------------------------------------------

/**
 * Check if a unit can attack this turn.
 *
 * Requirements: unit is alive, belongs to current player, has enough AP,
 * and hasn't acted yet this turn.
 */
export function canUnitAttack(state: GameState, attackerId: string): boolean {
	const unit = findUnit(state.units, attackerId);
	if (!unit) return false;
	if (unit.hp <= 0) return false;
	if (unit.playerId !== state.turn.currentPlayer) return false;
	if (unit.hasActed) return false;
	if (state.turn.ap < AP_COST_ATTACK) return false;
	return true;
}

// ---------------------------------------------------------------------------
// Attackable Hexes
// ---------------------------------------------------------------------------

/**
 * Get all hexes a unit can attack from its position.
 * Returns hex keys of hexes occupied by enemy units within range and LOS.
 */
export function getAttackableHexes(state: GameState, attackerId: string): Set<string> {
	const attacker = findUnit(state.units, attackerId);
	if (!attacker) return new Set();

	const result = new Set<string>();

	// Get all hexes within attack range
	const candidates = hexesWithinDistance(
		attacker.hex,
		attacker.range,
		state.map.cols,
		state.map.rows
	);

	for (const hex of candidates) {
		// Must have clear line of sight
		if (!hasClearLOS(state.map, attacker.hex, hex)) continue;

		// Must be occupied by an enemy unit
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.playerId !== attacker.playerId && occupant.hp > 0) {
			result.add(hexKey(hex));
		}
	}

	return result;
}

// ---------------------------------------------------------------------------
// AoE Damage
// ---------------------------------------------------------------------------

/**
 * Calculate AoE damage for secondary targets.
 * Secondary targets take 50% of the base damage.
 */
export function calculateAoEDamage(baseDamage: number): number {
	return Math.floor(baseDamage * AOE_DAMAGE_MULTIPLIER);
}

// ---------------------------------------------------------------------------
// Range Check
// ---------------------------------------------------------------------------

/**
 * Check if the attacker is within range of the target.
 */
export function isInRange(attackerHex: HexCoord, targetHex: HexCoord, range: number): boolean {
	return hexDistance(attackerHex, targetHex) <= range;
}

// ---------------------------------------------------------------------------
// Damage Modifiers
// ---------------------------------------------------------------------------

/**
 * Apply defending damage reduction.
 *
 * - If the target is defending, damage is reduced by DEFEND_DAMAGE_REDUCTION (50%).
 * - If the target has overwatch active (is defending + overwatch protocol),
 *   damage is reduced by OVERWATCH_TOTAL_REDUCTION (75%).
 */
export function applyDefendReduction(
	damage: number,
	targetIsDefending: boolean,
	overwatchActive: boolean
): number {
	if (overwatchActive) {
		return damage * (1 - OVERWATCH_TOTAL_REDUCTION);
	}
	if (targetIsDefending) {
		return damage * (1 - DEFEND_DAMAGE_REDUCTION);
	}
	return damage;
}

/**
 * Apply Mark Target bonus damage.
 * Marked targets take +50% damage.
 */
export function applyMarkTargetBonus(damage: number, targetIsMarked: boolean): number {
	if (targetIsMarked) {
		return damage * (1 + MARK_TARGET_BONUS_MULTIPLIER);
	}
	return damage;
}

/**
 * Apply protocol damage bonuses (Vanguard, Silent, Rapid Response).
 *
 * - Vanguard: +15% damage on first offensive action this round.
 * - Silent: +10 flat damage on first stealth attack this round.
 * - Rapid Response: +15% damage on first reaction attack this round.
 */
export function applyProtocolDamageBonus(
	state: GameState,
	attackerId: string,
	damage: number,
	isReaction: boolean
): number {
	const attacker = findUnit(state.units, attackerId);
	if (!attacker) return damage;

	const player = state.players.find((p) => p.id === attacker.playerId);
	if (!player || !player.protocol) return damage;

	const protocol = player.protocol;
	let modifiedDamage = damage;

	// Vanguard Protocol: +15% on first offensive action this round
	if (protocol === 'vanguard' && !state.turn.firstOffensiveUsed) {
		modifiedDamage += modifiedDamage * VANGUARD_BONUS_MULTIPLIER;
	}

	// Silent Protocol: +10 flat on first stealth attack this round
	if (protocol === 'silent' && attacker.isStealthed && !state.turn.firstOffensiveUsed) {
		modifiedDamage += SILENT_PROTOCOL_BONUS;
	}

	// Rapid Response Protocol: +15% on first reaction attack this round
	if (protocol === 'rapid_response' && isReaction && !state.turn.firstReactionUsed) {
		modifiedDamage += modifiedDamage * RAPID_RESPONSE_BONUS_MULTIPLIER;
	}

	return modifiedDamage;
}
