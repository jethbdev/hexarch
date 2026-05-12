/**
 * MoveCommand.ts — Owns the MOVE_UNIT command.
 *
 * Validates movement via UnitMovement, executes the move immutably,
 * checks for and resolves reaction attacks, applies current-tile drift,
 * tracks Blitz protocol first-move bonus, and emits game events.
 *
 * All state mutations follow the immutable pattern — new arrays and
 * objects are created rather than mutating existing state in place.
 */

import type { GameState, HexCoord, CommandResult, GameCommand } from '../state/types';
import { AP_COST_MOVE } from '../state/constants';
import { gameEventBus } from '../core/EventBus';
import { validateMove, executeMove, applyCurrentDrift, computeMovePathHexes } from '../units/UnitMovement';
import { checkReactionTrigger, executeReaction } from '../systems/ReactionSystem';
import { hexEquals } from '../map/HexMath';

// ---------------------------------------------------------------------------
// MOVE_UNIT
// ---------------------------------------------------------------------------

/**
 * Execute a MOVE_UNIT command.
 *
 * 1. Find the unit by ID
 * 2. Validate the move using UnitMovement.validateMove
 * 3. If invalid, emit 'command:rejected' and return { success: false, reason }
 * 4. Execute the move using UnitMovement.executeMove — get new units array
 * 5. Check for reaction triggers (from ReactionSystem)
 * 6. If reactions triggered, execute them
 * 7. Apply current drift if unit is on a current tile
 * 8. Mark first move as used (for Blitz protocol tracking)
 * 9. Emit 'unit:moved' event
 * 10. Return { success: true }
 */
export function executeMoveCommand(
	state: GameState,
	unitId: string,
	targetHex: HexCoord
): CommandResult {
	// 1. Validate the move
	const error = validateMove(state, unitId, targetHex);
	if (error) {
		const command: GameCommand = { type: 'MOVE_UNIT', unitId, targetHex };
		gameEventBus.emit('command:rejected', { command, reason: error });
		return { success: false, reason: error };
	}

	// 2. Find the unit and record original position
	const unit = state.units.find((u) => u.id === unitId)!;
	const fromHex: HexCoord = { q: unit.hex.q, r: unit.hex.r };

	// Shortest-cost hex path (for UI: traverse tile-by-tile, not a straight line).
	let pathHexes = computeMovePathHexes(state, unitId, fromHex, targetHex);

	// 3. Execute the move — immutable, returns new units array
	let newUnits = executeMove(state, unitId, targetHex);

	// 4. Check for reaction triggers (from ReactionSystem)
	const movedUnit = newUnits.find((u) => u.id === unitId)!;
	const reactors = checkReactionTrigger(unit, fromHex, targetHex, newUnits);

	// 5. If reactions triggered, execute them sequentially
	const events: CommandResult['events'] = [];
	let unitDestroyed = false;

	for (const reactor of reactors) {
		// Build a temporary state snapshot with latest units for each reaction
		const tempState: GameState = { ...state, units: newUnits };
		const reactionResult = executeReaction(tempState, reactor.id, unitId);
		newUnits = reactionResult.units;

		events.push({
			type: 'reaction:triggered',
			payload: { reactorId: reactor.id, targetId: unitId }
		});

		if (reactionResult.destroyed) {
			unitDestroyed = true;
			events.push({
				type: 'unit:destroyed',
				payload: { unitId, playerId: unit.playerId }
			});
			break; // Unit destroyed — no further reactions
		}
	}

	// 6. Apply current drift if unit is alive and on a current tile
	if (!unitDestroyed) {
		const currentUnit = newUnits.find((u) => u.id === unitId)!;
		const driftedUnit = applyCurrentDrift(currentUnit, state.map);
		if (!hexEquals(driftedUnit.hex, currentUnit.hex)) {
			newUnits = newUnits.map((u) => (u.id === unitId ? driftedUnit : u));
		}
	}

	// 7. Mark first move as used (for Blitz protocol tracking)
	// 8. Apply all state changes immutably
	state.units = newUnits;
	state.turn = {
		...state.turn,
		ap: state.turn.ap - AP_COST_MOVE,
		firstMoveUsed: true
	};

	// 9. Emit 'unit:moved' event
	const finalHex: HexCoord = unitDestroyed
		? targetHex
		: (newUnits.find((u) => u.id === unitId)?.hex ?? targetHex);

	if (!unitDestroyed && !hexEquals(finalHex, targetHex)) {
		pathHexes = [...pathHexes, finalHex];
	}

	gameEventBus.emit('unit:moved', {
		unitId,
		from: fromHex,
		to: finalHex,
		path: pathHexes
	});

	// 10. Return result
	return { success: true, events };
}
