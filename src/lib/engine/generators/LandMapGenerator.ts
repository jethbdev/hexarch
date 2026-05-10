/**
 * LandMapGenerator.ts — Owns land map generation.
 *
 * Produces land maps with a terrain distribution weighted toward open ground
 * and elevated positions.  The distribution is approximately:
 *   • 55 % open terrain
 *   • 20 % high_terrain
 *   • 15 % island (used as impassable obstacles on land)
 *   • 10 % storm
 * No current tiles appear on land maps.
 *
 * Control points are placed at columns 1 and 8 on the centre row (row 4),
 * owned by player 0 (blue) and player 1 (red) respectively.  Deployment zones
 * (columns 0–2 for blue, 7–9 for red) are guaranteed to be open terrain.
 * Generation is deterministic when a seed is provided.
 */

import type { HexCoord, HexTile, MapState, TerrainType } from '../state/types';
import {
  GRID_COLS,
  GRID_ROWS,
  HEX_RADIUS,
  BLUE_CONTROL_POINT_COL,
  RED_CONTROL_POINT_COL,
  BLUE_START_COLUMNS,
  RED_START_COLUMNS,
} from '../state/constants';
import { offsetToAxial, hexKey } from '../map/HexMath';
import { isPlacementAllowed } from '../map/TerrainSystem';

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
// Terrain Distribution — Land
// ---------------------------------------------------------------------------

interface TerrainWeight {
  terrain: TerrainType;
  threshold: number;
}

/**
 * Cumulative probability thresholds for land terrain.
 *   open 0–0.55 | high_terrain 0.55–0.75 | island 0.75–0.90 | storm 0.90–1.00
 */
const LAND_WEIGHTS: TerrainWeight[] = [
  { terrain: 'open', threshold: 0.55 },
  { terrain: 'high_terrain', threshold: 0.75 },
  { terrain: 'island', threshold: 0.90 },
  { terrain: 'storm', threshold: 1.00 },
];

function pickTerrain(rng: () => number, weights: TerrainWeight[]): TerrainType {
  const roll = rng();
  for (const entry of weights) {
    if (roll < entry.threshold) return entry.terrain;
  }
  return 'open'; // fallback (should never be reached)
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** True if the offset column belongs to a deployment zone. */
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
 * Generate a land map with the specified terrain distribution.
 *
 * @param seed  Optional PRNG seed.  When provided the map is fully
 *               deterministic; when omitted `Date.now()` is used so each
 *               call produces a different map.
 */
export function generateLandMap(seed?: number): MapState {
  const rng = mulberry32((seed ?? Date.now()) | 0);
  const centerRow = Math.floor(GRID_ROWS / 2);
  const tiles = new Map<string, HexTile>();

  // -----------------------------------------------------------------------
  // 1. Lay down terrain for every hex
  // -----------------------------------------------------------------------
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const hex: HexCoord = offsetToAxial(col, row);
      const key = hexKey(hex);
      const isCp = isControlPointPosition(col, row);
      const isDeploy = isDeploymentColumn(col);

      let terrain: TerrainType;
      if (isCp || isDeploy) {
        // Control points and deployment zones are always open
        terrain = 'open';
      } else {
        terrain = pickTerrain(rng, LAND_WEIGHTS);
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
  // 2. Assign control-point ownership
  // -----------------------------------------------------------------------
  const blueCp = offsetToAxial(BLUE_CONTROL_POINT_COL, centerRow);
  const redCp = offsetToAxial(RED_CONTROL_POINT_COL, centerRow);

  const blueTile = tiles.get(hexKey(blueCp));
  if (blueTile) {
    tiles.set(hexKey(blueCp), { ...blueTile, controlPointOwner: 0 });
  }

  const redTile = tiles.get(hexKey(redCp));
  if (redTile) {
    tiles.set(hexKey(redCp), { ...redTile, controlPointOwner: 1 });
  }

  // -----------------------------------------------------------------------
  // 3. Guarantee every deployment zone hex is placeable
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
    type: 'land',
  };
}
