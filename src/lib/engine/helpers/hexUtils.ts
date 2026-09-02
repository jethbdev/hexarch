/**
 * hexUtils.ts — Shared hex utility functions.
 *
 * Provides higher-level hex helpers that build on the pure math in HexMath.ts.
 * Includes direction lookups, set operations, coordinate validation, and
 * common patterns used throughout the engine (movement, combat, vision).
 */

import type { HexCoord, HexTile, MapState } from '../state/types';
import {
	hexKey,
	hexDistance,
	hexNeighbors,
	hexEquals,
	isInBounds,
	hexesInRangeInBounds,
	hasLineOfSight,
	offsetToAxial,
	axialToOffset,
	allHexes
} from '../map/HexMath';
import {
	GRID_COLS,
	GRID_ROWS,
	TERRAIN_BLOCKS_MOVEMENT,
	TERRAIN_BLOCKS_VISION,
	BLUE_START_COLUMNS,
	RED_START_COLUMNS
} from '../state/constants';

// Re-export HexMath functions not imported locally, so consumers can
// import them from hexUtils instead of reaching directly into HexMath.
export { parseHexKey, hexAdd, hexSub, hexesInRange, hexLine } from '../map/HexMath';

// ---------------------------------------------------------------------------
// Direction Constants
// ---------------------------------------------------------------------------

/** The six axial hex directions with human-readable names. */
export const HEX_DIRECTIONS = [
	{ name: 'E', hex: { q: 1, r: 0 } },
	{ name: 'NE', hex: { q: 1, r: -1 } },
	{ name: 'NW', hex: { q: 0, r: -1 } },
	{ name: 'W', hex: { q: -1, r: 0 } },
	{ name: 'SW', hex: { q: -1, r: 1 } },
	{ name: 'SE', hex: { q: 0, r: 1 } }
] as const;

/** Map from direction name to HexCoord delta. */
export const DIRECTION_MAP: Record<string, HexCoord> = Object.fromEntries(
	HEX_DIRECTIONS.map((d) => [d.name, d.hex])
);

/** Get the name of a direction given a delta, or null if not a cardinal direction. */
export function getDirectionName(delta: HexCoord): string | null {
	for (const d of HEX_DIRECTIONS) {
		if (d.hex.q === delta.q && d.hex.r === delta.r) return d.name;
	}
	return null;
}

/** Get the opposite direction name. */
export function oppositeDirection(name: string): string {
	const opposites: Record<string, string> = {
		E: 'W',
		NE: 'SW',
		NW: 'SE',
		W: 'E',
		SW: 'NE',
		SE: 'NW'
	};
	return opposites[name] ?? name;
}

// ---------------------------------------------------------------------------
// Hex Set Operations
// ---------------------------------------------------------------------------

/** Create a Set<string> from an array of HexCoord. */
export function hexSetFromCoords(hexes: HexCoord[]): Set<string> {
	return new Set(hexes.map((h) => hexKey(h)));
}

/** Check if a Set of hex keys contains a given hex coordinate. */
export function hexSetContains(set: Set<string>, hex: HexCoord): boolean {
	return set.has(hexKey(hex));
}

/** Add a hex coordinate to a Set of hex keys (mutates in place). */
export function hexSetAdd(set: Set<string>, hex: HexCoord): void {
	set.add(hexKey(hex));
}

/** Remove a hex coordinate from a Set of hex keys (mutates in place). */
export function hexSetDelete(set: Set<string>, hex: HexCoord): boolean {
	return set.delete(hexKey(hex));
}

/** Compute the union of two hex sets. */
export function hexSetUnion(a: Set<string>, b: Set<string>): Set<string> {
	return new Set([...a, ...b]);
}

/** Compute the intersection of two hex sets. */
export function hexSetIntersection(a: Set<string>, b: Set<string>): Set<string> {
	const result = new Set<string>();
	for (const key of a) {
		if (b.has(key)) result.add(key);
	}
	return result;
}

