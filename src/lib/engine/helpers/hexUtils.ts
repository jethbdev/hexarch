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

/** Check if a hex is in the blue deployment zone (left side). */
export function isBlueDeploymentZone(hex: HexCoord): boolean {
	const offset = axialToOffset(hex.q, hex.r);
	return BLUE_DEPLOYMENT_COLS.includes(offset.col);
}

/** Check if a hex is in the red deployment zone (right side). */
export function isRedDeploymentZone(hex: HexCoord): boolean {
	const offset = axialToOffset(hex.q, hex.r);
	return RED_DEPLOYMENT_COLS.includes(offset.col);
}

/** Get all deployment hexes for a given player (0 = blue, 1 = red). */
export function deploymentHexes(playerId: number, rows: number = GRID_ROWS): HexCoord[] {
	const zoneCols = playerId === 0 ? BLUE_DEPLOYMENT_COLS : RED_DEPLOYMENT_COLS;
	const result: HexCoord[] = [];
	for (const col of zoneCols) {
		for (let row = 0; row < rows; row++) {
			result.push(offsetToAxial(col, row));
		}
	}
	return result;
}

/** Deployment band used for setup / `DEPLOY_UNIT` (offset columns from {@link axialToOffset}). */
export function isInPlayerDeploymentZone(hex: HexCoord, playerId: number): boolean {
	if (!isInBounds(hex)) return false;
	const { col, row } = axialToOffset(hex.q, hex.r);
	if (row < 0 || row >= GRID_ROWS) return false;
	const zoneCols = playerId === 0 ? BLUE_START_COLUMNS : RED_START_COLUMNS;
	return zoneCols.includes(col);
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
