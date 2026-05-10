/**
 * EndTurnCommand.ts — Owns the END_TURN command.
 *
 * Handles ending the current player's turn, switching to the other player,
 * and triggering end-of-round processing when both players have completed
 * their turns. End-of-round processing includes ticking cooldowns, resetting
 * per-round flags, ticking stealth timers, advancing capture progress,
 * resetting protocol usage flags, checking for victory conditions, and
 * updating fog of war for the new current player.
 */

import type { GameState, CommandResult, EventMap } from '../state/types';
import { AP_PER_TURN } from '../state/constants';
import { gameEventBus } from '../core/EventBus';
import { tickCooldowns, resetPerRoundFlags } from '../systems/CooldownSystem';
import { tickStealthTimers } from '../units/StealthSystem';
import { advanceCapture, checkCaptureVictory } from '../map/ControlPoint';
import { resetProtocolUsage } from '../systems/ProtocolSystem';
import { updateFogOfWar } from '../map/FogOfWar';

// ---------------------------------------------------------------------------
// END_TURN Command
// ---------------------------------------------------------------------------

/**
 * Execute the END_TURN command.
 *
 * 1. Emit 'turn:ended' for the current player.
 * 2. If both players have acted this round (current player was player 1),
 *    trigger end-of-round: tick cooldowns, reset per-round flags, tick
 *    stealth timers, advance capture progress, reset protocol usage,
 *    and emit 'round:ended'.
 * 3. Switch to the other player and reset AP.
 * 4. Check for victory (elimination and capture).
 * 5. Update fog of war for the new current player.
 * 6. Return CommandResult.
 */
export function executeEndTurnCommand(state: GameState): CommandResult {
	const events: Array<{ type: keyof EventMap; payload: EventMap[keyof EventMap] }> = [];
	const currentPlayer = state.turn.currentPlayer;

	// Validate: game must still be in progress
	if (state.matchResult !== null) {
		const command = { type: 'END_TURN' as const };
		gameEventBus.emit('command:rejected', { command, reason: 'Game is already over' });
		return { success: false, reason: 'Game is already over' };
	}

	// 1. Emit 'turn:ended' for current player
	gameEventBus.emit('turn:ended', { playerId: currentPlayer });
	events.push({ type: 'turn:ended', payload: { playerId: currentPlayer } });

	// 2. End-of-round processing when both players have acted
	//    Player 0 acts first, then player 1. When player 1 ends their turn,
	//    both players have completed their turns for the round.
	const isEndOfRound = currentPlayer === 1;

	if (isEndOfRound) {
		// a. Tick cooldowns (with Electronic Warfare protocol bonus)
		state.units = tickCooldowns(state.units, state);

		// b. Reset per-round flags (hasMoved, hasActed, hasReacted, isDefending)
		state.units = resetPerRoundFlags(state.units);

		// c. Tick stealth timers (submarines surface when duration expires)
		state.units = tickStealthTimers(state.units);

		// d. Advance capture progress for units standing on control points
		const stateAfterCapture = advanceCapture(state);
		state.map = stateAfterCapture.map;

		// e. Reset protocol usage flags (once-per-round bonuses are available again)
		const stateAfterProtocolReset = resetProtocolUsage(state);
		state.players = stateAfterProtocolReset.players;

		// f. Emit 'round:ended' event with the round that just finished
		gameEventBus.emit('round:ended', { round: state.turn.round });
		events.push({ type: 'round:ended', payload: { round: state.turn.round } });
	}

	// 3. Switch to the other player
	const nextPlayer = currentPlayer === 0 ? 1 : 0;

	// 4. Reset AP to AP_PER_TURN and update turn state
	state.turn = {
		...state.turn,
		currentPlayer: nextPlayer,
		ap: AP_PER_TURN,
		// firstMoveUsed resets every turn (each player gets a first move)
		firstMoveUsed: false,
		// Per-round protocol flags reset only at end-of-round
		firstOffensiveUsed: isEndOfRound ? false : state.turn.firstOffensiveUsed,
		firstReactionUsed: isEndOfRound ? false : state.turn.firstReactionUsed,
		// Increment round counter at end-of-round
		round: isEndOfRound ? state.turn.round + 1 : state.turn.round,
	};

	// 5. Check for victory conditions
	// 5a. Elimination: all units of one player are destroyed
	const player0Alive = state.units.filter((u) => u.playerId === 0 && u.hp > 0).length;
	const player1Alive = state.units.filter((u) => u.playerId === 1 && u.hp > 0).length;

	if (player0Alive === 0) {
		gameEventBus.emit('game:victory', { winnerId: 1, condition: 'elimination' });
		events.push({ type: 'game:victory', payload: { winnerId: 1, condition: 'elimination' } });
		state.matchResult = { winnerId: 1, condition: 'elimination' };
		return { success: true, events };
	}
	if (player1Alive === 0) {
		gameEventBus.emit('game:victory', { winnerId: 0, condition: 'elimination' });
		events.push({ type: 'game:victory', payload: { winnerId: 0, condition: 'elimination' } });
		state.matchResult = { winnerId: 0, condition: 'elimination' };
		return { success: true, events };
	}

	// 5b. Capture: an enemy control point has been fully captured
	const captureResult = checkCaptureVictory(state);
	if (captureResult) {
		gameEventBus.emit('game:victory', { winnerId: captureResult.winnerId, condition: 'capture' });
		events.push({ type: 'game:victory', payload: { winnerId: captureResult.winnerId, condition: 'capture' } });
		state.matchResult = { winnerId: captureResult.winnerId, condition: 'capture' };
		return { success: true, events };
	}

	// 7. Update fog of war for the new current player
	state.fog = updateFogOfWar(state);

	return { success: true, events };
}
