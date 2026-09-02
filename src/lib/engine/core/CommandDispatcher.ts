/**
 * CommandDispatcher.ts — Owns command pattern dispatch for all game actions.
 *
 * All game actions go through this single entry point. Validates commands,
 * delegates to the appropriate command executor, updates state, and
 * refreshes fog of war. Also handles setup-phase and debug commands
 * that don't have dedicated command files.
 *
 * No Svelte imports — state mutations go through setState().
 */

import type {
	GameCommand,
	CommandResult,
	GameState,
	HexCoord,
	UnitType,
	MatchType,
	ProtocolId
} from '../state/types';
import { MAX_UNITS_PER_PLAYER, MATCH_UNIT_TYPES, ALL_BATTLEFRAME_UNIT_TYPES, buildDefaultDebugSkinPreferences } from '../state/constants';
import { getState, setState } from '../state/gameState.svelte';
import { gameEventBus } from './EventBus';
import { startBattle } from './GameLoop';
import { executeMoveCommand } from '../commands/MoveCommand';
import { executeAttackCommand } from '../commands/AttackCommand';
import { executeAbilityCommand } from '../commands/AbilityCommand';
import { executeScanCommand } from '../commands/ScanCommand';
import { executeDefendCommand } from '../commands/DefendCommand';
import { executeEndTurnCommand } from '../commands/EndTurnCommand';
import { createUnit } from '../units/UnitFactory';
import { generateMap } from '../map/MapGenerator';
import { computeAllVisibility } from '../systems/VisionSystem';
import { selectProtocol } from '../systems/ProtocolSystem';
import { updateFogOfWar } from '../map/FogOfWar';
import { isPlacementAllowed, getOccupyingUnit } from '../map/TerrainSystem';
import { hexKey } from '../map/HexMath';
import { isInPlayerDeploymentZone } from '../helpers/hexUtils';

// ---------------------------------------------------------------------------
// Fog of War Update Helper
// ---------------------------------------------------------------------------

/** Recompute fog of war based on current unit positions and visibility. */
function refreshFogOfWar(): void {
	setState((s) => {
		s.fog = updateFogOfWar(s);
	});
}

// ---------------------------------------------------------------------------
// Main Dispatch
// ---------------------------------------------------------------------------

/** Dispatch a game command. Returns the result of the command. */
export function dispatch(command: GameCommand): CommandResult {
	switch (command.type) {
		case 'SELECT_PROTOCOL':
			return dispatchSelectProtocol(command.playerId, command.protocol);
		case 'MOVE_UNIT':
			return dispatchMove(command.unitId, command.targetHex);
		case 'ATTACK':
			return dispatchAttack(command.attackerId, command.targetId);
		case 'USE_ABILITY':
			return dispatchAbility(command.unitId, command.abilityTarget);
		case 'SCAN':
			return dispatchScan(command.unitId);
		case 'DEFEND':
			return dispatchDefend(command.unitId);
		case 'END_TURN':
			return dispatchEndTurn();
		case 'END_ROUND':
			return dispatchEndTurn();
		case 'DEPLOY_UNIT':
			return dispatchDeployUnit(
				command.unitType,
				command.hex,
				command.playerId,
				command.skin
			);
		case 'DEPLOY_CONTROL_POINT':
			return dispatchDeployControlPoint(command.hex, command.playerId);
		case 'SET_MAP_TYPE':
			return dispatchSetMapType(command.mapType);
		case 'REROLL_MAP':
			return dispatchRerollMap();
		case 'FORCE_PHASE':
		case 'FORCE_OUTCOME':
		case 'SWITCH_PLAYER':
			return dispatchDebug(command);
		default:
			return { success: false, reason: 'Unknown command type' };
	}
}

// ---------------------------------------------------------------------------
// Gameplay Commands
// ---------------------------------------------------------------------------

/** Dispatch a MOVE_UNIT command. */
export function dispatchMove(unitId: string, targetHex: HexCoord): CommandResult {
	const state = getState();
	const result = executeMoveCommand(state, unitId, targetHex);
	if (result.success) {
		setState((s) => {
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
			s.ui.pendingAction = null;
			if (s.ui.selectedUnit === unitId) {
				const u = s.units.find((x) => x.id === unitId);
				if (u) s.ui.selectedHex = { q: u.hex.q, r: u.hex.r };
			}
		});
		refreshFogOfWar();
	}
	return result;
}

/** Dispatch an ATTACK command. */
export function dispatchAttack(attackerId: string, targetId: string): CommandResult {
	const state = getState();
	const result = executeAttackCommand(state, attackerId, targetId);
	if (result.success) {
		refreshFogOfWar();
	}
	return result;
}

