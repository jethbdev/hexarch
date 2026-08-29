import { HexTile, TerrainType } from '../types/game';
import { GRID_COLS, GRID_ROWS, colRowToAxial } from '../game/hexMath';

// Build the hand-authored 20x14 mirrored tactical map
export function createStaticMap(): Map<string, HexTile> {
  const map = new Map<string, HexTile>();

  // Half-map definition for cols 0..9 (10 cols, rows 0..13)
  // Terrain types:
  // . = OPEN
  // I = ISLAND (blocks move, blocks LOS)
  // H = HIGH_TERRAIN (blocks move, blocks LOS, rocky ridge)
  // S = STORM (blocks move, LOS passes through)
  // C = CURRENT (passable, pushes East)
  const leftHalfPattern: string[] = [
    // Row 0
    '. . . . .  . . I . .',
    // Row 1
    '. . . I .  . . . . H',
    // Row 2
    '. . . . .  C C . I .',
    // Row 3
    '. I . . .  . . . . S',
    // Row 4
    '. . . . I  . H . . .',
    // Row 5
    '. . . . .  . . . S .',
    // Row 6 (Control Point at Col 1)
    '. . . . .  C C . . I',
    // Row 7 (Control Point mirror row)
    '. . . . .  C C . . I',
    // Row 8
    '. . . . .  . . . S .',
    // Row 9
    '. . . . I  . H . . .',
    // Row 10
    '. I . . .  . . . . S',
    // Row 11
    '. . . . .  C C . I .',
    // Row 12
    '. . . I .  . . . . H',
    // Row 13
    '. . . . .  . . I . .',
  ];

  // Parse pattern into 2D terrain grid
  const rawTerrain: TerrainType[][] = Array.from({ length: GRID_ROWS }, () =>
    Array(GRID_COLS).fill('OPEN')
  );

  for (let r = 0; r < GRID_ROWS; r++) {
    const rowStr = leftHalfPattern[r].replace(/\s+/g, '');
    for (let c = 0; c < 10; c++) {
      const char = rowStr[c] || '.';
      let terrain: TerrainType = 'OPEN';
      if (char === 'I') terrain = 'ISLAND';
      else if (char === 'H') terrain = 'HIGH_TERRAIN';
      else if (char === 'S') terrain = 'STORM';
      else if (char === 'C') terrain = 'CURRENT';

      rawTerrain[r][c] = terrain;

      // Mirrored across midline: col mirrors 19 - col
      const mirrorCol = GRID_COLS - 1 - c;
      // In mirror, currents push towards center or maintain tactical direction
      // Let's set terrain symmetrical
      rawTerrain[r][mirrorCol] = terrain;
    }
  }

  // Anchor Control Points:
  // Blue CP at Col 1, Row 6 & 7 (Anchor at Col 1, Row 6)
  // Red CP at Col 18, Row 6 & 7 (Anchor at Col 18, Row 6)
  const blueCpCol = 1;
  const blueCpRow = 6;
  const redCpCol = 18;
  const redCpRow = 6;

  // Build the HexTile map
  for (let col = 0; col < GRID_COLS; col++) {
    for (let row = 0; row < GRID_ROWS; row++) {
      const { q, r } = colRowToAxial(col, row);
      const key = `${q},${r}`;
      let terrain = rawTerrain[row][col];

      // Ensure Control Point tiles are OPEN water
      let isControlPoint: 0 | 1 | undefined = undefined;
      if (col === blueCpCol && row === blueCpRow) {
        terrain = 'OPEN';
        isControlPoint = 0;
      } else if (col === redCpCol && row === redCpRow) {
        terrain = 'OPEN';
        isControlPoint = 1;
      }

      map.set(key, {
        col,
        row,
        q,
        r,
        terrain,
        isControlPoint,
      });
    }
  }

  return map;
}

export const STATIC_MAP = createStaticMap();

export function getHexTile(q: number, r: number): HexTile | undefined {
  return STATIC_MAP.get(`${q},${r}`);
}

export function isDeploymentZone(col: number, player: 0 | 1): boolean {
  if (player === 0) {
    return col >= 0 && col <= 4;
  } else {
    return col >= 15 && col <= 19;
  }
}
