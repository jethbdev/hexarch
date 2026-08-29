import { AxialCoord, OffsetCoord } from '../types/game';

export const HEX_RADIUS = 1.0;
export const HEX_WIDTH = 2 * HEX_RADIUS;
export const HEX_HEIGHT = Math.sqrt(3) * HEX_RADIUS;
export const GRID_COLS = 20;
export const GRID_ROWS = 14;

export interface CubeCoord {
  x: number;
  y: number;
  z: number;
}

// Convert Col/Row (odd-q flat top) to Axial (q, r)
export function colRowToAxial(col: number, row: number): AxialCoord {
  const q = col;
  const r = row - Math.floor((col - (col & 1)) / 2);
  return { q, r };
}

// Convert Axial (q, r) to Col/Row
export function axialToColRow(q: number, r: number): OffsetCoord {
  const col = q;
  const row = r + Math.floor((q - (q & 1)) / 2);
  return { col, row };
}

export function axialToKey(q: number, r: number): string {
  return `${q},${r}`;
}

export function keyToAxial(key: string): AxialCoord {
  const [q, r] = key.split(',').map(Number);
  return { q, r };
}

export function axialToCube(axial: AxialCoord): CubeCoord {
  const x = axial.q;
  const z = axial.r;
  const y = -x - z;
  return { x, y, z };
}

export function cubeToAxial(cube: CubeCoord): AxialCoord {
  return { q: cube.x, r: cube.z };
}

export function roundCube(frac: { x: number; y: number; z: number }): CubeCoord {
  let rx = Math.round(frac.x);
  let ry = Math.round(frac.y);
  let rz = Math.round(frac.z);

  const xDiff = Math.abs(rx - frac.x);
  const yDiff = Math.abs(ry - frac.y);
  const zDiff = Math.abs(rz - frac.z);

  if (xDiff > yDiff && xDiff > zDiff) {
    rx = -ry - rz;
  } else if (yDiff > zDiff) {
    ry = -rx - rz;
  } else {
    rz = -rx - ry;
  }

  return { x: rx, y: ry, z: rz };
}

// World position centered around (0, 0, 0)
export function axialToWorld(q: number, r: number): { x: number; y: number; z: number } {
  const { col, row } = axialToColRow(q, r);
  const x = col * 1.5 * HEX_RADIUS;
  const z = (row * HEX_HEIGHT + (col & 1 ? HEX_HEIGHT / 2 : 0));

  // Center the grid
  const centerX = ((GRID_COLS - 1) * 1.5 * HEX_RADIUS) / 2;
  const centerZ = ((GRID_ROWS - 1) * HEX_HEIGHT + HEX_HEIGHT / 4) / 2;

  return {
    x: x - centerX,
    y: 0,
    z: z - centerZ,
  };
}

// Convert 3D world plane coordinates (x, z) to Axial (q, r) with exact cube rounding
export function worldToAxial(worldX: number, worldZ: number): AxialCoord {
  const centerX = ((GRID_COLS - 1) * 1.5 * HEX_RADIUS) / 2;
  const centerZ = ((GRID_ROWS - 1) * HEX_HEIGHT + HEX_HEIGHT / 4) / 2;

  const px = worldX + centerX;
  const pz = worldZ + centerZ;

  // Invert flat-top hex coordinate calculations
  const qFrac = (2 / 3 * px) / HEX_RADIUS;
  const rFrac = ((-1 / 3 * px) + (Math.sqrt(3) / 3 * pz)) / HEX_RADIUS;
  const yFrac = -qFrac - rFrac;

  const cube = roundCube({ x: qFrac, y: yFrac, z: rFrac });
  return cubeToAxial(cube);
}

export function hexDistance(a: AxialCoord, b: AxialCoord): number {
  return (Math.abs(a.q - b.q) + Math.abs(a.q + a.r - b.q - b.r) + Math.abs(a.r - b.r)) / 2;
}

