/**
 * AbilityCommand.ts — Owns the USE_ABILITY command.
 *
 * Validates ability usage via UnitAbilities, executes the ability
 * immutably, sets the cooldown on the unit, marks hasActed, decrements
 * AP by the ability cost, tracks Vanguard protocol first-offensive usage
 * for offensive abilities, and emits the appropriate ability event.
 *
 * All state mutations follow the immutable pattern — new arrays and
 * objects are created rather than mutating existing state in place.
 */

import type { GameState, HexCoord, CommandResult, GameCommand, EventMap } from '../state/types';
import { gameEventBus } from '../core/EventBus';
import { validateAbility, executeAbility } from '../units/UnitAbilities';
import { getEffectiveCooldown } from '../systems/CooldownSystem';

// ---------------------------------------------------------------------------
// Offensive ability types (trigger Vanguard protocol first-offensive flag)
// ---------------------------------------------------------------------------

const OFFENSIVE_ABILITY_TYPES: readonly string[] = [
	'battleship', // Naval Barrage
	'corvette', // EMP Pulse
	'dreadnought', // Apocalypse Cannon
	'combat_drone', // Quick Strike
	'flame_tank', // Napalm Burst
	'artillery', // Cluster Strike
	'carrier', // Airstrike (offensive mode)
	'recon' // Mark Target (targets enemy)
];

// ---------------------------------------------------------------------------
// USE_ABILITY
// ---------------------------------------------------------------------------

/**
 * Execute a USE_ABILITY command.
 *
 * 1. Validate ability using UnitAbilities.validateAbility
 * 2. If invalid, emit 'command:rejected' and return { success: false, reason }
 * 3. Execute ability using UnitAbilities.executeAbility
 * 4. Emit appropriate ability event based on unit type
 * 5. Set cooldown on the unit
 * 6. Mark hasActed=true
 * 7. Decrement AP by ability cost
 * 8. Mark first offensive as used if ability is offensive (for Vanguard protocol)
 * 9. Return { success: true, events: [...] }
 */
export function executeAbilityCommand(
	state: GameState,
	unitId: string,
	abilityTarget?: HexCoord | string
): CommandResult {
	// --- 1. Validate the ability ---
	const error = validateAbility(state, unitId, abilityTarget);
	if (error) {
		const command: GameCommand = { type: 'USE_ABILITY', unitId, abilityTarget };
		gameEventBus.emit('command:rejected', { command, reason: error });
		return { success: false, reason: error };
	}

	// --- 2. Find the unit (guaranteed to exist after validation) ---
	const unit = state.units.find((u) => u.id === unitId)!;

	// --- 3. Execute the ability ---
	const abilityResult = executeAbility(state, unitId, abilityTarget);

	if (!abilityResult.success) {
		const command: GameCommand = { type: 'USE_ABILITY', unitId, abilityTarget };
		gameEventBus.emit('command:rejected', {
			command,
			reason: abilityResult.reason ?? 'Ability failed'
		});
		return { success: false, reason: abilityResult.reason };
	}

	// --- 4. Determine the ability event type based on unit type ---
	const events: Array<{ type: keyof EventMap; payload: EventMap[keyof EventMap] }> = [];
	const abilityEventType = getAbilityEventType(unit.type);

	if (abilityEventType) {
		const payload = buildAbilityPayload(
			unit.type,
			unitId,
			abilityResult.affectedUnits,
			abilityResult.affectedHexes,
			abilityTarget
		);
		gameEventBus.emit(abilityEventType, payload);
		events.push({ type: abilityEventType, payload });
	}

	// Also emit the generic 'unit:ability' event
	gameEventBus.emit('unit:ability', { unitId, ability: unit.abilityName });
	events.push({ type: 'unit:ability', payload: { unitId, ability: unit.abilityName } });

	// --- 5. Set cooldown on the unit ---
	const effectiveCooldown = getEffectiveCooldown(
		{ ...unit, currentCooldown: unit.abilityCooldown },
		state
	);

	// --- 6 & 7. Mark hasActed, set cooldown, decrement AP ---
	const isOffensive = OFFENSIVE_ABILITY_TYPES.includes(unit.type);
	const apCost = unit.abilityCost;

	state.units = state.units.map((u) => {
		if (u.id !== unitId) return u;
		return {
			...u,
			hasActed: true,
			currentCooldown: effectiveCooldown
			// Apply ability-specific state changes based on affected units/hexes
			// The ability result already contains the affected units/hexes info
		};
	});

	// --- 8. Mark first offensive as used if ability is offensive (for Vanguard protocol) ---
	state.turn = {
		...state.turn,
		ap: state.turn.ap - apCost,
		firstOffensiveUsed: isOffensive ? true : state.turn.firstOffensiveUsed
	};

	// --- 9. Return result ---
	return { success: true, events };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Map unit type to the specific ability event type.
 * Returns null for unit types that don't have a dedicated ability event.
 */
function getAbilityEventType(unitType: string): keyof EventMap | null {
	switch (unitType) {
		case 'destroyer':
			return 'ability:sonar';
		case 'battleship':
			return 'ability:barrage';
		case 'submarine':
			return 'ability:dive';
		case 'carrier':
			return 'ability:drone_recon';
		case 'corvette':
			return 'ability:emp';
		case 'hacker_ship':
			return 'ability:intercept';
		case 'dreadnought':
			return 'ability:apocalypse';
		case 'tank':
			return 'ability:armor_push';
		case 'artillery':
			return 'ability:cluster';
		case 'recon':
			return 'ability:mark_target';
		case 'land_hacker':
			return 'ability:radar_breach';
		case 'anti_air':
			return 'ability:drone_jam';
		case 'flame_tank':
			return 'ability:napalm';
		case 'combat_drone':
			return 'ability:quick_strike';
		default:
			return null;
	}
}

/**
 * Build the appropriate event payload for an ability based on unit type.
 */
function buildAbilityPayload(
	unitType: string,
	unitId: string,
	affectedUnits: string[],
	affectedHexes: HexCoord[],
	abilityTarget?: HexCoord | string
): EventMap[keyof EventMap] {
	switch (unitType) {
		case 'destroyer':
			return { unitId, revealedUnits: affectedUnits };
		case 'battleship':
		case 'dreadnought':
		case 'artillery':
		case 'flame_tank':
			return { unitId, affectedHexes };
		case 'submarine':
			return { unitId };
		case 'carrier':
			if (typeof abilityTarget === 'object' && abilityTarget !== null) {
				return { unitId, targetHex: abilityTarget as HexCoord };
			}
			return { unitId };
		case 'corvette':
		case 'recon':
		case 'combat_drone':
			return { unitId, targetId: (abilityTarget as string) ?? '' };
		case 'hacker_ship':
		case 'land_hacker':
			return { unitId };
		case 'tank':
			return { unitId };
		case 'anti_air':
			return { unitId, affectedHexes };
		default:
			return { unitId, ability: '' };
	}
}
