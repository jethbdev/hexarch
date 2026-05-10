/**
 * UnitAbilities.ts — Owns all ability implementations.
 *
 * Owns the logic for validating, executing, and querying every unit
 * ability in Hex Naval Tactics. Each unit type has a unique ability
 * (the Carrier has two modes: Drone Recon and Airstrike, chosen by
 * the shape of `abilityTarget`).
 *
 * Ability execution is pure — no input state is mutated. The returned
 * AbilityResult describes which units and hexes were affected; the
 * calling reducer / command handler applies the actual state changes
 * (HP reduction, flag updates, cooldowns, AP decrement, etc.).
 */

import type { HexCoord, UnitState, MapState, GameState, AbilityResult } from '../state/types';
import {
	SONAR_RADIUS,
	BARRAGE_RADIUS,
	APOCALYPSE_RADIUS,
	CLUSTER_RADIUS,
	NAPALM_RADIUS,
	DRONE_RECON_RANGE,
	AIRSTRIKE_RANGE,
	ARMOR_PUSH_DURATION,
	NAPALM_BURN_ROUNDS,
	NAPALM_BURN_DAMAGE,
	AOE_DAMAGE_MULTIPLIER,
	SIEGE_AOE_RADIUS_BONUS,
	SIEGE_AOE_TYPES,
	SCAN_CAPABLE_TYPES
} from '../state/constants';
import { hexKey, hexDistance, hexEquals } from '../map/HexMath';
import { getOccupyingUnit } from '../map/TerrainSystem';
import { hexesWithinDistance, computeAoEHexes } from '../helpers/pathfinding';
import { hasClearLOS } from '../helpers/hexUtils';
import { revealUnit, isUnitVisibleTo, isUnitDetected } from './StealthSystem';

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/** Radius for Drone Jam (Anti-Air) — not in constants, local to this module. */
const DRONE_JAM_RADIUS = 2;

/** Type guard: is the ability target a hex coordinate? */
function isHexCoord(target: HexCoord | string | undefined): target is HexCoord {
	return typeof target === 'object' && target !== null && 'q' in target && 'r' in target;
}

/** Type guard: is the ability target a unit ID string? */
function isStringTarget(target: HexCoord | string | undefined): target is string {
	return typeof target === 'string';
}

/** Find a unit by ID. */
function findUnit(units: UnitState[], unitId: string): UnitState | undefined {
	return units.find((u) => u.id === unitId);
}

/**
 * Compute the effective AoE radius for a unit, accounting for the
 * Siege Protocol bonus (+1 radius for battleship/artillery/flame_tank/dreadnought).
 */
function getAoERadius(state: GameState, unit: UnitState, baseRadius: number): number {
	const player = state.players.find((p) => p.id === unit.playerId);
	if (player?.protocol === 'siege' && (SIEGE_AOE_TYPES as readonly string[]).includes(unit.type)) {
		return baseRadius + SIEGE_AOE_RADIUS_BONUS;
	}
	return baseRadius;
}

/**
 * Collect unit IDs of enemies within a hex list that are alive.
 * Optionally also collects stealthed enemies (for reveal-type abilities).
 */
function enemyUnitIdsInHexes(
	units: UnitState[],
	hexes: HexCoord[],
	enemyPlayerId: number,
	includeStealthed = true
): string[] {
	const hexKeys = new Set(hexes.map(hexKey));
	return units
		.filter((u) => u.playerId === enemyPlayerId && u.hp > 0 && hexKeys.has(hexKey(u.hex)))
		.filter((u) => includeStealthed || !u.isStealthed)
		.map((u) => u.id);
}

// ---------------------------------------------------------------------------
// validateAbility
// ---------------------------------------------------------------------------

/**
 * Validate that an ability can be used. Returns an error message or null.
 *
 * Common checks: unit exists, is alive, has enough AP, ability is not on
 * cooldown, unit is not disabled (from EMP). Then per-type checks validate
 * the target (range, LOS, enemy, etc.).
 */
