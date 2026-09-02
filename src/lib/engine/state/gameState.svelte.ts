/**
 * gameState.svelte.ts — Svelte Runes reactive state store.
 *
 * The ONLY file in the engine that uses Svelte 5 runes ($state).
 * All other engine files are plain .ts — they call setState() to
 * update state, they never import from Svelte directly.
 */

import type {
	GameState,
	GamePhase,
	MatchType,
	HexCoord,
	UnitType,
	Faction,
	ProtocolId,
	GameCommand
} from './types';
import {
	AP_PER_TURN,
	DEFAULT_CAMERA,
	DEFAULT_DEBUG,
	DEFAULT_TUTORIAL,
	buildDefaultDebugSkinPreferences
} from './constants';
import { createInitialFogState } from '../map/FogOfWar';
import { generateMap } from '../map/MapGenerator';

let state = $state<GameState>(createInitialState('sea'));

export function getState(): GameState {
	return state;
}

export function setState(updater: (s: GameState) => void): void {
	updater(state);
}

export function resetState(matchType: MatchType = 'sea'): void {
	state = createInitialState(matchType);
}

function createInitialState(matchType: MatchType): GameState {
	const map = generateMap(matchType);
	return {
		map,
		units: [],
		players: [
			{
				id: 0,
				faction: 'blue',
				protocol: 'blitz',
				controlPointHex: null,
				protocolUsedThisRound: false
			},
			{
				id: 1,
				faction: 'red',
				protocol: 'rapid_response',
				controlPointHex: null,
				protocolUsedThisRound: false
			}
		],
		turn: {
			currentPlayer: 0,
			ap: AP_PER_TURN,
			round: 1,
			phase: 'setup',
			firstMoveUsed: false,
			firstOffensiveUsed: false,
			firstReactionUsed: false
		},
		fog: createInitialFogState(),
		// eslint-disable-next-line svelte/noMapReactive -- Map used for game state, not Svelte reactivity
		ui: {
			selectedHex: null,
			selectedUnit: null as string | null,
			hoveredHex: null,
			movableHexes: new Set<string>(),
			attackableHexes: new Set<string>(),
			scannable: false,
			pendingAction: null as { type: 'move' | 'attack' | 'ability' | 'scan'; unitId: string } | null,
			perspectivePlayer: null,
			mapMoveAnimationDepth: 0
		},
		camera: { ...DEFAULT_CAMERA },
		debug: {
			...DEFAULT_DEBUG,
			skinPreferenceByPlayerUnit: buildDefaultDebugSkinPreferences(matchType)
		},
		tutorial: {
			...DEFAULT_TUTORIAL,
			highlightedHexes: new Set<string>(),
			allowedActions: null as GameCommand['type'][] | null
		},
		matchResult: null
	};
}

// Convenience setters
export function setPhase(phase: GamePhase): void {
	setState((s) => {
		s.turn.phase = phase;
	});
}

export function setProtocol(playerId: number, protocol: ProtocolId): void {
	setState((s) => {
		s.players[playerId].protocol = protocol;
	});
}

export function deployUnit(
	type: UnitType,
	hex: HexCoord,
	playerId: number,
	faction: Faction
): void {
	// This is called by the engine after deployment validation
	// The actual creation happens in the GameEngine
}

export function selectHex(hex: HexCoord | null): void {
	setState((s) => {
		s.ui.selectedHex = hex;
	});
}

export function selectUnit(unitId: string | null): void {
	setState((s) => {
		s.ui.selectedUnit = unitId;
	});
}

export function setMovableHexes(hexes: Set<string>): void {
	setState((s) => {
		s.ui.movableHexes = hexes;
	});
}

export function setAttackableHexes(hexes: Set<string>): void {
	setState((s) => {
		s.ui.attackableHexes = hexes;
	});
}

export function setCamera(offsetX: number, offsetY: number, zoom: number): void {
	setState((s) => {
		s.camera = { offsetX, offsetY, zoom };
	});
}

export function toggleDebug(): void {
	setState((s) => {
		s.debug.enabled = !s.debug.enabled;
	});
}
