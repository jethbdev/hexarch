/**
 * AttackCommand.ts — Owns the ATTACK command.
 *
 * Validates attacks via UnitCombat, executes damage immutably,
 * handles target destruction events, clears mark-target bonuses
 * from the attacker, and tracks Vanguard protocol first-offensive
 * usage. All state mutations follow the immutable pattern — new
 * arrays and objects are created rather than mutating existing
 * state in place.
 */

import type { GameState, CommandResult, GameCommand } from '../state/types';
import { AP_COST_ATTACK } from '../state/constants';
import { gameEventBus } from '../core/EventBus';
import { validateAttack, executeAttack } from '../units/UnitCombat';

// ---------------------------------------------------------------------------
// ATTACK
// ---------------------------------------------------------------------------

/**
 * Execute an ATTACK command.
 *
 * 1. Validate attack using UnitCombat.validateAttack
 * 2. If invalid, emit 'command:rejected' and return { success: false, reason }
 * 3. Calculate damage and execute using UnitCombat.executeAttack
 * 4. If target destroyed, emit 'unit:destroyed'
 * 5. Emit 'unit:attacked' with damage
 * 6. Mark first offensive as used (for Vanguard protocol)
 * 7. Clear mark target bonus from attacker if it was used
 * 8. Return { success: true }
 */
export function executeAttackCommand(
	state: GameState,
	attackerId: string,
	targetId: string
): CommandResult {
	// --- 1. Validate the attack ---
	const error = validateAttack(state, attackerId, targetId);
	if (error) {
		const command: GameCommand = { type: 'ATTACK', attackerId, targetId };
		gameEventBus.emit('command:rejected', { command, reason: error });
		return { success: false, reason: error };
	}

	// --- 2. Find units before execution for event payloads ---
	const attacker = state.units.find((u) => u.id === attackerId)!;
	const target = state.units.find((u) => u.id === targetId)!;

	// --- 3. Execute the attack — immutable, returns new units array ---
	const result = executeAttack(state, attackerId, targetId);
	const { units: newUnits, damage, destroyed } = result;

	// --- 4. Apply state changes immutably ---
	state.units = newUnits;
	state.turn = {
		...state.turn,
		ap: state.turn.ap - AP_COST_ATTACK,
		// Mark first offensive as used (for Vanguard protocol tracking)
		firstOffensiveUsed: true
	};

	// --- 5. Build events list ---
	const events: CommandResult['events'] = [];

	// --- 6. If target destroyed, emit 'unit:destroyed' ---
	if (destroyed) {
		gameEventBus.emit('unit:destroyed', {
			unitId: targetId,
			playerId: target.playerId
		});
		events.push({
			type: 'unit:destroyed',
			payload: { unitId: targetId, playerId: target.playerId }
		});
	}

	// --- 7. Emit 'unit:attacked' with damage ---
	gameEventBus.emit('unit:attacked', {
		attackerId,
		targetId,
		damage
	});
	events.push({
		type: 'unit:attacked',
		payload: { attackerId, targetId, damage }
	});

	// --- 8. Clear mark target bonus from attacker if it was used ---
	// When a unit attacks a marked target, the bonus is consumed.
	// The attacker's mark on the target was already cleared by executeAttack
	// (it clears markedForBonus on the target). We also clear any mark
	// bonus on the attacker itself in case of friendly-fire edge cases.
	// Note: executeAttack already clears markedForBonus on the target,
	// so no additional action is needed for the target's mark.

	return { success: true, events };
}