/** Compute the difference (a - b) of two hex sets. */
export function hexSetDifference(a: Set<string>, b: Set<string>): Set<string> {
	const result = new Set<string>();
	for (const key of a) {
		if (!b.has(key)) result.add(key);
	}
	return result;
}

// ---------------------------------------------------------------------------
// Map Tile Access
// ---------------------------------------------------------------------------

/** Get a tile from the map, or undefined if out of bounds. */
export function getTile(map: MapState, hex: HexCoord): HexTile | undefined {
	return map.tiles.get(hexKey(hex));
}

/** Get a tile from the map, throwing if not found. */
export function getTileOrThrow(map: MapState, hex: HexCoord): HexTile {
	const tile = map.tiles.get(hexKey(hex));
	if (!tile) throw new Error(`Tile not found at ${hexKey(hex)}`);
	return tile;
}

/** Check if a hex exists in the map. */
export function tileExists(map: MapState, hex: HexCoord): boolean {
	return map.tiles.has(hexKey(hex));
}

/** Get the terrain type at a hex, defaulting to 'open' if not found. */
export function getTerrainAt(map: MapState, hex: HexCoord): string {
	const tile = map.tiles.get(hexKey(hex));
	return tile?.terrain ?? 'open';
}

// ---------------------------------------------------------------------------
// Terrain Checks
// ---------------------------------------------------------------------------

/** Check if a hex blocks movement (unpassable terrain or occupied by enemy). */
export function isTerrainBlocked(map: MapState, hex: HexCoord): boolean {
	const tile = map.tiles.get(hexKey(hex));
	if (!tile) return true; // Out of bounds = blocked
	return TERRAIN_BLOCKS_MOVEMENT[tile.terrain] ?? false;
}

/** Check if a hex blocks line of sight. */
export function isTerrainBlockingVision(map: MapState, hex: HexCoord): boolean {
	const tile = map.tiles.get(hexKey(hex));
	if (!tile) return true;
	return TERRAIN_BLOCKS_VISION[tile.terrain] ?? false;
}

/** Check if a hex is a valid placement tile (not blocked for deployment). */
export function isPlacementBlocked(map: MapState, hex: HexCoord): boolean {
	const tile = map.tiles.get(hexKey(hex));
	if (!tile) return true;
	// Storm and island tiles block placement
	if (tile.terrain === 'island' || tile.terrain === 'storm') return true;
	return false;
}

// ---------------------------------------------------------------------------
// Line of Sight Helpers
// ---------------------------------------------------------------------------

/**
 * Check line of sight between two hexes using the map's terrain data.
 * Returns true if vision is clear (no blocking terrain in between).
 */
export function hasClearLOS(map: MapState, from: HexCoord, to: HexCoord): boolean {
	return hasLineOfSight(from, to, (hex) => isTerrainBlockingVision(map, hex));
}

/**
 * Get all hexes that are within range AND have clear line of sight from origin.
 */
export function hexesWithLOS(map: MapState, origin: HexCoord, range: number): HexCoord[] {
	const candidates = hexesInRangeInBounds(origin, range);
	return candidates.filter((h) => !hexEquals(h, origin) && hasClearLOS(map, origin, h));
}

// ---------------------------------------------------------------------------
// Adjacency Checks
// ---------------------------------------------------------------------------

/** Check if two hexes are adjacent (distance = 1). */
export function isAdjacent(a: HexCoord, b: HexCoord): boolean {
	return hexDistance(a, b) === 1;
}

/** Check if hex b is within N steps of hex a. */
export function isWithinRange(a: HexCoord, b: HexCoord, range: number): boolean {
	return hexDistance(a, b) <= range;
}

/** Get all hexes adjacent to a given hex that are in bounds and passable. */
export function passableNeighbors(map: MapState, hex: HexCoord): HexCoord[] {
	return hexNeighbors(hex).filter(
		(n) => isInBounds(n, map.cols, map.rows) && !isTerrainBlocked(map, n)
	);
}

// ---------------------------------------------------------------------------
// Sorting & Comparison
// ---------------------------------------------------------------------------

