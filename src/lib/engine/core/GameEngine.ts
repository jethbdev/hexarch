/**
 * GameEngine.ts — Main engine class/orchestrator and public API.
 *
 * This is the single entry point that the rest of the application
 * (UI, AI, networking) uses to interact with the game engine. All
 * methods delegate to the appropriate subsystems — the engine itself
 * contains no game logic.
 *
 * No Svelte imports — state mutations go through setState().
 */

import type {
	GameState,
	GamePhase,
	MatchType,
	HexCoord,
	UnitType,
	UnitState,
	GameCommand,
	CommandResult,
	ProtocolId
} from '../state/types';
import { getState, setState, resetState } from '../state/gameState.svelte';
import {
	startGame as loopStartGame,
	startBattle as loopStartBattle,
	startSetup as loopStartSetup,
	endTurn as loopEndTurn,
	endRound as loopEndRound,
	checkVictory as loopCheckVictory,
	getCurrentPhase,
	getCurrentPlayer,
	getCurrentAP,
	getCurrentRound
} from './GameLoop';
import {
	dispatch as cmdDispatch,
	dispatchMove as cmdMove,
	dispatchAttack as cmdAttack,
	dispatchAbility as cmdAbility,
	dispatchScan as cmdScan,
	dispatchDefend as cmdDefend,
	dispatchEndTurn as cmdEndTurn,
	dispatchSelectProtocol as cmdSelectProtocol,
	dispatchDeployUnit as cmdDeployUnit,
	dispatchSetMapType as cmdSetMapType,
	dispatchRerollMap as cmdRerollMap,
	dispatchDebug as cmdDebug
} from './CommandDispatcher';
import { gameEventBus, type EventBus } from './EventBus';
import { hexToScreen, screenToHex, hexKey } from '../map/HexMath';
import {
	computeVisibleHexes,
	isHexVisibleTo,
	getFogState as getFogStateFor
} from '../systems/VisionSystem';
import { getVisibleUnits, getVisibleMapTiles } from '../map/FogOfWar';
import { getMovableHexes, canUnitMove } from '../units/UnitMovement';
import { getAttackableHexes, canUnitAttack } from '../units/UnitCombat';
import { canUseAbility } from '../units/UnitAbilities';
import { createUnit, generateUnitId } from '../units/UnitFactory';
import { generateMap, createEmptyMap } from '../map/MapGenerator';
import { getControlPoints, checkCaptureVictory } from '../map/ControlPoint';

// ---------------------------------------------------------------------------
// GameEngine Class
// ---------------------------------------------------------------------------

export class GameEngine {
	// -----------------------------------------------------------------------
	// Game Lifecycle
	// -----------------------------------------------------------------------

	/** Start a new game with the given match type and commanders. Resets all state. */
	startGame(
		matchType: MatchType,
		p1Protocol: ProtocolId = 'blitz',
		p2Protocol: ProtocolId = 'rapid_response'
	): void {
		loopStartGame(matchType, p1Protocol, p2Protocol);
	}

	/** Transition from protocol phase to setup phase. Both players must have selected a protocol. */
	startSetup(): boolean {
		return loopStartSetup();
	}

	/** Start the battle phase (after setup/deployment). */
	startBattle(): void {
		loopStartBattle();
	}

	// -----------------------------------------------------------------------
	// Command Dispatch
	// -----------------------------------------------------------------------

	/** Dispatch a game command. Returns the result of the command. */
	dispatch(command: GameCommand): CommandResult {
		return cmdDispatch(command);
	}

	// -----------------------------------------------------------------------
	// Convenience Methods — Gameplay
	// -----------------------------------------------------------------------

	/** Move a unit to the target hex. */
	moveUnit(unitId: string, targetHex: HexCoord): CommandResult {
		return cmdMove(unitId, targetHex);
	}

	/** Execute an attack from attacker onto target. */
	attack(attackerId: string, targetId: string): CommandResult {
		return cmdAttack(attackerId, targetId);
	}

	/** Use a unit's ability, optionally targeting a hex or unit. */
	useAbility(unitId: string, abilityTarget?: HexCoord | string): CommandResult {
		return cmdAbility(unitId, abilityTarget);
	}

	/** Perform a scan with the given unit. */
	scan(unitId: string): CommandResult {
		return cmdScan(unitId);
	}

	/** Put a unit in defensive stance. */
	defend(unitId: string): CommandResult {
		return cmdDefend(unitId);
	}

	/** End the current player's turn. */
	endTurn(): CommandResult {
		return cmdEndTurn();
	}

	// -----------------------------------------------------------------------
	// Convenience Methods — Protocol Phase
	// -----------------------------------------------------------------------

	/** Select a command protocol for a player (protocol phase only). */
	selectProtocol(playerId: number, protocol: ProtocolId): CommandResult {
		return cmdSelectProtocol(playerId, protocol);
	}

	// -----------------------------------------------------------------------
	// Convenience Methods — Setup Phase
	// -----------------------------------------------------------------------

	/** Deploy a unit during the setup phase. */
	deployUnit(type: UnitType, hex: HexCoord, playerId: number, skin?: string): CommandResult {
		return cmdDeployUnit(type, hex, playerId, skin);
	}