/** Dispatch a USE_ABILITY command. */
export function dispatchAbility(unitId: string, abilityTarget?: HexCoord | string): CommandResult {
	const state = getState();
	const result = executeAbilityCommand(state, unitId, abilityTarget);
	if (result.success) {
		refreshFogOfWar();
	}
	return result;
}

/** Dispatch a SCAN command. */
export function dispatchScan(unitId: string): CommandResult {
	const state = getState();
	const result = executeScanCommand(state, unitId);
	if (result.success) {
		refreshFogOfWar();
	}
	return result;
}

/** Dispatch a DEFEND command. */
export function dispatchDefend(unitId: string): CommandResult {
	const state = getState();
	const result = executeDefendCommand(state, unitId);
	// No fog update needed — unit doesn't move or change visibility
	return result;
}

/** Dispatch an END_TURN command. */
export function dispatchEndTurn(): CommandResult {
	const state = getState();
	// executeEndTurnCommand already handles fog of war internally
	const result = executeEndTurnCommand(state);
	return result;
}

// ---------------------------------------------------------------------------
// Protocol Phase Commands
// ---------------------------------------------------------------------------

/** Dispatch a SELECT_PROTOCOL command (protocol phase only). */
export function dispatchSelectProtocol(playerId: number, protocol: ProtocolId): CommandResult {
	const state = getState();

	// Validate: must be in setup phase or debug
	if (state.turn.phase !== 'setup' && !state.debug.enabled) {
		gameEventBus.emit('command:rejected', {
			command: { type: 'SELECT_PROTOCOL', playerId, protocol },
			reason: 'Protocol can only be selected during setup phase'
		});
		return { success: false, reason: 'Protocol can only be selected during setup phase' };
	}

	// Validate: player ID must be valid
	if (playerId < 0 || playerId >= state.players.length) {
		gameEventBus.emit('command:rejected', {
			command: { type: 'SELECT_PROTOCOL', playerId, protocol },
			reason: 'Invalid player ID'
		});
		return { success: false, reason: 'Invalid player ID' };
	}

	// Apply protocol selection
	const newState = selectProtocol(state, playerId, protocol);
	setState((s) => {
		s.players = newState.players;
	});

	// Emit protocol:activated event
	gameEventBus.emit('protocol:activated', { playerId, protocol });

	return { success: true };
}

// ---------------------------------------------------------------------------
// Setup Phase Commands
// ---------------------------------------------------------------------------

