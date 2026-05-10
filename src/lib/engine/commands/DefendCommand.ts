/**
 * DefendCommand.ts — Owns the DEFEND command.
 *
 * Handles units entering a defensive stance. A defending unit reduces
 * incoming damage by 50% (75% with Overwatch Protocol). Defending
 * counts as a major action: it sets hasActed, decrements AP by 1,
 * and the unit remains defending until the next round reset.
 *
 * Validation rules:
 * - Unit must exist and be alive
 * - Unit must belong to the current player
 * - Unit must have at least 1 AP remaining
 *
 * All state mutations are performed immutably — new objects are
 * returned rather than mutating existing state.
 */

import type { GameState, CommandResult, GameCommand } from '../state/types';
import { AP_COST_DEFEND } from '../state/constants';
import { gameEventBus } from '../core/EventBus';

/**
 * Execute the DEFEND command.
 *
 * Validates the unit can defend, then sets `isDefending = true`,
 * marks `hasActed = true`, and decrements AP. Emits events for
 * both success and rejection cases.
 *
 * @param state - Current game state (not mutated)
 * @param unitId - ID of the unit entering defensive stance
 * @returns CommandResult with success status, optional reason, and events
 */
export function executeDefendCommand(state: GameState, unitId: string): CommandResult {
	const unit = state.units.find((u) => u.id === unitId);

	// --- Validation ---
	if (!unit) {
		const reason = 'Unit not found';
		gameEventBus.emit('command:rejected', {
			command: { type: 'DEFEND', unitId },
			reason,
		});
		return { success: false, reason };
	}

	if (unit.hp <= 0) {
		const reason = 'Unit is destroyed';
		gameEventBus.emit('command:rejected', {
			command: { type: 'DEFEND', unitId },
			reason,
		});
		return { success: false, reason };
	}

	if (unit.playerId !== state.turn.currentPlayer) {
		const reason = 'Unit does not belong to current player';
		gameEventBus.emit('command:rejected', {
			command: { type: 'DEFEND', unitId },
			reason,
		});
		return { success: false, reason };
	}

	if (state.turn.ap < AP_COST_DEFEND) {
		const reason = 'Not enough AP to defend';
		gameEventBus.emit('command:rejected', {
			command: { type: 'DEFEND', unitId },
			reason,
		});
		return { success: false, reason };
	}

	// --- Execution — immutable state updates ---
	const updatedUnits = state.units.map((u) => {
		if (u.id !== unitId) return u;
		return {
			...u,
			isDefending: true,
			hasActed: true,
		};
	});

	const updatedState: GameState = {
		...state,
		units: updatedUnits,
		turn: {
			...state.turn,
			ap: state.turn.ap - AP_COST_DEFEND,
		},
	};

	// --- Event emission ---
	gameEventBus.emit('unit:defending', { unitId });

	return {
		success: true,
		events: [
			{ type: 'unit:defending', payload: { unitId } },
		],
	};
}
