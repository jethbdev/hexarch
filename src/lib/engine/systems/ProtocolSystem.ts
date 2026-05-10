/**
 * ProtocolSystem.ts — Owns command protocol bonuses and effects.
 *
 * Manages all logic related to the ten command protocols that players can
 * choose to augment their strategy. Each protocol provides specific bonuses:
 * - Blitz: extra movement on first move during rounds 1–2
 * - Fortress: blocks the first enemy capture attempt each round
 * - Recon: +1 vision for all units
 * - Siege: +1 AoE radius for battleship/artillery/flame_tank/dreadnought
 * - Silent: +10 damage on submarine's first stealth attack per round
 * - Electronic Warfare: −1 ability cooldown for hacker_ship/land_hacker
 * - Rapid Response: +15% damage on first reaction attack per round
 * - Logistics: bonus move after scanning with specific units
 * - Overwatch: defend reduction increased from 50% to 75%
 * - Vanguard: +15% damage on first offensive action per round
 *
 * Also tracks per-round protocol usage flags (markProtocolUsed,
 * resetProtocolUsage) so that once-per-round bonuses are consumed correctly.
 *
 * All functions are pure — no state mutation. New data structures are
 * returned rather than modifying inputs.
 */

import type { GameState, ProtocolId, PlayerState, UnitState, HexCoord } from '../state/types';
import {
	BLITZ_ACTIVE_ROUNDS,
	BLITZ_EXTRA_MOVE,
	RECON_VISION_BONUS,
	SIEGE_AOE_RADIUS_BONUS,
	SIEGE_AOE_TYPES,
	SILENT_PROTOCOL_BONUS,
	EW_COOLDOWN_REDUCTION,
	EW_COOLDOWN_TYPES,
	RAPID_RESPONSE_BONUS_MULTIPLIER,
	VANGUARD_BONUS_MULTIPLIER,
	OVERWATCH_TOTAL_REDUCTION,
	DEFEND_DAMAGE_REDUCTION,
	LOGISTICS_BONUS_MOVE_TYPES
} from '../state/constants';

// ---------------------------------------------------------------------------
// Protocol Access
// ---------------------------------------------------------------------------

/** Get the protocol for a player. Returns null if no protocol is selected. */
export function getPlayerProtocol(state: GameState, playerId: number): ProtocolId | null {
	const player = state.players.find((p) => p.id === playerId);
	if (!player) return null;
	return player.protocol ?? null;
}

/** Check if a protocol is active for a player. */
export function hasProtocol(state: GameState, playerId: number, protocol: ProtocolId): boolean {
	const player = state.players.find((p) => p.id === playerId);
	if (!player) return false;
	return player.protocol === protocol;
}

// ---------------------------------------------------------------------------
// Protocol Bonus Queries
// ---------------------------------------------------------------------------

/**
 * Get the vision bonus from Recon Protocol.
 *
 * Returns RECON_VISION_BONUS (1) if the player has Recon Protocol,
 * otherwise 0.
 */
export function getVisionBonus(state: GameState, playerId: number): number {
	if (hasProtocol(state, playerId, 'recon_protocol')) {
		return RECON_VISION_BONUS;
	}
	return 0;
}

/**
 * Get the AoE radius bonus from Siege Protocol.
 *
 * Returns SIEGE_AOE_RADIUS_BONUS (1) if the player has Siege Protocol
 * AND the unit type is in SIEGE_AOE_TYPES. Otherwise returns 0.
 */
export function getAoEBonus(state: GameState, playerId: number, unitType: string): number {
	if (!hasProtocol(state, playerId, 'siege')) {
		return 0;
	}
	const siegeTypes = SIEGE_AOE_TYPES as readonly string[];
	if (siegeTypes.includes(unitType)) {
		return SIEGE_AOE_RADIUS_BONUS;
	}
	return 0;
}

/**
 * Get the cooldown reduction from Electronic Warfare Protocol.
 *
 * Returns EW_COOLDOWN_REDUCTION (1) if the player has EW Protocol
 * AND the unit type is in EW_COOLDOWN_TYPES. Otherwise returns 0.
 */
export function getCooldownReduction(state: GameState, playerId: number, unitType: string): number {
	if (!hasProtocol(state, playerId, 'electronic_warfare')) {
		return 0;
	}
	const ewTypes = EW_COOLDOWN_TYPES as readonly string[];
	if (ewTypes.includes(unitType)) {
		return EW_COOLDOWN_REDUCTION;
	}
	return 0;
}

// ---------------------------------------------------------------------------
// Protocol Activation Checks
// ---------------------------------------------------------------------------

/**
 * Check if Blitz Protocol bonus applies for the current turn state.
 *
 * Blitz is active when:
 * - The player has the Blitz Protocol
 * - The current round is within BLITZ_ACTIVE_ROUNDS (1 or 2)
 * - The first move this turn has not been used yet
 */
export function isBlitzActive(state: GameState, playerId: number): boolean {
	if (!hasProtocol(state, playerId, 'blitz')) return false;
	if (!BLITZ_ACTIVE_ROUNDS.includes(state.turn.round)) return false;
	if (state.turn.firstMoveUsed) return false;
	return true;
}