export function validateAbility(
	state: GameState,
	unitId: string,
	abilityTarget?: HexCoord | string
): string | null {
	const unit = findUnit(state.units, unitId);
	if (!unit) return 'Unit not found';
	if (unit.hp <= 0) return 'Unit is destroyed';
	if (unit.playerId !== state.turn.currentPlayer) return 'Not your unit';
	if (state.turn.ap < unit.abilityCost) return 'Not enough AP';
	if (unit.currentCooldown > 0) return 'Ability is on cooldown';
	if (unit.isDisabled) return 'Unit ability is disabled (EMP)';

	// Per-type target validation
	switch (unit.type) {
		// --- Self-centered abilities (no target required) ---
		case 'destroyer': // Sonar Sweep
		case 'submarine': // Dive
		case 'hacker_ship': // Intercept Signals
		case 'tank': // Armor Push
		case 'land_hacker': // Radar Breach
		case 'anti_air': // Drone Jam
			break; // no target validation needed

		// --- Carrier: dual ability ---
		case 'carrier': {
			if (isHexCoord(abilityTarget)) {
				// Airstrike mode
				if (hexDistance(unit.hex, abilityTarget) > AIRSTRIKE_RANGE) {
					return 'Airstrike target out of range';
				}
				if (!hasClearLOS(state.map, unit.hex, abilityTarget)) {
					return 'No line of sight to airstrike target';
				}
			}
			// Drone Recon mode (undefined target) needs no extra validation
			break;
		}

		// --- AoE targeted abilities (hex target) ---
		case 'battleship': // Naval Barrage
		case 'dreadnought': // Apocalypse Cannon
		case 'artillery': {
			// Cluster Strike
			if (!isHexCoord(abilityTarget)) return 'Must target a hex';
			if (hexDistance(unit.hex, abilityTarget) > unit.range) {
				return 'Target hex out of range';
			}
			if (!hasClearLOS(state.map, unit.hex, abilityTarget)) {
				return 'No line of sight to target hex';
			}
			break;
		}

		// --- Napalm Burst: adjacent hex target ---
		case 'flame_tank': {
			if (!isHexCoord(abilityTarget)) return 'Must target an adjacent hex';
			if (hexDistance(unit.hex, abilityTarget) > unit.range) {
				return 'Napalm target must be adjacent';
			}
			if (!hasClearLOS(state.map, unit.hex, abilityTarget)) {
				return 'No line of sight to napalm target';
			}
			break;
		}

		// --- Unit-targeted abilities (string target = unit ID) ---
		case 'corvette': {
			// EMP Pulse
			if (!isStringTarget(abilityTarget)) return 'Must target an enemy unit';
			const target = findUnit(state.units, abilityTarget);
			if (!target) return 'Target unit not found';
			if (target.playerId === unit.playerId) return 'Cannot target friendly unit';
			if (target.hp <= 0) return 'Target is already destroyed';
			if (hexDistance(unit.hex, target.hex) > unit.range) return 'Target out of range';
			if (!hasClearLOS(state.map, unit.hex, target.hex)) return 'No line of sight to target';
			break;
		}

		case 'recon': {
			// Mark Target
			if (!isStringTarget(abilityTarget)) return 'Must target an enemy unit';
			const target = findUnit(state.units, abilityTarget);
			if (!target) return 'Target unit not found';
			if (target.playerId === unit.playerId) return 'Cannot mark friendly unit';
			if (target.hp <= 0) return 'Target is already destroyed';
			if (hexDistance(unit.hex, target.hex) > unit.range) return 'Target out of range';
			if (!hasClearLOS(state.map, unit.hex, target.hex)) return 'No line of sight to target';
			break;
		}

		case 'combat_drone': {
			// Quick Strike
			if (!isStringTarget(abilityTarget)) return 'Must target an enemy unit';
			const target = findUnit(state.units, abilityTarget);
			if (!target) return 'Target unit not found';
			if (target.playerId === unit.playerId) return 'Cannot attack friendly unit';
			if (target.hp <= 0) return 'Target is already destroyed';
			if (hexDistance(unit.hex, target.hex) > unit.range) return 'Target out of range';
			if (!hasClearLOS(state.map, unit.hex, target.hex)) return 'No line of sight to target';
			break;
		}

		default:
			return 'Ability not implemented for this unit type';
	}

	return null;
}

// ---------------------------------------------------------------------------
// Internal ability execution helpers
// ---------------------------------------------------------------------------

