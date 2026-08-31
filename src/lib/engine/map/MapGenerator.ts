/**
 * MapGenerator.ts — Owns procedural map generation.
 *
 * The map is a full GRID_COLS×GRID_ROWS rectangle of hex tiles (no row trimming / holes).
 * Terrain is rolled once per mirrored column pair: column `c` and column
 * `GRID_COLS - 1 - c` always share the same terrain at each row so both
 * sides stay symmetric.
 *
 * Horizontal zones (used for terrain weights on the canonical left column
 * of each mirrored pair):
 *   • base   — deployment columns (see BLUE_START_COLUMNS / RED_START_COLUMNS)
 *   • mid    — flank-adjacent columns outside base, toward center
 *   • center — middle band between the two mid regions
 *
 * Land: open, high_terrain, island. Sea: flanks/mid are open + island only;
 * storm and current appear only in the center band.
 * Impassable terrain (e.g. islands) can appear in deployment bands; setup
 * UI and deploy commands only allow drops on placeable hexes.
 *
 * All randomness flows from a single string seed hashed into a deterministic
 * mulberry32 PRNG, so the same seed always produces the same map.
 */

import type { HexCoord, HexTile, MapState, MatchType, TerrainType } from '../state/types';
import {
  GRID_COLS,
  GRID_ROWS,
  HEX_RADIUS,
  BLUE_START_COLUMNS,
  RED_START_COLUMNS,
} from '../state/constants';
import { offsetToAxial, hexKey } from './HexMath';

// ---------------------------------------------------------------------------
// Seeded PRNG
// ---------------------------------------------------------------------------

/**
 * Mulberry32 — a simple 32-bit seeded PRNG suitable for procedural generation.
 * Returns a function that produces values in [0, 1).
 */
function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Seed Resolution — supports string or numeric seeds
// ---------------------------------------------------------------------------

/** Hash a string to a 32-bit integer using FNV-1a. */
function hashSeed(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) | 0;
  }
  return h >>> 0;
}

/** Resolve a string or numeric seed to a number for the PRNG. */
function resolveSeed(seed?: string | number): number {
  if (seed === undefined) return Date.now() | 0;
  if (typeof seed === 'string') return hashSeed(seed);
  return seed | 0;
}

// ---------------------------------------------------------------------------
// Zone Classification
// ---------------------------------------------------------------------------

type MapZone = 'base' | 'mid' | 'center';

/**
 * Classify a grid column into a map zone (offset column index).
 *
 * Uses {@link BLUE_START_COLUMNS} / {@link RED_START_COLUMNS} for base; mid is the
 * next two columns inward from each flank (when not already base).
 */
function getZone(col: number): MapZone {
  if (BLUE_START_COLUMNS.includes(col) || RED_START_COLUMNS.includes(col)) return 'base';
  const leftMidEnd   = Math.max(...BLUE_START_COLUMNS) + 2;
  const rightMidStart = Math.min(...RED_START_COLUMNS) - 2;
  if (col <= leftMidEnd || col >= rightMidStart) return 'mid';
  return 'center';
}

// ---------------------------------------------------------------------------
// Terrain Distribution Tables
// ---------------------------------------------------------------------------

interface TerrainWeight {
  terrain: TerrainType;
  threshold: number;
}

/**
 * Zone-keyed terrain weights for land maps.
 *
 *   base   — mostly open; mirrored deployment flanks can include hills / mountains
 *   mid    — mostly open with hills and occasional mountains
 *   center — dense mix of hills and impassable mountains (choke points)
 */
const LAND_WEIGHTS: Record<MapZone, TerrainWeight[]> = {
  base: [
    { terrain: 'open',         threshold: 0.72 },
    { terrain: 'high_terrain', threshold: 0.90 },
    { terrain: 'island',       threshold: 1.00 },
  ],
  mid: [
    { terrain: 'open',         threshold: 0.65 },
    { terrain: 'high_terrain', threshold: 0.85 },
    { terrain: 'island',       threshold: 1.00 },
  ],
  center: [
    { terrain: 'open',         threshold: 0.35 },
    { terrain: 'high_terrain', threshold: 0.65 },
    { terrain: 'island',       threshold: 1.00 },
  ],
};