/** Sort hex coordinates by row then column (for consistent rendering order). */
export function sortHexes(hexes: HexCoord[]): HexCoord[] {
	return [...hexes].sort((a, b) => {
		if (a.r !== b.r) return a.r - b.r;
		return a.q - b.q;
	});
}

/** Convert an axial hex to a human-readable label like "A1", "B3", etc. */
export function hexToLabel(hex: HexCoord): string {
	const offset = axialToOffset(hex.q, hex.r);
	const colLetter = String.fromCharCode(65 + offset.col);
	const rowNumber = offset.row + 1;
	return `${colLetter}${rowNumber}`;
}

/** Parse a human-readable label like "A1" back to axial coordinates. */
export function labelToHex(
	label: string,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord | null {
	if (!label || label.length < 2) return null;
	const colLetter = label[0].toUpperCase();
	const rowNumber = parseInt(label.slice(1), 10);
	if (isNaN(rowNumber)) return null;

	const col = colLetter.charCodeAt(0) - 65;
	const row = rowNumber - 1;

	if (col < 0 || col >= cols || row < 0 || row >= rows) return null;

	return offsetToAxial(col, row);
}

// ---------------------------------------------------------------------------
// Hex Grid Iteration
// ---------------------------------------------------------------------------

/** Iterate over all hexes in the grid, calling a function for each. */
export function forEachHex(
	cols: number,
	rows: number,
	callback: (hex: HexCoord, col: number, row: number) => void
): void {
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const hex = offsetToAxial(col, row);
			callback(hex, col, row);
		}
	}
}

/** Map over all hexes in the grid, returning a new array. */
export function mapHexes<T>(
	cols: number,
	rows: number,
	fn: (hex: HexCoord, col: number, row: number) => T
): T[] {
	const results: T[] = [];
	forEachHex(cols, rows, (hex, col, row) => {
		results.push(fn(hex, col, row));
	});
	return results;
}

// ---------------------------------------------------------------------------
// Hex Grid Edge Detection
// ---------------------------------------------------------------------------

/** Check if a hex is on the edge of the grid (has fewer than 6 in-bounds neighbors). */
export function isEdgeHex(
	hex: HexCoord,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): boolean {
	const neighbors = hexNeighbors(hex);
	return neighbors.some((n) => !isInBounds(n, cols, rows));
}

/** Get all edge hexes of the grid. */
export function edgeHexes(cols: number = GRID_COLS, rows: number = GRID_ROWS): HexCoord[] {
	return allHexes(cols, rows).filter((h) => isEdgeHex(h, cols, rows));
}

/** Get all hexes on a specific column (useful for control points). */
export function columnHexes(col: number, rows: number = GRID_ROWS): HexCoord[] {
	const result: HexCoord[] = [];
	for (let row = 0; row < rows; row++) {
		result.push(offsetToAxial(col, row));
	}
	return result;
}

/** Get all hexes on a specific row. */
export function rowHexes(row: number, cols: number = GRID_COLS): HexCoord[] {
	const result: HexCoord[] = [];
	for (let col = 0; col < cols; col++) {
		result.push(offsetToAxial(col, row));
	}
	return result;
}

// ---------------------------------------------------------------------------
// Mirror / Symmetry
// ---------------------------------------------------------------------------

/**
 * Mirror a hex coordinate horizontally across the center column.
 * Useful for setting up symmetric starting positions.
 */
export function mirrorHex(hex: HexCoord, cols: number = GRID_COLS): HexCoord {
	const offset = axialToOffset(hex.q, hex.r);
	const mirroredCol = cols - 1 - offset.col;
	return offsetToAxial(mirroredCol, offset.row);
}

/**
 * Mirror a set of hex coordinates horizontally across the center column.
 */
export function mirrorHexes(hexes: HexCoord[], cols: number = GRID_COLS): HexCoord[] {
	return hexes.map((h) => mirrorHex(h, cols));
}