/** Sonar Sweep (Destroyer): Reveal all units within 3-tile radius. */
function executeSonarSweep(state: GameState, unit: UnitState): AbilityResult {
	const hexes = hexesWithinDistance(unit.hex, SONAR_RADIUS, state.map.cols, state.map.rows);
	const revealedIds: string[] = [];

	for (const u of state.units) {
		if (u.playerId === unit.playerId) continue;
		if (u.hp <= 0) continue;
		const dist = hexDistance(unit.hex, u.hex);
		if (dist <= SONAR_RADIUS && u.isStealthed) {
			revealedIds.push(u.id);
		}
	}

	return {
		success: true,
		affectedUnits: revealedIds,
		affectedHexes: hexes
	};
}

/** Naval Barrage (Battleship): AoE attack at target hex, radius 2. */
function executeNavalBarrage(
	state: GameState,
	unit: UnitState,
	targetHex: HexCoord
): AbilityResult {
	const radius = getAoERadius(state, unit, BARRAGE_RADIUS);
	const aoeHexes = computeAoEHexes(targetHex, radius, state.map);
	const affectedIds: string[] = [];

	for (const hex of aoeHexes) {
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.playerId !== unit.playerId && occupant.hp > 0) {
			affectedIds.push(occupant.id);
		}
	}

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: aoeHexes
	};
}

/** Dive (Submarine): Stealth the submarine for STEALTH_DURATION rounds. */
function executeDive(unit: UnitState): AbilityResult {
	return {
		success: true,
		affectedUnits: [unit.id],
		affectedHexes: [unit.hex]
	};
}

/** Drone Recon (Carrier): Reveal all hexes within 4 tiles. */
function executeDroneRecon(state: GameState, unit: UnitState): AbilityResult {
	const hexes = hexesWithinDistance(unit.hex, DRONE_RECON_RANGE, state.map.cols, state.map.rows);
	const revealedIds: string[] = [];

	for (const u of state.units) {
		if (u.playerId === unit.playerId) continue;
		if (u.hp <= 0) continue;
		const dist = hexDistance(unit.hex, u.hex);
		if (dist <= DRONE_RECON_RANGE && u.isStealthed) {
			revealedIds.push(u.id);
		}
	}

	return {
		success: true,
		affectedUnits: revealedIds,
		affectedHexes: hexes
	};
}

/** Airstrike (Carrier): Deal 30 damage to a hex within 4 tiles. */
function executeAirstrike(state: GameState, unit: UnitState, targetHex: HexCoord): AbilityResult {
	const occupant = getOccupyingUnit(state.units, targetHex);
	const affectedIds: string[] = [];

	if (occupant && occupant.hp > 0) {
		affectedIds.push(occupant.id);
	}

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: [targetHex]
	};
}

/** EMP Pulse (Corvette): Disable a target unit's ability for 1 round. */
function executeEMPulse(state: GameState, unit: UnitState, targetId: string): AbilityResult {
	const target = findUnit(state.units, targetId);
	if (!target)
		return { success: false, reason: 'Target not found', affectedUnits: [], affectedHexes: [] };

	return {
		success: true,
		affectedUnits: [target.id],
		affectedHexes: [target.hex]
	};
}

/** Intercept Signals (Hacker Ship): Reveal all enemy cooldowns and movement status. */
function executeInterceptSignals(state: GameState, unit: UnitState): AbilityResult {
	const enemyIds = state.units
		.filter((u) => u.playerId !== unit.playerId && u.hp > 0)
		.map((u) => u.id);

	return {
		success: true,
		affectedUnits: enemyIds,
		affectedHexes: []
	};
}

/** Apocalypse Cannon (Dreadnought): Massive AoE attack at target hex, radius 3. */
function executeApocalypseCannon(
	state: GameState,
	unit: UnitState,
	targetHex: HexCoord
): AbilityResult {
	const radius = getAoERadius(state, unit, APOCALYPSE_RADIUS);
	const aoeHexes = computeAoEHexes(targetHex, radius, state.map);
	const affectedIds: string[] = [];

	for (const hex of aoeHexes) {
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.hp > 0) {
			affectedIds.push(occupant.id);
		}
	}

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: aoeHexes
	};
}

/** Armor Push (Tank): Grant immunity to reaction attacks for 1 round. */
function executeArmorPush(unit: UnitState): AbilityResult {
	// TODO: UnitState needs an `immuneToReactions` flag or similar to track this.
	// For now, the affected unit is listed and the caller should apply the effect.
	return {
		success: true,
		affectedUnits: [unit.id],
		affectedHexes: [unit.hex]
	};
}

