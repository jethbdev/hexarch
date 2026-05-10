/**
 * ControlPoint.ts — Owns control point capture logic.
 *
 * Manages all aspects of control point capture: querying which tiles are
 * control points, advancing capture progress each round, detecting
 * interruptions, resetting progress, and determining whether a capture
 * victory condition has been met. All functions are pure — no mutations,
 * no side effects.
 */

import type { HexCoord, HexTile, MapState, GameState } from '../state/types';
import { CAPTURE_ROUNDS_REQUIRED } from '../state/constants';
import { hexKey, hexEquals } from './HexMath';

// ---------------------------------------------------------------------------
// Control Point Queries
// ---------------------------------------------------------------------------

/** Returns all tiles that are control points. */
export function getControlPoints(map: MapState): HexTile[] {
  const result: HexTile[] = [];
  for (const tile of map.tiles.values()) {
    if (tile.isControlPoint) {
      result.push(tile);
    }
  }
  return result;
}

/** Finds the control point owned by the given player, if one exists. */
export function getControlPointForPlayer(
  map: MapState,
  playerId: number,
): HexTile | undefined {
  for (const tile of map.tiles.values()) {
    if (tile.isControlPoint && tile.controlPointOwner === playerId) {
      return tile;
    }
  }
  return undefined;
}

/** Finds the control point owned by the OTHER player (the enemy of `playerId`). */
export function getEnemyControlPoint(
  map: MapState,
  playerId: number,
): HexTile | undefined {
  for (const tile of map.tiles.values()) {
    if (
      tile.isControlPoint &&
      tile.controlPointOwner !== undefined &&
      tile.controlPointOwner !== playerId
    ) {
      return tile;
    }
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Capture Progress
// ---------------------------------------------------------------------------

/**
 * Advance capture progress for every unit standing on an enemy control point.
 *
 * For each unit whose hex is an enemy control point, `captureProgress` is
 * incremented by 1.  When `captureProgress >= CAPTURE_ROUNDS_REQUIRED`,
 * the `controlPointOwner` is flipped to the capturing player's ID.
 *
 * Returns a new `GameState` — the original state is **not** mutated.
 */
export function advanceCapture(state: GameState): GameState {
  // Collect the set of hexes that should receive capture progress,
  // mapped to the capturing player's ID.  If multiple friendly units
  // stand on the same control point we only advance once per round.
  const capturesThisRound = new Map<string, number>();

  for (const unit of state.units) {
    const key = hexKey(unit.hex);
    const tile = state.map.tiles.get(key);
    if (!tile || !tile.isControlPoint) continue;

    // Only enemy control points can be captured
    if (tile.controlPointOwner === unit.playerId) continue;

    // First unit to claim this hex this round wins the progress entry
    if (!capturesThisRound.has(key)) {
      capturesThisRound.set(key, unit.playerId);
    }
  }

  // Nothing to capture — return state unchanged
  if (capturesThisRound.size === 0) return state;

  // Build a new tiles map with updated capture progress
  const newTiles = new Map(state.map.tiles);

  for (const [key, capturingPlayerId] of capturesThisRound) {
    const tile = newTiles.get(key)!;
    const progress = (tile.captureProgress ?? 0) + 1;

    const updated: HexTile = {
      ...tile,
      captureProgress: progress,
    };

    if (progress >= CAPTURE_ROUNDS_REQUIRED) {
      updated.controlPointOwner = capturingPlayerId;
    }

    newTiles.set(key, updated);
  }

  return {
    ...state,
    map: {
      ...state.map,
      tiles: newTiles,
    },
  };
}

// ---------------------------------------------------------------------------
// Capture Interruption
// ---------------------------------------------------------------------------

/**
 * Check whether moving a unit away from `fromHex` would interrupt an
 * ongoing capture on that hex.
 *
 * Returns `true` when `fromHex` is a control point with non-zero
 * capture progress.
 */
export function checkCaptureInterrupted(
  state: GameState,
  _unitId: string,
  fromHex: HexCoord,
): boolean {
  const key = hexKey(fromHex);
  const tile = state.map.tiles.get(key);
  if (!tile || !tile.isControlPoint) return false;
  return (tile.captureProgress ?? 0) > 0;
}

/**
 * Reset capture progress at a hex (e.g. when a capturing unit moves away).
 *
 * Returns a new `MapState` — the original is **not** mutated.
 */
export function resetCaptureOnInterrupt(map: MapState, hex: HexCoord): MapState {
  const key = hexKey(hex);
  const tile = map.tiles.get(key);
  if (!tile || !tile.isControlPoint) return map;

  const newTiles = new Map(map.tiles);
  newTiles.set(key, { ...tile, captureProgress: 0 });

  return { ...map, tiles: newTiles };
}

// ---------------------------------------------------------------------------
// Victory Check
// ---------------------------------------------------------------------------

/**
 * Determine whether a capture victory has occurred.
 *
 * A player wins by capture when an enemy control point's `controlPointOwner`
 * has been set to that player's ID (which happens once `captureProgress`
 * reaches `CAPTURE_ROUNDS_REQUIRED` via `advanceCapture`).
 *
 * Returns `{ winnerId }` for the capturing player, or `null` if no
 * capture victory has occurred yet.
 */
export function checkCaptureVictory(
  state: GameState,
): { winnerId: number } | null {
  for (const player of state.players) {
    if (player.controlPointHex === null) continue;

    const tile = state.map.tiles.get(hexKey(player.controlPointHex));
    if (!tile || !tile.isControlPoint) continue;

    // If any *other* player has captured this control point, they win
    for (const otherPlayer of state.players) {
      if (otherPlayer.id === player.id) continue;
      if (tile.controlPointOwner === otherPlayer.id) {
        return { winnerId: otherPlayer.id };
      }
    }
  }

  return null;
}