// ---------------------------------------------------------------------------
// Zone Helpers
// ---------------------------------------------------------------------------

/** Column ranges for deployment zones (same as {@link BLUE_START_COLUMNS} / {@link RED_START_COLUMNS}). */
export const BLUE_DEPLOYMENT_COLS = BLUE_START_COLUMNS;
export const RED_DEPLOYMENT_COLS = RED_START_COLUMNS;

export interface BaseTileCoord {
	row: number;
	col: number;
	band: 1 | 2 | 3 | 4 | 5;
	isShard?: boolean;
}

/**
 * Player 1 Base Tiles (exact coordinates)
 */
export const P1_BASE_TILES: BaseTileCoord[] = [
	// r12 c1-5
	{ row: 12, col: 1, band: 1 },
	{ row: 12, col: 2, band: 2, isShard: true },
	{ row: 12, col: 3, band: 3 },
	{ row: 12, col: 4, band: 4 },
	{ row: 12, col: 5, band: 5 },
	// r11 c0-4
	{ row: 11, col: 0, band: 1 },
	{ row: 11, col: 1, band: 2 },
	{ row: 11, col: 2, band: 3 },
	{ row: 11, col: 3, band: 4, isShard: true },
	{ row: 11, col: 4, band: 5 },
	// r10 c0-4
	{ row: 10, col: 0, band: 1 },
	{ row: 10, col: 1, band: 2 },
	{ row: 10, col: 2, band: 3 },
	{ row: 10, col: 3, band: 4 },
	{ row: 10, col: 4, band: 5 },
	// r9 c0-3
	{ row: 9, col: 0, band: 2 },
	{ row: 9, col: 1, band: 3, isShard: true },
	{ row: 9, col: 2, band: 4 },
	{ row: 9, col: 3, band: 5 },
	// r8 c0-3
	{ row: 8, col: 0, band: 2 },
	{ row: 8, col: 1, band: 3 },
	{ row: 8, col: 2, band: 4 },
	{ row: 8, col: 3, band: 5 },
	// r7 c0-2
	{ row: 7, col: 0, band: 3, isShard: true },
	{ row: 7, col: 1, band: 4 },
	{ row: 7, col: 2, band: 5 },
	// r6 c0-2
	{ row: 6, col: 0, band: 3 },
	{ row: 6, col: 1, band: 4 },
	{ row: 6, col: 2, band: 5 },
	// r5 c0-1
	{ row: 5, col: 0, band: 4 },
	{ row: 5, col: 1, band: 5, isShard: true },
	// r4 c0-1
	{ row: 4, col: 0, band: 4 },
	{ row: 4, col: 1, band: 5 },
	// r3 c0
	{ row: 3, col: 0, band: 5 },
	// r2 c0
	{ row: 2, col: 0, band: 5 }
];

/**
 * Player 2 Base Tiles (exact coordinates)
 */
export const P2_BASE_TILES: BaseTileCoord[] = [
	// r10 c17
	{ row: 10, col: 17, band: 5 },
	// r9 c16
	{ row: 9, col: 16, band: 5 },
	// r8 c16-17
	{ row: 8, col: 16, band: 5 },
	{ row: 8, col: 17, band: 4 },
	// r7 c15-16
	{ row: 7, col: 15, band: 5 },
	{ row: 7, col: 16, band: 4, isShard: true },

	// r6 c15-17
	{ row: 6, col: 15, band: 5 },
	{ row: 6, col: 16, band: 4 },
	{ row: 6, col: 17, band: 3 },
	// r5 c14-16
	{ row: 5, col: 14, band: 5, isShard: true },
	{ row: 5, col: 15, band: 4 },
	{ row: 5, col: 16, band: 3 },
	// r4 c14-17
	{ row: 4, col: 14, band: 5 },
	{ row: 4, col: 15, band: 4 },
	{ row: 4, col: 16, band: 3 },
	{ row: 4, col: 17, band: 2 },
	// r3 c13-16
	{ row: 3, col: 13, band: 5 },
	{ row: 3, col: 14, band: 4, isShard: true },
	{ row: 3, col: 15, band: 3 },
	{ row: 3, col: 16, band: 2 },
	// r2 c13-17
	{ row: 2, col: 13, band: 5 },
	{ row: 2, col: 14, band: 4 },
	{ row: 2, col: 15, band: 3 },
	{ row: 2, col: 16, band: 2 },
	{ row: 2, col: 17, band: 1 },
	// r1 c12-16
	{ row: 1, col: 12, band: 5, isShard: true },
	{ row: 1, col: 13, band: 4 },
	{ row: 1, col: 14, band: 3 },
	{ row: 1, col: 15, band: 2 },
	{ row: 1, col: 16, band: 1 },
	// r0 c12-16
	{ row: 0, col: 12, band: 5 },
	{ row: 0, col: 13, band: 4 },
	{ row: 0, col: 14, band: 3 },
	{ row: 0, col: 15, band: 2, isShard: true },
	{ row: 0, col: 16, band: 1 }
];