/** Cluster Strike (Artillery): AoE attack at target hex, radius 2. */
function executeClusterStrike(
	state: GameState,
	unit: UnitState,
	targetHex: HexCoord
): AbilityResult {
	const radius = getAoERadius(state, unit, CLUSTER_RADIUS);
	const aoeHexes = computeAoEHexes(targetHex, radius, state.map);
	const affectedIds: string[] = [];

	for (const hex of aoeHexes) {
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.playerId !== unit.playerId && occupant.hp > 0) {
			affectedIds.push(occupant.id);
		}
	}

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: aoeHexes
	};
}

/** Mark Target (Recon): Mark a target unit for +50% damage on next allied attack. */
function executeMarkTarget(state: GameState, unit: UnitState, targetId: string): AbilityResult {
	const target = findUnit(state.units, targetId);
	if (!target)
		return { success: false, reason: 'Target not found', affectedUnits: [], affectedHexes: [] };

	return {
		success: true,
		affectedUnits: [target.id],
		affectedHexes: [target.hex]
	};
}

/** Radar Breach (Land Hacker): Reveal all enemy cooldowns and movement status. */
function executeRadarBreach(state: GameState, unit: UnitState): AbilityResult {
	const enemyIds = state.units
		.filter((u) => u.playerId !== unit.playerId && u.hp > 0)
		.map((u) => u.id);

	return {
		success: true,
		affectedUnits: enemyIds,
		affectedHexes: []
	};
}

/** Drone Jam (Anti-Air): Disable all scan and drone abilities within 2 tiles. */
function executeDroneJam(state: GameState, unit: UnitState): AbilityResult {
	const hexes = hexesWithinDistance(unit.hex, DRONE_JAM_RADIUS, state.map.cols, state.map.rows);
	const affectedIds: string[] = [];

	for (const u of state.units) {
		if (u.playerId === unit.playerId) continue;
		if (u.hp <= 0) continue;
		const dist = hexDistance(unit.hex, u.hex);
		if (dist <= DRONE_JAM_RADIUS && (SCAN_CAPABLE_TYPES as readonly string[]).includes(u.type)) {
			affectedIds.push(u.id);
		}
	}

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: hexes
	};
}

/** Napalm Burst (Flame Tank): AoE attack at adjacent hex, radius 1. Applies burn. */
function executeNapalmBurst(state: GameState, unit: UnitState, targetHex: HexCoord): AbilityResult {
	const radius = getAoERadius(state, unit, NAPALM_RADIUS);
	const aoeHexes = computeAoEHexes(targetHex, radius, state.map);
	const affectedIds: string[] = [];

	for (const hex of aoeHexes) {
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.playerId !== unit.playerId && occupant.hp > 0) {
			affectedIds.push(occupant.id);
		}
	}

	// TODO: UnitState needs a `burnRoundsLeft` field to track napalm burn.
	// Affected units should take NAPALM_BURN_DAMAGE per round for NAPALM_BURN_ROUNDS.

	return {
		success: true,
		affectedUnits: affectedIds,
		affectedHexes: aoeHexes
	};
}

/** Quick Strike (Combat Drone): Attack then move 1 tile. */
function executeQuickStrike(state: GameState, unit: UnitState, targetId: string): AbilityResult {
	const target = findUnit(state.units, targetId);
	if (!target)
		return { success: false, reason: 'Target not found', affectedUnits: [], affectedHexes: [] };

	// The attack targets the enemy; the bonus move is handled by the caller
	// (similar to how executeMove works — the caller updates position).
	return {
		success: true,
		affectedUnits: [target.id, unit.id],
		affectedHexes: [target.hex, unit.hex]
	};
}

// ---------------------------------------------------------------------------
// executeAbility
// ---------------------------------------------------------------------------

/**
 * Execute an ability. Returns the result including affected units and hexes.
 *
 * The calling reducer is responsible for applying the actual state changes:
 * - Set `hasActed = true` on the unit
 * - Decrement AP by `unit.abilityCost`
 * - Set `currentCooldown = unit.abilityCooldown`
 * - Apply damage, reveals, marks, disables, etc. based on `affectedUnits`
 */
