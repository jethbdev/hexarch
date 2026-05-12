/**
 * UnitFactory.ts — Unit instance creation and reset utilities.
 *
 * Owns the logic for constructing fresh UnitState objects from the
 * roster definitions in UnitDefinitions, generating unique unit IDs,
 * and resetting per-turn/per-round state between cycles.
 */

import { UNIT_DEFINITIONS } from './UnitDefinitions';
import type { UnitState, UnitType, Faction, HexCoord } from '../state/types';
import { normalizeSkinPack } from '$lib/skins/registry/SkinRegistry';

// ---------------------------------------------------------------------------
// ID Generation
// ---------------------------------------------------------------------------

/** Monotonic counter used to produce unique unit IDs. */
let _unitIdCounter = 0;

/** Generates a unique unit ID in the format `unit_<counter>`. */
export function generateUnitId(): string {
	const id = `unit_${_unitIdCounter}`;
	_unitIdCounter += 1;
	return id;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------

/**
 * Creates a fully initialised UnitState from the given definition key.
 *
 * All boolean flags start false, cooldowns start at 0, maxHp mirrors hp,
 * and `skin` is normalized so only packs that define this unit+faction are stored
 * (otherwise `default`). The caller must supply the owning player, faction, and hex.
 */
export function createUnit(
	type: UnitType,
	playerId: number,
	faction: Faction,
	hex: HexCoord,
	skin: string = 'default'
): UnitState {
	const def = UNIT_DEFINITIONS[type];
	const skinPack = normalizeSkinPack(type, faction, skin);

	return {
		// Identity
		id: generateUnitId(),
		playerId,
		faction,
		hex,
		skin: skinPack,

		// Base stats (copied from definition)
		type: def.type,
		hp: def.hp,
		maxHp: def.hp,
		move: def.move,
		range: def.range,
		damage: def.damage,
		vision: def.vision,
		abilityName: def.abilityName,
		abilityCooldown: def.abilityCooldown,
		abilityCost: def.abilityCost,
		category: def.category,

		// Dynamic state — fresh defaults
		currentCooldown: 0,
		hasMoved: false,
		hasActed: false,
		hasReacted: false,
		isStealthed: false,
		stealthRoundsLeft: 0,
		isDefending: false,
		markedForBonus: false,
		isDisabled: false
	};
}

// ---------------------------------------------------------------------------
// Reset Helpers
// ---------------------------------------------------------------------------

/**
 * Resets per-turn and per-round state on a unit.
 *
 * Called between turns/rounds so the unit can move, act, and react again.
 * Does **not** reset cooldowns, stealth counters, or debuffs — those are
 * handled by their own systems.
 */
export function resetUnitState(unit: UnitState): void {
	unit.hasMoved = false;
	unit.hasActed = false;
	unit.hasReacted = false;
	unit.isDefending = false;
}