/**
 * Check if Fortress Protocol blocks a capture this round.
 *
 * Fortress blocks the first enemy capture attempt each round.
 * Once the protocol has been used this round, it no longer blocks.
 */
export function isFortressBlocking(state: GameState, playerId: number): boolean {
	if (!hasProtocol(state, playerId, 'fortress')) return false;
	// Fortress blocks only if the player's protocol bonus hasn't been consumed
	const player = state.players.find((p) => p.id === playerId);
	if (!player) return false;
	return !player.protocolUsedThisRound;
}

/**
 * Check if Silent Protocol bonus applies for a stealth attack.
 *
 * Silent Protocol gives +10 damage for the submarine's first stealth
 * attack per round. The bonus applies when:
 * - The player has the Silent Protocol
 * - The first offensive action this round has not been used
 */
export function isSilentBonusActive(state: GameState, playerId: number): boolean {
	if (!hasProtocol(state, playerId, 'silent')) return false;
	if (state.turn.firstOffensiveUsed) return false;
	return true;
}

/**
 * Check if Rapid Response Protocol bonus applies for a reaction attack.
 *
 * Rapid Response gives +15% damage for the first reaction attack each round.
 * The bonus applies when:
 * - The player has the Rapid Response Protocol
 * - The first reaction this round has not been used
 */
export function isRapidResponseBonus(state: GameState, playerId: number): boolean {
	if (!hasProtocol(state, playerId, 'rapid_response')) return false;
	if (state.turn.firstReactionUsed) return false;
	return true;
}

/**
 * Check if Vanguard Protocol bonus applies for an offensive action.
 *
 * Vanguard gives +15% damage for the first offensive action each round.
 * The bonus applies when:
 * - The player has the Vanguard Protocol
 * - The first offensive action this round has not been used
 */
export function isVanguardBonus(state: GameState, playerId: number): boolean {
	if (!hasProtocol(state, playerId, 'vanguard')) return false;
	if (state.turn.firstOffensiveUsed) return false;
	return true;
}

/**
 * Check if Logistics Protocol allows a bonus move after scanning.
 *
 * Logistics Protocol allows Destroyer, Recon, Carrier, Hacker Ship, and
 * Land Hacker to make 1 bonus move after performing a Scan action.
 * The unit must be of a valid type and the player must have the protocol.
 */
export function isLogisticsMoveAllowed(
	state: GameState,
	playerId: number,
	unitType: string
): boolean {
	if (!hasProtocol(state, playerId, 'logistics')) return false;
	const logisticsTypes = LOGISTICS_BONUS_MOVE_TYPES as readonly string[];
	return logisticsTypes.includes(unitType);
}

/**
 * Check if Overwatch Protocol grants extra damage reduction.
 *
 * Overwatch Protocol increases the defend damage reduction from 50% to 75%
 * for units that are defending. This check is used in combat calculations
 * to determine the correct reduction to apply.
 */
export function isOverwatchActive(state: GameState, playerId: number): boolean {
	return hasProtocol(state, playerId, 'overwatch');
}

// ---------------------------------------------------------------------------
// Protocol Usage Tracking
// ---------------------------------------------------------------------------

/**
 * Mark a protocol as used this round. Returns updated player state.
 *
 * Sets `protocolUsedThisRound` to true for the specified player.
 * This is called when a once-per-round protocol bonus is consumed
 * (e.g., Fortress blocking a capture, Vanguard dealing bonus damage).
 * Returns a new GameState with the updated player.
 */
export function markProtocolUsed(state: GameState, playerId: number): GameState {
	const players = state.players.map((p) => {
		if (p.id === playerId) {
			return {
				...p,
				protocolUsedThisRound: true
			};
		}
		return p;
	});

	return {
		...state,
		players
	};
}

/**
 * Reset protocol usage flags at the start of a new round.
 *
 * Sets `protocolUsedThisRound` back to false for all players.
 * Returns a new GameState without mutating the input.
 */
export function resetProtocolUsage(state: GameState): GameState {
	const players = state.players.map((p) => ({
		...p,
		protocolUsedThisRound: false
	}));

	return {
		...state,
		players
	};
}

// ---------------------------------------------------------------------------
// Protocol Selection
// ---------------------------------------------------------------------------

/**
 * Set a player's command protocol.
 *
 * Used during the 'protocol' phase so each player can choose their
 * protocol before the setup phase begins. Validates the playerId,
 * sets the protocol on the matching player, and resets the
 * protocolUsedThisRound flag to false.
 * Returns a new GameState without mutating the input.
 */
export function selectProtocol(
	state: GameState,
	playerId: number,
	protocol: ProtocolId
): GameState {
	// Validate playerId
	if (playerId < 0 || playerId >= state.players.length) {
		return state;
	}

	const players = state.players.map((p) => {
		if (p.id === playerId) {
			return {
				...p,
				protocol,
				protocolUsedThisRound: false
			};
		}
		return p;
	});

	return {
		...state,
		players
	};
}
