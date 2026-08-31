/**
 * GameLoop.ts — Owns the turn/round cycle logic.
 *
 * Manages the high-level flow of the game: starting a new game,
 * transitioning between phases, ending turns, ending rounds, and
 * checking for victory conditions. Delegates subsystem work (cooldowns,
 * stealth, capture, fog) to their respective modules.
 *
 * All state mutations go through `setState()` from the reactive state
 * store — this file never imports Svelte directly.
 */

import type { GameState, GamePhase, MatchType, ProtocolId } from '../state/types';
import { AP_PER_TURN } from '../state/constants';
import { getState, setState, resetState } from '../state/gameState.svelte';
import { tickCooldowns, resetPerRoundFlags } from '../systems/CooldownSystem';
import { tickStealthTimers } from '../units/StealthSystem';
import { advanceCapture, checkCaptureVictory } from '../map/ControlPoint';
import { resetProtocolUsage } from '../systems/ProtocolSystem';
import { updateFogOfWar } from '../map/FogOfWar';
import { gameEventBus } from './EventBus';

// ---------------------------------------------------------------------------
// Game Lifecycle
// ---------------------------------------------------------------------------

/** Start a new game with the given match type and chosen commanders. Resets all state. */
export function startGame(
	matchType: MatchType,
	p1Protocol: ProtocolId = 'blitz',
	p2Protocol: ProtocolId = 'rapid_response'
): void {
	resetState(matchType);

	setState((s) => {
		s.players[0].protocol = p1Protocol;
		s.players[1].protocol = p2Protocol;
		s.turn.phase = 'battle';
		s.matchResult = null;
		s.fog = updateFogOfWar(s);
	});

	gameEventBus.emit('game:phase', { phase: 'battle' });
}

/** Transition from protocol phase to setup phase.
 *
 * Validates that both players have selected a protocol before
 * allowing the transition. Returns true if the transition succeeds,
 * false if not all players have a protocol selected.
 */
export function startSetup(): boolean {
	const state = getState();

	// Both players must have selected a protocol
	const allHaveProtocol = state.players.every((p) => p.protocol !== null);
	if (!allHaveProtocol) {
		return false;
	}

	setState((s) => {
		s.turn.phase = 'setup';
	});

	gameEventBus.emit('game:phase', { phase: 'setup' });
	return true;
}

/** Start the battle phase (after setup/deployment). Initializes visibility. */
export function startBattle(): void {
	setState((s) => {
		s.turn.phase = 'battle';
		s.fog = updateFogOfWar(s);
	});

	gameEventBus.emit('game:phase', { phase: 'battle' });
}

// ---------------------------------------------------------------------------
// Turn & Round
// ---------------------------------------------------------------------------

/**
 * End the current player's turn.
 *
 * If player 0 ends their turn, switch to player 1 with fresh AP.
 * If player 1 ends their turn, end the round (which switches back to
 * player 0 after processing all end-of-round logic).
 */
export function endTurn(): void {
	const state = getState();
	const currentPlayer = state.turn.currentPlayer;

	// Emit turn:ended for the player who just finished
	gameEventBus.emit('turn:ended', { playerId: currentPlayer });

	if (currentPlayer === 0) {
		// Switch to player 1 with fresh AP
		setState((s) => {
			s.turn = {
				...s.turn,
				currentPlayer: 1,
				ap: AP_PER_TURN,
				firstMoveUsed: false
				// firstOffensiveUsed and firstReactionUsed persist within the round
			};
		});
	} else {
		// Player 1 finished — end the round
		endRound();
	}

	// Update fog of war for the new current player
	setState((s) => {
		s.fog = updateFogOfWar(s);
	});
}

/**
 * End the current round (called after both players have taken their turns).
 *
 * Ticks cooldowns, resets per-round flags, ticks stealth timers,
 * advances capture progress, resets protocol usage, increments the
 * round counter, and switches back to player 0.
 */
export function endRound(): void {
	const state = getState();
	const finishedRound = state.turn.round;

	// 1. Tick cooldowns (with Electronic Warfare protocol bonus)
	setState((s) => {
		s.units = tickCooldowns(s.units, s);
	});

	// 2. Reset per-round combat flags (hasMoved, hasActed, hasReacted, isDefending)
	setState((s) => {
		s.units = resetPerRoundFlags(s.units);
	});

	// 3. Tick stealth timers (submarines surface when duration expires)
	setState((s) => {
		s.units = tickStealthTimers(s.units);
	});

	// 4. Advance capture progress for units standing on control points
	setState((s) => {
		const afterCapture = advanceCapture(s);
		s.map = afterCapture.map;
	});

	// 5. Reset protocol usage flags (once-per-round bonuses available again)
	setState((s) => {
		const afterProtocol = resetProtocolUsage(s);
		s.players = afterProtocol.players;
	});

	// 6. Switch back to player 0, increment round, reset all turn flags
	setState((s) => {
		s.turn = {
			...s.turn,
			currentPlayer: 0,
			ap: AP_PER_TURN,
			round: finishedRound + 1,
			firstMoveUsed: false,
			firstOffensiveUsed: false,
			firstReactionUsed: false
		};
	});

	// 7. Emit round:ended event
	gameEventBus.emit('round:ended', { round: finishedRound });
}

// ---------------------------------------------------------------------------
// Victory Check
// ---------------------------------------------------------------------------

/**
 * Check for victory conditions.
 *
 * Returns winner info if a victory condition is met, or null if the
 * game is still in progress. Checks both elimination (all units of
 * one player destroyed) and capture (enemy control point captured).
 */
export function checkVictory(): { winnerId: number; condition: 'elimination' | 'capture' } | null {
	const state = getState();

	// Elimination: all units of one player are destroyed
	const player0Alive = state.units.filter((u) => u.playerId === 0 && u.hp > 0).length;
	const player1Alive = state.units.filter((u) => u.playerId === 1 && u.hp > 0).length;

	if (player0Alive === 0 && player1Alive > 0) {
		return { winnerId: 1, condition: 'elimination' };
	}
	if (player1Alive === 0 && player0Alive > 0) {
		return { winnerId: 0, condition: 'elimination' };
	}

	// Capture: enemy control point has been fully captured
	const captureResult = checkCaptureVictory(state);
	if (captureResult) {
		return { winnerId: captureResult.winnerId, condition: 'capture' };
	}

	return null;
}

// ---------------------------------------------------------------------------
// Getters
// ---------------------------------------------------------------------------

/** Get the current game phase. */
export function getCurrentPhase(): GamePhase {
	return getState().turn.phase;
}

/** Get the current player ID (0 or 1). */
export function getCurrentPlayer(): number {
	return getState().turn.currentPlayer;
}

/** Get the remaining AP for the current player. */
export function getCurrentAP(): number {
	return getState().turn.ap;
}

/** Get the current round number (1-indexed). */
export function getCurrentRound(): number {
	return getState().turn.round;
}
