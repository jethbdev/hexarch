/**
 * MapGenerator.ts — Owns procedural map generation.
 *
 * The map starts as a 14×11 rectangle of hex tiles, then gets shaped into an
 * organic playfield by randomly trimming rows from the top/bottom of the
 * outer mid-zone columns. Every trim is mirrored left-to-right so both
 * players face identical terrain.
 *
 * Terrain is assigned according to three horizontal zones:
 *   • base flanks  (deploy columns 0-2 / 11-13) — always open
 *   • mid lanes    (columns 3-4 / 9-10)         — light special terrain
 *   • center band  (columns 5-8)                — heavy choke-point terrain
 *
 * Land maps use open plain as base terrain; special tiles are mountains
 * (impassable, represented as 'island') and high terrain (slow, blocks LOS).
 * Sea maps use open water as base terrain; special tiles are islands/mountains
 * ('island'), storm zones ('storm'), and strong currents ('current').
 *
 * All randomness flows from a single string seed hashed into a deterministic
 * mulberry32 PRNG, so the same seed always produces the same map.
 */

import type { HexCoord, HexTile, MapState, MatchType, TerrainType } from '../state/types';
import {
  GRID_COLS,
  GRID_ROWS,
  HEX_RADIUS,
  BLUE_CONTROL_POINT_COL,
  RED_CONTROL_POINT_COL,
  BLUE_START_COLUMNS,
  RED_START_COLUMNS,
} from '../state/constants';
import { offsetToAxial, hexKey } from './HexMath';
import { isPlacementAllowed } from './TerrainSystem';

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
 * Classify a grid column into a map zone.
 *
 * For the 14-column grid:
 *   base   → 0,1,2 (blue) and 11,12,13 (red)
 *   mid    → 3,4 (blue flank) and 9,10 (red flank)
 *   center → 5,6,7,8
 */