/** Dispatch a DEPLOY_UNIT command (setup phase only). */
export function dispatchDeployUnit(
	unitType: UnitType,
	hex: HexCoord,
	playerId: number,
	skin?: string
): CommandResult {
	const state = getState();

	// Validate: must be in setup phase (or debug enabled)
	if (state.turn.phase !== 'setup' && !state.debug.enabled) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', {
			command,
			reason: 'Units can only be deployed during setup phase'
		});
		return { success: false, reason: 'Units can only be deployed during setup phase' };
	}

	// Validate: player ID must be valid
	if (playerId < 0 || playerId >= state.players.length) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Invalid player ID' });
		return { success: false, reason: 'Invalid player ID' };
	}

	// Validate: unit type is valid for the match type
	const validTypes = MATCH_UNIT_TYPES[state.map.type] ?? ALL_BATTLEFRAME_UNIT_TYPES;
	if (!validTypes.includes(unitType)) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', {
			command,
			reason: `Unit type ${unitType} is not valid for ${state.map.type} matches`
		});
		return { success: false, reason: `Unit type ${unitType} is not valid for this match type` };
	}

	const existingOfType = state.units.find(
		(u) => u.playerId === playerId && u.type === unitType && u.hp > 0
	);

	// Validate: hex is in bounds
	const tile = state.map.tiles.get(hexKey(hex));
	if (!tile) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Hex is out of bounds' });
		return { success: false, reason: 'Hex is out of bounds' };
	}

	if (!state.debug.enabled && !isInPlayerDeploymentZone(hex, playerId)) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', {
			command,
			reason: 'Unit must stay inside your deployment zone during setup'
		});
		return { success: false, reason: 'Unit must stay inside your deployment zone during setup' };
	}

	// Validate: terrain allows placement
	if (!isPlacementAllowed(tile.terrain)) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Cannot deploy on this terrain' });
		return { success: false, reason: 'Cannot deploy on this terrain' };
	}

	if (existingOfType) {
		if (existingOfType.hex.q === hex.q && existingOfType.hex.r === hex.r) {
			return { success: true };
		}
		const occupant = getOccupyingUnit(state.units, hex);
		if (occupant && occupant.id !== existingOfType.id) {
			const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
			gameEventBus.emit('command:rejected', { command, reason: 'Hex is already occupied' });
			return { success: false, reason: 'Hex is already occupied' };
		}
		if (tile.isControlPoint) {
			const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
			gameEventBus.emit('command:rejected', { command, reason: 'Cannot deploy on a control point hex' });
			return { success: false, reason: 'Cannot deploy on a control point hex' };
		}

		const uid = existingOfType.id;
		setState((s) => {
			s.units = s.units.map((u) =>
				u.id === uid ? { ...u, hex: { q: hex.q, r: hex.r } } : u
			);
		});
		return { success: true };
	}

	// Validate: player hasn't exceeded max units (new placement only)
	const playerUnits = state.units.filter((u) => u.playerId === playerId && u.hp > 0);
	if (playerUnits.length >= MAX_UNITS_PER_PLAYER) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', {
			command,
			reason: `Player ${playerId} already has ${MAX_UNITS_PER_PLAYER} units`
		});
		return { success: false, reason: `Maximum ${MAX_UNITS_PER_PLAYER} units per player` };
	}

	// Validate: hex is not occupied
	const occupant = getOccupyingUnit(state.units, hex);
	if (occupant) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Hex is already occupied' });
		return { success: false, reason: 'Hex is already occupied' };
	}

	if (tile.isControlPoint) {
		const command: GameCommand = { type: 'DEPLOY_UNIT', unitType, hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Cannot deploy on a control point hex' });
		return { success: false, reason: 'Cannot deploy on a control point hex' };
	}

	// Create and deploy the unit
	const prefKey = `${playerId}:${unitType}`;
	const faction = state.players[playerId].faction;
	const fromPref = state.debug.skinPreferenceByPlayerUnit[prefKey];
	const rawRequested =
		skin !== undefined && skin.trim() !== '' ? skin : (fromPref ?? 'default');
	const newUnit = createUnit(unitType, playerId, faction, hex, rawRequested);

	setState((s) => {
		s.debug.skinPreferenceByPlayerUnit = {
			...s.debug.skinPreferenceByPlayerUnit,
			[prefKey]: newUnit.skin
		};
		s.units.push(newUnit);
	});

	// Fog is initialized when battle starts; updating here made tiles “pop” as vision expanded.

	return { success: true };
}

/** Dispatch a SET_MAP_TYPE command (setup phase only). Regenerates the map. */
export function dispatchSetMapType(mapType: MatchType): CommandResult {
	const state = getState();

	// Validate: must be in setup phase
	if (state.turn.phase !== 'setup') {
		const command: GameCommand = { type: 'SET_MAP_TYPE', mapType };
		gameEventBus.emit('command:rejected', {
			command,
			reason: 'Map type can only be changed during setup phase'
		});
		return { success: false, reason: 'Map type can only be changed during setup phase' };
	}

	// Regenerate the map with the new type
	const newMap = generateMap(mapType);
	setState((s) => {
		s.map = newMap;
		s.units = [];
		for (const p of s.players) {
			p.controlPointHex = null;
		}
		s.debug.skinPreferenceByPlayerUnit = buildDefaultDebugSkinPreferences(mapType);
	});

	return { success: true };
}

/** Dispatch a REROLL_MAP command (setup phase only). Regenerates map with new seed. */
export function dispatchRerollMap(): CommandResult {
	const state = getState();

	// Validate: must be in setup phase
	if (state.turn.phase !== 'setup') {
		const command: GameCommand = { type: 'REROLL_MAP' };
		gameEventBus.emit('command:rejected', {
			command,
			reason: 'Map can only be rerolled during setup phase'
		});
		return { success: false, reason: 'Map can only be rerolled during setup phase' };
	}

	// Regenerate the map with a new random seed
	const newMap = generateMap(state.map.type);
	setState((s) => {
		s.map = newMap;
		s.units = [];
		for (const p of s.players) {
			p.controlPointHex = null;
		}
	});

	return { success: true };
}

// ---------------------------------------------------------------------------
// Setup: control point (player-placed during deployment)
// ---------------------------------------------------------------------------