	/** Change the map type (setup phase only). */
	setMapType(mapType: MatchType): CommandResult {
		return cmdSetMapType(mapType);
	}

	/** Reroll the map with a new random seed (setup phase only). */
	rerollMap(): CommandResult {
		return cmdRerollMap();
	}

	// -----------------------------------------------------------------------
	// State Getters
	// -----------------------------------------------------------------------

	/** Get the full game state (reactive when accessed from a Svelte component). */
	getState(): GameState {
		return getState();
	}

	/** Get the current game phase. */
	getPhase(): GamePhase {
		return getCurrentPhase();
	}

	/** Get the current player ID (0 or 1). */
	getCurrentPlayer(): number {
		return getCurrentPlayer();
	}

	/** Get the remaining AP for the current player. */
	getCurrentAP(): number {
		return getCurrentAP();
	}

	/** Get the current round number (1-indexed). */
	getCurrentRound(): number {
		return getCurrentRound();
	}

	// -----------------------------------------------------------------------
	// Vision & Fog
	// -----------------------------------------------------------------------

	/**
	 * Get the set of hex keys currently visible to a player.
	 * Delegates to VisionSystem.computeVisibleHexes.
	 */
	getVisibleHexes(playerId: number): Set<string> {
		return computeVisibleHexes(getState(), playerId);
	}

	/**
	 * Get the fog state of a hex for a specific player.
	 * Returns 'visible', 'gray', or 'black'.
	 */
	getFogState(hex: HexCoord, playerId: number): 'black' | 'gray' | 'visible' {
		return getFogStateFor(getState(), hex, playerId);
	}

	/**
	 * Get all units visible to a specific player.
	 * Delegates to FogOfWar.getVisibleUnits.
	 */
	getVisibleUnits(playerId: number): UnitState[] {
		return getVisibleUnits(getState(), playerId);
	}

	// -----------------------------------------------------------------------
	// UI Helpers — Movement & Combat
	// -----------------------------------------------------------------------

	/** Get the set of hex keys a unit can move to. */
	getMovableHexes(unitId: string): Set<string> {
		return getMovableHexes(getState(), unitId);
	}

	/** Get the set of hex keys a unit can attack. */
	getAttackableHexes(unitId: string): Set<string> {
		return getAttackableHexes(getState(), unitId);
	}

	/** Check if a unit can move this turn. */
	canMove(unitId: string): boolean {
		return canUnitMove(getState(), unitId);
	}

	/** Check if a unit can attack this turn. */
	canAttack(unitId: string): boolean {
		return canUnitAttack(getState(), unitId);
	}

	/** Check if a unit can use its ability this turn. */
	canUseAbility(unitId: string): boolean {
		return canUseAbility(getState(), unitId);
	}

	// -----------------------------------------------------------------------
	// Map Helpers
	// -----------------------------------------------------------------------

	/** Convert axial hex coordinates to screen pixel coordinates. */
	hexToScreen(q: number, r: number): { x: number; y: number } {
		return hexToScreen(q, r);
	}

	/** Convert screen pixel coordinates to axial hex coordinates. */
	screenToHex(x: number, y: number): HexCoord {
		return screenToHex(x, y);
	}

	// -----------------------------------------------------------------------
	// Debug
	// -----------------------------------------------------------------------

	/** Enable or disable debug mode. */
	setDebug(enabled: boolean): void {
		setState((s) => {
			s.debug.enabled = enabled;
		});
	}

	/** Force the game into a specific phase (debug only). */
	forcePhase(phase: GamePhase): CommandResult {
		return cmdDebug({ type: 'FORCE_PHASE', phase });
	}

	/** Force a victory or defeat outcome (debug only). */
	forceOutcome(outcome: 'victory' | 'defeat'): CommandResult {
		return cmdDebug({ type: 'FORCE_OUTCOME', outcome });
	}

	/** Switch to a specific player (debug only). */
	switchPlayer(playerId: number): CommandResult {
		return cmdDebug({ type: 'SWITCH_PLAYER', playerId });
	}

	// -----------------------------------------------------------------------
	// Event Bus
	// -----------------------------------------------------------------------

	/**
	 * Subscribe to a game event. Returns an unsubscribe function.
	 * Wraps the typed EventBus with a looser string-based signature
	 * for convenience from the UI layer.
	 */
	on(event: string, handler: (...args: any[]) => void): () => void {
		// Cast to any to bridge the typed EventBus with the looser GameEngine API
		return (gameEventBus as any).on(event, handler);
	}
}

// ---------------------------------------------------------------------------
// Singleton Instance
// ---------------------------------------------------------------------------

/** Singleton game engine instance — the primary API for the application. */
export const gameEngine = new GameEngine();

// ---------------------------------------------------------------------------
// Standalone Helper
// ---------------------------------------------------------------------------

/** Convenience function to initialize a match from route pages. */
export function initializeMatch(opts: {
	type: MatchType;
	debug?: boolean;
	p1Protocol?: ProtocolId;
	p2Protocol?: ProtocolId;
}): void {
	gameEngine.startGame(opts.type, opts.p1Protocol, opts.p2Protocol);
	const state = getState();
	if (opts.debug) {
		state.debug.enabled = true;
	}
}