/**
 * Zone-keyed terrain weights for sea maps.
 *
 *   base   — open water + islands only in deployment flanks (no storm/current)
 *   mid    — open + islands only; storm/current reserved for the center band
 *   center — islands, storms, and strong currents (only zone with storm/current)
 */
const SEA_WEIGHTS: Record<MapZone, TerrainWeight[]> = {
  base: [
    { terrain: 'open',    threshold: 0.78 },
    { terrain: 'island',  threshold: 1.00 },
  ],
  mid: [
    { terrain: 'open',    threshold: 0.72 },
    { terrain: 'island',  threshold: 1.00 },
  ],
  center: [
    { terrain: 'open',    threshold: 0.45 },
    { terrain: 'island',  threshold: 0.70 },
    { terrain: 'storm',   threshold: 0.85 },
    { terrain: 'current', threshold: 1.00 },
  ],
};

function pickTerrain(rng: () => number, weights: TerrainWeight[]): TerrainType {
  const roll = rng();
  for (const entry of weights) {
    if (roll < entry.threshold) return entry.terrain;
  }
  return 'open';
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Generate a complete map state with procedural terrain.
 *
 * @param type  `'sea'` or `'land'` — determines the terrain distribution.
 * @param seed  Optional PRNG seed for deterministic generation. Accepts a
 *               string (hashed via FNV-1a), a number, or `undefined` (uses
 *               `Date.now()` for a random map each call).
 */
export function generateMap(type: MatchType, seed?: string | number): MapState {
  const rng = mulberry32(resolveSeed(seed));
  const weights = type === 'sea' ? SEA_WEIGHTS : LAND_WEIGHTS;

  const tiles = new Map<string, HexTile>();
  const processed = new Set<string>();

  // -----------------------------------------------------------------------
  // 1. Full rectangle: diagonal point reflection across map center
  // -----------------------------------------------------------------------
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const key = `${col},${row}`;
      if (processed.has(key)) continue;

      const mirrorRow = GRID_ROWS - 1 - row;
      const mirrorCol = GRID_COLS - 1 - col;
      const mirrorKey = `${mirrorCol},${mirrorRow}`;

      // Diagonal distance factor: normalized distance along SW -> NE diagonal axis
      // Bottom-Left (P1 Vale) = (col 0, row 13), Top-Right (P2 Rurik) = (col 19, row 0)
      const diagonalDistP1 = (col / (GRID_COLS - 1)) + ((GRID_ROWS - 1 - row) / (GRID_ROWS - 1)); // 0 at bottom-left, 2 at top-right
      const distFromCenterDiag = Math.abs(diagonalDistP1 - 1.0); // 0 at center, 1 at corner bases

      let zone: MapZone = 'center';
      if (distFromCenterDiag > 0.55) {
        zone = 'base';
      } else if (distFromCenterDiag > 0.22) {
        zone = 'mid';
      } else {
        zone = 'center';
      }

      const terrain = pickTerrain(rng, weights[zone]);
      const hexLeft: HexCoord = offsetToAxial(col, row);
      tiles.set(hexKey(hexLeft), {
        q: hexLeft.q,
        r: hexLeft.r,
        terrain,
        isControlPoint: false,
      });
      processed.add(key);

      if (mirrorKey !== key) {
        const hexRight: HexCoord = offsetToAxial(mirrorCol, mirrorRow);
        tiles.set(hexKey(hexRight), {
          q: hexRight.q,
          r: hexRight.r,
          terrain,
          isControlPoint: false,
        });
        processed.add(mirrorKey);
      }
    }
  }

  return {
    cols: GRID_COLS,
    rows: GRID_ROWS,
    hexRadius: HEX_RADIUS,
    tiles,
    type,
  };
}

/**
 * Create an empty map with all tiles set to `'open'` terrain.
 * Useful for tests and simulations that don't need procedural terrain.
 */
export function createEmptyMap(type: MatchType): MapState {
  const tiles = new Map<string, HexTile>();

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const hex = offsetToAxial(col, row);
      const key = hexKey(hex);
      const tile: HexTile = {
        q: hex.q,
        r: hex.r,
        terrain: 'open',
        isControlPoint: false,
      };

      tiles.set(key, tile);
    }
  }

  return {
    cols: GRID_COLS,
    rows: GRID_ROWS,
    hexRadius: HEX_RADIUS,
    tiles,
    type,
  };
}