function getZone(col: number): MapZone {
  if (BLUE_START_COLUMNS.includes(col) || RED_START_COLUMNS.includes(col)) return 'base';
  const leftMidEnd   = Math.max(...BLUE_START_COLUMNS) + 2; // inclusive: col 4
  const rightMidStart = Math.min(...RED_START_COLUMNS) - 2; // inclusive: col 9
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
 *   base   — 100 % open (always clear for maneuvering)
 *   mid    — mostly open with hills and occasional mountains
 *   center — dense mix of hills and impassable mountains (choke points)
 */
const LAND_WEIGHTS: Record<MapZone, TerrainWeight[]> = {
  base: [
    { terrain: 'open', threshold: 1.00 },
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
 *   base   — 100 % open water (always clear for maneuvering)
 *   mid    — mostly open with light island/storm/current presence
 *   center — heavy island and storm coverage, strong currents (choke points)
 */
const SEA_WEIGHTS: Record<MapZone, TerrainWeight[]> = {
  base: [
    { terrain: 'open', threshold: 1.00 },
  ],
  mid: [
    { terrain: 'open',    threshold: 0.70 },
    { terrain: 'island',  threshold: 0.80 },
    { terrain: 'storm',   threshold: 0.88 },
    { terrain: 'current', threshold: 1.00 },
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
// Organic Shape — column-based row trimming, mirrored L-R
// ---------------------------------------------------------------------------

/**
 * Maximum rows that may be removed from the top *and* bottom of a column.
 *
 * Only the outermost mid-zone columns (immediately adjacent to the base
 * zone) are eligible for trimming. Base and center columns always span
 * the full grid height.
 */
function colMaxTrim(col: number): number {
  if (getZone(col) !== 'mid') return 0;
  const leftEdge  = Math.max(...BLUE_START_COLUMNS) + 1; // first non-base col (col 3)
  const rightEdge = Math.min(...RED_START_COLUMNS) - 1;  // last non-base col (col 10)
  const distFromEdge = Math.min(col - leftEdge, rightEdge - col);
  // Outermost mid columns (distFromEdge === 0) can lose up to 2 rows;
  // inner mid columns (distFromEdge === 1) can lose up to 1 row.
  return distFromEdge === 0 ? 2 : 1;
}

/**
 * Build a per-column row-trim array (mirrored left-to-right).
 * Entry i = how many rows to omit from the top AND bottom of column i.
 */
function computeColTrims(rng: () => number): number[] {
  const trims = new Array<number>(GRID_COLS).fill(0);
  for (let c = 0; c <= Math.floor((GRID_COLS - 1) / 2); c++) {
    const max = colMaxTrim(c);
    let trim = 0;
    if (max >= 2) {
      const roll = rng();
      trim = roll < 0.45 ? 0 : roll < 0.75 ? 1 : 2;
    } else if (max === 1) {
      trim = rng() < 0.5 ? 0 : 1;
    }
    trims[c] = trim;
    trims[GRID_COLS - 1 - c] = trim; // mirror
  }
  return trims;
}

// ---------------------------------------------------------------------------
// Helpers — deployment zone & control-point identification
// ---------------------------------------------------------------------------

/** True if the given offset column belongs to a deployment zone. */
function isDeploymentColumn(col: number): boolean {
  return BLUE_START_COLUMNS.includes(col) || RED_START_COLUMNS.includes(col);
}

/** True if the offset position is a control-point location. */
function isControlPointPosition(col: number, row: number): boolean {
  const centerRow = Math.floor(GRID_ROWS / 2);
  return (col === BLUE_CONTROL_POINT_COL || col === RED_CONTROL_POINT_COL) && row === centerRow;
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
  const centerRow = Math.floor(GRID_ROWS / 2);

  // -----------------------------------------------------------------------
  // 1. Compute organic shape (column-based row trimming, mirrored L-R)
  // -----------------------------------------------------------------------
  const colTrims = computeColTrims(rng);

  const tiles = new Map<string, HexTile>();

  // -----------------------------------------------------------------------
  // 2. Generate terrain for every hex in the organic playfield
  // -----------------------------------------------------------------------
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const trim = colTrims[col];
      if (row < trim || row > GRID_ROWS - 1 - trim) continue; // trimmed edge tile

      const hex: HexCoord = offsetToAxial(col, row);
      const key = hexKey(hex);
      const isCp     = isControlPointPosition(col, row);
      const isDeploy = isDeploymentColumn(col);

      let terrain: TerrainType;
      if (isCp || isDeploy) {
        terrain = 'open';
      } else {
        terrain = pickTerrain(rng, weights[getZone(col)]);
      }

      tiles.set(key, {
        q: hex.q,
        r: hex.r,
        terrain,
        isControlPoint: isCp,
      });
    }
  }

  // -----------------------------------------------------------------------
  // 3. Assign control-point ownership
  // -----------------------------------------------------------------------
  const blueCp = offsetToAxial(BLUE_CONTROL_POINT_COL, centerRow);
  const redCp  = offsetToAxial(RED_CONTROL_POINT_COL,  centerRow);

  const blueTile = tiles.get(hexKey(blueCp));
  if (blueTile) tiles.set(hexKey(blueCp), { ...blueTile, controlPointOwner: 0 });

  const redTile = tiles.get(hexKey(redCp));
  if (redTile)  tiles.set(hexKey(redCp),  { ...redTile,  controlPointOwner: 1 });

  // -----------------------------------------------------------------------
  // 4. Final pass — ensure every deployment-zone hex is placeable
  // -----------------------------------------------------------------------
  for (let row = 0; row < GRID_ROWS; row++) {
    for (const col of [...BLUE_START_COLUMNS, ...RED_START_COLUMNS]) {
      const hex = offsetToAxial(col, row);
      const key = hexKey(hex);
      const tile = tiles.get(key);
      if (tile && !isPlacementAllowed(tile.terrain)) {
        tiles.set(key, { ...tile, terrain: 'open' });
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
  const centerRow = Math.floor(GRID_ROWS / 2);
  const tiles = new Map<string, HexTile>();

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const hex = offsetToAxial(col, row);
      const key = hexKey(hex);
      const isCp = isControlPointPosition(col, row);

      const tile: HexTile = {
        q: hex.q,
        r: hex.r,
        terrain: 'open',
        isControlPoint: isCp,
      };

      if (isCp) {
        tile.controlPointOwner = col === BLUE_CONTROL_POINT_COL ? 0 : 1;
      }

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