function dispatchDeployControlPoint(hex: HexCoord, playerId: number): CommandResult {
	const state = getState();

	if (state.turn.phase !== 'setup') {
		const command: GameCommand = { type: 'DEPLOY_CONTROL_POINT', hex, playerId };
		gameEventBus.emit('command:rejected', {
			command,
			reason: 'Control points can only be placed during setup'
		});
		return { success: false, reason: 'Control points can only be placed during setup' };
	}

	if (playerId < 0 || playerId >= state.players.length) {
		return { success: false, reason: 'Invalid player ID' };
	}

	const priorCp = state.players[playerId].controlPointHex;

	if (priorCp !== null && priorCp.q === hex.q && priorCp.r === hex.r) {
		return { success: true };
	}

	if (!isInPlayerDeploymentZone(hex, playerId)) {
		const command: GameCommand = { type: 'DEPLOY_CONTROL_POINT', hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Control point must be in your deployment zone' });
		return { success: false, reason: 'Control point must be in your deployment zone' };
	}

	const key = hexKey(hex);
	const tile = state.map.tiles.get(key);
	if (!tile) {
		return { success: false, reason: 'Hex is out of bounds' };
	}
	if (tile.isControlPoint) {
		const command: GameCommand = { type: 'DEPLOY_CONTROL_POINT', hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'This hex already has a control point' });
		return { success: false, reason: 'This hex already has a control point' };
	}
	if (!isPlacementAllowed(tile.terrain)) {
		const command: GameCommand = { type: 'DEPLOY_CONTROL_POINT', hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Cannot place on this terrain' });
		return { success: false, reason: 'Cannot place on this terrain' };
	}

	if (getOccupyingUnit(state.units, hex)) {
		const command: GameCommand = { type: 'DEPLOY_CONTROL_POINT', hex, playerId };
		gameEventBus.emit('command:rejected', { command, reason: 'Hex is occupied by a unit' });
		return { success: false, reason: 'Hex is occupied by a unit' };
	}

	setState((s) => {
		const newTiles = new Map(s.map.tiles);
		if (priorCp !== null) {
			const oldKey = hexKey(priorCp);
			const oldTile = newTiles.get(oldKey);
			if (oldTile) {
				newTiles.set(oldKey, {
					...oldTile,
					isControlPoint: false,
					controlPointOwner: undefined,
					captureProgress: 0
				});
			}
		}
		const t = newTiles.get(key)!;
		newTiles.set(key, {
			...t,
			isControlPoint: true,
			controlPointOwner: playerId,
			captureProgress: 0
		});
		s.map = { ...s.map, tiles: newTiles };
		s.players[playerId].controlPointHex = hex;
	});

	return { success: true };
}

// ---------------------------------------------------------------------------
// Debug Commands
// ---------------------------------------------------------------------------

/** Dispatch debug commands (FORCE_PHASE, FORCE_OUTCOME, SWITCH_PLAYER). */
export function dispatchDebug(command: GameCommand): CommandResult {
	const state = getState();

	// Debug commands are only available when debug mode is enabled
	if (!state.debug.enabled) {
		gameEventBus.emit('command:rejected', { command, reason: 'Debug mode is not enabled' });
		return { success: false, reason: 'Debug mode is not enabled' };
	}

	switch (command.type) {
		case 'FORCE_PHASE': {
			const phase = command.phase;
			if (phase === 'battle') {
				startBattle();
				return { success: true };
			}
			setState((s) => {
				s.turn.phase = phase;
			});
			gameEventBus.emit('game:phase', { phase });
			refreshFogOfWar();
			return { success: true };
		}

		case 'FORCE_OUTCOME': {
			const outcome = command.outcome;
			if (outcome === 'victory') {
				const winnerId = state.turn.currentPlayer;
				setState((s) => {
					s.matchResult = { winnerId, condition: 'elimination' };
				});
				gameEventBus.emit('game:victory', { winnerId, condition: 'elimination' });
			} else {
				// Defeat for current player = victory for the other player
				const loserId = state.turn.currentPlayer;
				const winnerId = loserId === 0 ? 1 : 0;
				setState((s) => {
					s.matchResult = { winnerId, condition: 'elimination' };
				});
				gameEventBus.emit('game:victory', { winnerId, condition: 'elimination' });
			}
			return { success: true };
		}

		case 'SWITCH_PLAYER': {
			const playerId = command.playerId;
			if (playerId < 0 || playerId >= state.players.length) {
				gameEventBus.emit('command:rejected', { command, reason: 'Invalid player ID' });
				return { success: false, reason: 'Invalid player ID' };
			}
			setState((s) => {
				s.turn.currentPlayer = playerId;
			});
			refreshFogOfWar();
			return { success: true };
		}

		default:
			gameEventBus.emit('command:rejected', { command, reason: 'Unknown debug command type' });
			return { success: false, reason: 'Unknown debug command type' };
	}
}