export function executeAbility(
	state: GameState,
	unitId: string,
	abilityTarget?: HexCoord | string
): AbilityResult {
	// Validate first
	const error = validateAbility(state, unitId, abilityTarget);
	if (error) {
		return { success: false, reason: error, affectedUnits: [], affectedHexes: [] };
	}

	const unit = findUnit(state.units, unitId)!;

	switch (unit.type) {
		case 'destroyer':
			return executeSonarSweep(state, unit);

		case 'battleship':
			return executeNavalBarrage(state, unit, abilityTarget as HexCoord);

		case 'submarine':
			return executeDive(unit);

		case 'carrier':
			if (isHexCoord(abilityTarget)) {
				return executeAirstrike(state, unit, abilityTarget);
			}
			return executeDroneRecon(state, unit);

		case 'corvette':
			return executeEMPulse(state, unit, abilityTarget as string);

		case 'hacker_ship':
			return executeInterceptSignals(state, unit);

		case 'dreadnought':
			return executeApocalypseCannon(state, unit, abilityTarget as HexCoord);

		case 'tank':
			return executeArmorPush(unit);

		case 'artillery':
			return executeClusterStrike(state, unit, abilityTarget as HexCoord);

		case 'recon':
			return executeMarkTarget(state, unit, abilityTarget as string);

		case 'land_hacker':
			return executeRadarBreach(state, unit);

		case 'anti_air':
			return executeDroneJam(state, unit);

		case 'flame_tank':
			return executeNapalmBurst(state, unit, abilityTarget as HexCoord);

		case 'combat_drone':
			return executeQuickStrike(state, unit, abilityTarget as string);

		default:
			return {
				success: false,
				reason: `Ability not implemented for unit type: ${unit.type}`,
				affectedUnits: [],
				affectedHexes: []
			};
	}
}

// ---------------------------------------------------------------------------
// getAbilityTargets
// ---------------------------------------------------------------------------

/**
 * Get the hexes or units affected by an ability.
 *
 * For self-centered abilities, returns the area of effect around the unit.
 * For targeted abilities, returns the valid target hexes / unit IDs within
 * range and line of sight.
 */
