/**
 * ScanCommand.ts — Owns the SCAN command.
 *
 * Handles the Scan action: validating scan-capable units, computing
 * revealed hexes (vision + 2), updating fog of war, and applying
 * Logistics Protocol bonus move eligibility after a successful scan.
 *
 * Validation checks: unit exists, is alive, belongs to current player,
 * has AP >= 1, hasn't acted this turn, and is a scan-capable unit type
 * (destroyer, carrier, recon, hacker_ship, land_hacker).
 */

import type { GameState, HexCoord, CommandResult, GameCommand } from '../state/types';
import {
	AP_COST_SCAN,
	SCAN_CAPABLE_TYPES,
	LOGISTICS_BONUS_MOVE_TYPES,
} from '../state/constants';
import { gameEventBus } from '../core/EventBus';
import { hexesInRangeInBounds } from '../map/HexMath';
import { revealHexesToPlayer } from '../map/FogOfWar';
import { hasProtocol } from '../systems/ProtocolSystem';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a rejection event and emit it, then return a failure result. */
function reject(command: GameCommand, reason: string): CommandResult {
	gameEventBus.emit('command:rejected', { command, reason });
	return { success: false, reason };
}

// ---------------------------------------------------------------------------
// Execute
// ---------------------------------------------------------------------------

/**
 * Execute the SCAN command.
 *
 * 1. Validate: unit exists, is alive, belongs to current player,
 *    has AP >= 1, hasn't acted, and is scan-capable.
 * 2. Compute revealed hexes: all hexes within unit's vision range + 2.
 * 3. Update fog state to reveal those hexes.
 * 4. Mark unit as hasActed=true.
 * 5. Decrement AP by 1.
 * 6. If Logistics Protocol is active and unit is logistics-eligible,
 *    reset hasMoved so the unit may make a bonus move.
 * 7. Emit 'scan:performed' event with revealed hexes.
 * 8. Return { success: true }.
 */
export function executeScanCommand(state: GameState, unitId: string): CommandResult {
	const command: GameCommand = { type: 'SCAN', unitId };
	const unit = state.units.find((u) => u.id === unitId);

	// --- 1. Validate -------------------------------------------------------

	if (!unit) return reject(command, 'Unit not found');
	if (unit.hp <= 0) return reject(command, 'Unit is destroyed');
	if (unit.playerId !== state.turn.currentPlayer) return reject(command, 'Not your unit');
	if (state.turn.ap < AP_COST_SCAN) return reject(command, 'Not enough AP');
	if (unit.hasActed) return reject(command, 'Unit has already acted this turn');

	const scanTypes = SCAN_CAPABLE_TYPES as readonly string[];
	if (!scanTypes.includes(unit.type)) {
		return reject(command, 'Unit type cannot scan');
	}

	// --- 2. Compute revealed hexes (vision + 2) ----------------------------

	const scanRange = unit.vision + 2;
	const revealedHexes: HexCoord[] = hexesInRangeInBounds(
		unit.hex,
		scanRange,
		state.map.cols,
		state.map.rows,
	);

	// --- 3. Update fog state -----------------------------------------------

	state.fog = revealHexesToPlayer(state.fog, revealedHexes, unit.playerId);

	// --- 4 & 5. Mark hasActed and decrement AP -----------------------------

	state.units = state.units.map((u) => {
		if (u.id !== unitId) return u;
		return { ...u, hasActed: true };
	});

	state.turn = {
		...state.turn,
		ap: state.turn.ap - AP_COST_SCAN,
	};

	// --- 6. Logistics Protocol bonus move -----------------------------------

	const logisticsTypes = LOGISTICS_BONUS_MOVE_TYPES as readonly string[];
	if (hasProtocol(state, unit.playerId, 'logistics') && logisticsTypes.includes(unit.type)) {
		// Reset hasMoved so the unit may perform a bonus move after scanning
		state.units = state.units.map((u) => {
			if (u.id !== unitId) return u;
			return { ...u, hasMoved: false };
		});
	}

	// --- 7. Emit event -----------------------------------------------------

	const payload = { unitId, revealedHexes };
	gameEventBus.emit('scan:performed', payload);

	return {
		success: true,
		events: [{ type: 'scan:performed', payload }],
	};
}