const p1BaseLookup = new Map<string, { band: number; isShard: boolean }>();
P1_BASE_TILES.forEach((t) => p1BaseLookup.set(`${t.row}_${t.col}`, { band: t.band, isShard: !!t.isShard }));

const p2BaseLookup = new Map<string, { band: number; isShard: boolean }>();
P2_BASE_TILES.forEach((t) => p2BaseLookup.set(`${t.row}_${t.col}`, { band: t.band, isShard: !!t.isShard }));

export function isP1BaseTile(row: number, col: number): boolean {
	return p1BaseLookup.has(`${row}_${col}`);
}

export function isP1DeployableTile(row: number, col: number): boolean {
	const info = p1BaseLookup.get(`${row}_${col}`);
	return !!info && !info.isShard;
}

export function isP2BaseTile(row: number, col: number): boolean {
	return p2BaseLookup.has(`${row}_${col}`);
}

export function isP2DeployableTile(row: number, col: number): boolean {
	const info = p2BaseLookup.get(`${row}_${col}`);
	return !!info && !info.isShard;
}

/** Check if a hex is in the blue deployment zone (left side). */
export function isBlueDeploymentZone(hex: HexCoord): boolean {
	const offset = axialToOffset(hex.q, hex.r);
	return isP1DeployableTile(offset.row, offset.col);
}

/** Check if a hex is in the red deployment zone (right side). */
export function isRedDeploymentZone(hex: HexCoord): boolean {
	const offset = axialToOffset(hex.q, hex.r);
	return isP2DeployableTile(offset.row, offset.col);
}

/** Get all deployment hexes for a given player (0 = blue, 1 = red). */
export function deploymentHexes(playerId: number): HexCoord[] {
	const tiles = playerId === 0 ? P1_BASE_TILES : P2_BASE_TILES;
	return tiles.filter((t) => !t.isShard).map((t) => offsetToAxial(t.col, t.row));
}

/** Deployment band used for setup / `DEPLOY_UNIT` (offset columns from {@link axialToOffset}). */
export function isInPlayerDeploymentZone(hex: HexCoord, playerId: number): boolean {
	if (!isInBounds(hex)) return false;
	const { col, row } = axialToOffset(hex.q, hex.r);
	return playerId === 0 ? isP1DeployableTile(row, col) : isP2DeployableTile(row, col);
}


// ---------------------------------------------------------------------------
// Coordinate Clamping
// ---------------------------------------------------------------------------

/** Clamp a hex coordinate to the nearest in-bounds hex. */
export function clampToGrid(
	hex: HexCoord,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord {
	if (isInBounds(hex, cols, rows)) return hex;

	// Find the nearest in-bounds hex
	let best: HexCoord = { q: 0, r: 0 };
	let bestDist = Infinity;

	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const candidate = offsetToAxial(col, row);
			const dist = hexDistance(hex, candidate);
			if (dist < bestDist) {
				bestDist = dist;
				best = candidate;
			}
		}
	}

	return best;
}