export function getAbilityTargets(
	state: GameState,
	unitId: string
): { hexes: HexCoord[]; unitIds: string[] } {
	const unit = findUnit(state.units, unitId);
	if (!unit || unit.hp <= 0) return { hexes: [], unitIds: [] };

	const enemyPlayerId = unit.playerId === 0 ? 1 : 0;

	switch (unit.type) {
		// --- Self-centered reveal / buff abilities ---
		case 'destroyer': {
			const hexes = hexesWithinDistance(unit.hex, SONAR_RADIUS, state.map.cols, state.map.rows);
			return { hexes, unitIds: enemyUnitIdsInHexes(state.units, hexes, enemyPlayerId) };
		}

		case 'submarine':
			return { hexes: [unit.hex], unitIds: [unit.id] };

		case 'hacker_ship':
		case 'land_hacker': {
			const enemyIds = state.units
				.filter((u) => u.playerId !== unit.playerId && u.hp > 0)
				.map((u) => u.id);
			return { hexes: [], unitIds: enemyIds };
		}

		case 'tank':
			return { hexes: [unit.hex], unitIds: [unit.id] };

		case 'anti_air': {
			const hexes = hexesWithinDistance(unit.hex, DRONE_JAM_RADIUS, state.map.cols, state.map.rows);
			const jammableIds = state.units
				.filter(
					(u) =>
						u.playerId !== unit.playerId &&
						u.hp > 0 &&
						hexDistance(unit.hex, u.hex) <= DRONE_JAM_RADIUS &&
						(SCAN_CAPABLE_TYPES as readonly string[]).includes(u.type)
				)
				.map((u) => u.id);
			return { hexes, unitIds: jammableIds };
		}

		// --- Carrier: return both recon range and airstrike range ---
		case 'carrier': {
			const reconHexes = hexesWithinDistance(
				unit.hex,
				DRONE_RECON_RANGE,
				state.map.cols,
				state.map.rows
			);
			const strikeHexes = hexesWithinDistance(
				unit.hex,
				AIRSTRIKE_RANGE,
				state.map.cols,
				state.map.rows
			).filter((h) => !hexEquals(h, unit.hex) && hasClearLOS(state.map, unit.hex, h));
			const combined = [...reconHexes, ...strikeHexes];
			// Deduplicate
			const seen = new Set<string>();
			const uniqueHexes: HexCoord[] = [];
			for (const h of combined) {
				const k = hexKey(h);
				if (!seen.has(k)) {
					seen.add(k);
					uniqueHexes.push(h);
				}
			}
			return {
				hexes: uniqueHexes,
				unitIds: enemyUnitIdsInHexes(state.units, reconHexes, enemyPlayerId)
			};
		}

		// --- AoE targeted abilities (hex target within range) ---
		case 'battleship': {
			const hexes = hexesWithinDistance(
				unit.hex,
				unit.range,
				state.map.cols,
				state.map.rows
			).filter((h) => !hexEquals(h, unit.hex) && hasClearLOS(state.map, unit.hex, h));
			return { hexes, unitIds: enemyUnitIdsInHexes(state.units, hexes, enemyPlayerId) };
		}

		case 'dreadnought': {
			const hexes = hexesWithinDistance(
				unit.hex,
				unit.range,
				state.map.cols,
				state.map.rows
			).filter((h) => !hexEquals(h, unit.hex) && hasClearLOS(state.map, unit.hex, h));
			return { hexes, unitIds: enemyUnitIdsInHexes(state.units, hexes, enemyPlayerId) };
		}

		case 'artillery': {
			const hexes = hexesWithinDistance(
				unit.hex,
				unit.range,
				state.map.cols,
				state.map.rows
			).filter((h) => !hexEquals(h, unit.hex) && hasClearLOS(state.map, unit.hex, h));
			return { hexes, unitIds: enemyUnitIdsInHexes(state.units, hexes, enemyPlayerId) };
		}

		case 'flame_tank': {
			// Napalm targets adjacent hexes
			const hexes = hexesWithinDistance(
				unit.hex,
				unit.range,
				state.map.cols,
				state.map.rows
			).filter((h) => !hexEquals(h, unit.hex) && hasClearLOS(state.map, unit.hex, h));
			return { hexes, unitIds: enemyUnitIdsInHexes(state.units, hexes, enemyPlayerId) };
		}

		// --- Unit-targeted abilities ---
		case 'corvette': {
			// EMP: target enemy units within range + LOS
			const targetIds = state.units
				.filter(
					(u) =>
						u.playerId !== unit.playerId &&
						u.hp > 0 &&
						hexDistance(unit.hex, u.hex) <= unit.range &&
						hasClearLOS(state.map, unit.hex, u.hex)
				)
				.map((u) => u.id);
			return { hexes: [], unitIds: targetIds };
		}

		case 'recon': {
			const targetIds = state.units
				.filter(
					(u) =>
						u.playerId !== unit.playerId &&
						u.hp > 0 &&
						hexDistance(unit.hex, u.hex) <= unit.range &&
						hasClearLOS(state.map, unit.hex, u.hex)
				)
				.map((u) => u.id);
			return { hexes: [], unitIds: targetIds };
		}

		case 'combat_drone': {
			const targetIds = state.units
				.filter(
					(u) =>
						u.playerId !== unit.playerId &&
						u.hp > 0 &&
						hexDistance(unit.hex, u.hex) <= unit.range &&
						hasClearLOS(state.map, unit.hex, u.hex)
				)
				.map((u) => u.id);
			return { hexes: [], unitIds: targetIds };
		}

		default:
			return { hexes: [], unitIds: [] };
	}
}

// ---------------------------------------------------------------------------
// getAbilityCost
// ---------------------------------------------------------------------------

/** Get the AP cost for a unit's ability. */
export function getAbilityCost(unit: UnitState): number {
	return unit.abilityCost;
}

// ---------------------------------------------------------------------------
// canUseAbility
// ---------------------------------------------------------------------------

/**
 * Check if a unit can use its ability this turn.
 *
 * Requirements: unit is alive, belongs to current player, has enough AP,
 * ability is not on cooldown, unit is not disabled, and unit has not
 * already acted this turn.
 */
export function canUseAbility(state: GameState, unitId: string): boolean {
	const unit = findUnit(state.units, unitId);
	if (!unit) return false;
	if (unit.hp <= 0) return false;
	if (unit.playerId !== state.turn.currentPlayer) return false;
	if (state.turn.ap < unit.abilityCost) return false;
	if (unit.currentCooldown > 0) return false;
	if (unit.isDisabled) return false;
	if (unit.hasActed) return false;
	return true;
}