// 6 Axial directions in flat top grid
export const AXIAL_DIRECTIONS: AxialCoord[] = [
  { q: 1, r: 0 },
  { q: 1, r: -1 },
  { q: 0, r: -1 },
  { q: -1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

export function getHexNeighbors(coord: AxialCoord): AxialCoord[] {
  return AXIAL_DIRECTIONS.map((dir) => ({
    q: coord.q + dir.q,
    r: coord.r + dir.r,
  }));
}

export function isCoordInGrid(coord: AxialCoord): boolean {
  const { col, row } = axialToColRow(coord.q, coord.r);
  return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
}

// Linear interpolation between cube coords
function cubeLerp(a: CubeCoord, b: CubeCoord, t: number): { x: number; y: number; z: number } {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    z: a.z + (b.z - a.z) * t,
  };
}

// Trace Bresenham Hex Ray
export function getHexLine(a: AxialCoord, b: AxialCoord): AxialCoord[] {
  const N = hexDistance(a, b);
  if (N === 0) return [a];

  const aCube = axialToCube(a);
  const bCube = axialToCube(b);

  // Add small epsilon to avoid boundary ambiguity
  const aCubeNudge = { x: aCube.x + 1e-6, y: aCube.y + 1e-6, z: aCube.z - 2e-6 };
  const bCubeNudge = { x: bCube.x + 1e-6, y: bCube.y + 1e-6, z: bCube.z - 2e-6 };

  const results: AxialCoord[] = [];
  const step = 1.0 / Math.max(N, 1);

  for (let i = 0; i <= N; i++) {
    const t = step * i;
    const cube = roundCube(cubeLerp(aCubeNudge, bCubeNudge, t));
    results.push(cubeToAxial(cube));
  }

  return results;
}

// Get all hexes within radius
export function getHexesInRange(center: AxialCoord, radius: number): AxialCoord[] {
  const results: AxialCoord[] = [];
  for (let q = -radius; q <= radius; q++) {
    const r1 = Math.max(-radius, -q - radius);
    const r2 = Math.min(radius, -q + radius);
    for (let r = r1; r <= r2; r++) {
      const coord = { q: center.q + q, r: center.r + r };
      if (isCoordInGrid(coord)) {
        results.push(coord);
      }
    }
  }
  return results;
}

// East neighbor in offset/flat-top coordinate
// Current pushes +1 hex east: in flat-top col coordinates, col+1 at same height
export function getEastNeighbor(coord: AxialCoord): AxialCoord | null {
  const { col, row } = axialToColRow(coord.q, coord.r);
  const nextCol = col + 1;
  const nextRow = row;
  if (nextCol >= GRID_COLS) return null;
  const nextAxial = colRowToAxial(nextCol, nextRow);
  return isCoordInGrid(nextAxial) ? nextAxial : null;
}

// Find shortest valid hex path (BFS) between two coordinates
export function findHexPath(
  start: AxialCoord,
  goal: AxialCoord,
  isBlocked?: (coord: AxialCoord) => boolean
): AxialCoord[] {
  if (start.q === goal.q && start.r === goal.r) return [start];

  const queue: { coord: AxialCoord; path: AxialCoord[] }[] = [
    { coord: start, path: [start] },
  ];
  const visited = new Set<string>();
  visited.add(axialToKey(start.q, start.r));

  while (queue.length > 0) {
    const { coord, path } = queue.shift()!;
    if (coord.q === goal.q && coord.r === goal.r) {
      return path;
    }

    const neighbors = getHexNeighbors(coord);
    for (const n of neighbors) {
      if (!isCoordInGrid(n)) continue;
      const key = axialToKey(n.q, n.r);
      if (visited.has(key)) continue;

      if (isBlocked && isBlocked(n) && !(n.q === goal.q && n.r === goal.r)) {
        continue;
      }

      visited.add(key);
      queue.push({ coord: n, path: [...path, n] });
    }
  }

  // Fallback to straight line if BFS blocked
  return getHexLine(start, goal);
}
