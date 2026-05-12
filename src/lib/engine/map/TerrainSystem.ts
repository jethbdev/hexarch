/**
 * TerrainSystem.ts — Owns all terrain rules: movement cost, vision blocking,
 * placement blocking, and hex occupancy queries.
 *
 * Provides pure functions for querying terrain properties and unit occupancy
 * on the game map. No state, no side effects — all functions are deterministic
 * and derived entirely from their inputs.
 */

import type { HexCoord, MapState, TerrainType, UnitState } from '../state/types';
import {
  TERRAIN_MOVEMENT_COST,
  TERRAIN_BLOCKS_MOVEMENT,
  TERRAIN_BLOCKS_VISION,
  TERRAIN_BLOCKS_PLACEMENT,
} from '../state/constants';
import {
  hexKey,
  hexDistance,
  hexNeighborsInBounds,
  hexesInRangeInBounds,
} from './HexMath';

// ---------------------------------------------------------------------------
// Terrain Queries
// ---------------------------------------------------------------------------

/**
 * Returns the terrain type at a hex, or `'open'` if the hex is out of bounds
 * or missing from the map.
 */
export function getTerrainAt(map: MapState, hex: HexCoord): TerrainType {
  const tile = map.tiles.get(hexKey(hex));
  if (!tile) return 'open';
  return tile.terrain;
}

/** Returns the movement cost for a given terrain type. */
export function getMovementCost(terrain: TerrainType): number {
  return TERRAIN_MOVEMENT_COST[terrain];
}

/**
 * Returns `true` if a unit can move through or end on this terrain.
 * Uses `TERRAIN_BLOCKS_MOVEMENT` so pathfinding and validation stay aligned.
 */
export function isTerrainPassable(terrain: TerrainType): boolean {
  return !TERRAIN_BLOCKS_MOVEMENT[terrain];
}

/**
 * Returns `true` if this terrain type blocks line-of-sight
 * (attacks, abilities, vision).
 */
export function isTerrainBlockingVision(terrain: TerrainType): boolean {
  return TERRAIN_BLOCKS_VISION[terrain];
}

/**
 * Returns `true` if unit deployment / placement is allowed on this terrain.
 * Island and storm tiles block placement.
 */
export function isPlacementAllowed(terrain: TerrainType): boolean {
  return !TERRAIN_BLOCKS_PLACEMENT[terrain];
}

// ---------------------------------------------------------------------------
// Occupancy Queries
// ---------------------------------------------------------------------------

/** Finds the unit occupying a hex, if any. */
export function getOccupyingUnit(
  units: UnitState[],
  hex: HexCoord,
): UnitState | undefined {
  return units.find((u) => u.hex.q === hex.q && u.hex.r === hex.r);
}

/** Finds the unit occupying a hex for a specific player, if any. */
export function getOccupyingUnitByPlayer(
  units: UnitState[],
  hex: HexCoord,
  playerId: number,
): UnitState | undefined {
  return units.find(
    (u) => u.hex.q === hex.q && u.hex.r === hex.r && u.playerId === playerId,
  );
}

/** Returns `true` if an enemy unit (belonging to any other player) occupies the hex. */
export function isHexOccupiedByEnemy(
  units: UnitState[],
  hex: HexCoord,
  playerId: number,
): boolean {
  return units.some(
    (u) => u.hex.q === hex.q && u.hex.r === hex.r && u.playerId !== playerId,
  );
}

/** Returns `true` if an allied unit (belonging to the same player) occupies the hex. */
export function isHexOccupiedByAlly(
  units: UnitState[],
  hex: HexCoord,
  playerId: number,
): boolean {
  return units.some(
    (u) => u.hex.q === hex.q && u.hex.r === hex.r && u.playerId === playerId,
  );
}
