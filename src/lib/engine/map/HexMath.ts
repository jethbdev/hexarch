/**
 * HexMath.ts — Pure hex coordinate math functions.
 *
 * Uses axial coordinates (q, r) for all game logic.
 * Provides conversion to/from screen pixel coordinates matching
 * the HTML prototype's pointy-top layout with odd-row offset.
 *
 * All functions are pure — no state, no side effects, no DOM.
 */

import type { HexCoord } from '../state/types';
import { HEX_RADIUS, GRID_COLS, GRID_ROWS } from '../state/constants';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Horizontal distance between hex centers in the same row (pointy-top). */
const SQRT3 = Math.sqrt(3);

/**
 * Axial steps for the six hex neighbors (pointy-top).
 * The edge from {@link hexCorners} vertex `i` to `(i + 1) % 6` borders the
 * neighbor at `center + AXIAL_HEX_NEIGHBOR_STEPS[(6 - i) % 6]` (see {@link hexRangeUnionOutlinePoints}).
 */
export const AXIAL_HEX_NEIGHBOR_STEPS: readonly HexCoord[] = [
	{ q: 1, r: 0 }, // E
	{ q: 1, r: -1 }, // NE
	{ q: 0, r: -1 }, // NW
	{ q: -1, r: 0 }, // W
	{ q: -1, r: 1 }, // SW
	{ q: 0, r: 1 } // SE
];

// ---------------------------------------------------------------------------
// Hex Key Helpers
// ---------------------------------------------------------------------------

/** Create a string key from axial coordinates for use in Maps/Sets. */
export function hexKey(q: number, r: number): string;
export function hexKey(hex: HexCoord): string;
export function hexKey(a: number | HexCoord, b?: number): string {
	if (typeof a === 'object') {
		return `${a.q},${a.r}`;
	}
	return `${a},${b!}`;
}

/** Parse a hex key string back into a HexCoord. */
export function parseHexKey(key: string): HexCoord {
	const parts = key.split(',');
	return { q: Number(parts[0]), r: Number(parts[1]) };
}

// ---------------------------------------------------------------------------
// Distance & Neighbors
// ---------------------------------------------------------------------------

/** Compute the axial hex distance between two hexes. */
export function hexDistance(a: HexCoord, b: HexCoord): number {
	const dq = a.q - b.q;
	const dr = a.r - b.r;
	return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(dq + dr));
}

/** Get all six neighbors of a hex (does NOT check bounds). */
export function hexNeighbors(hex: HexCoord): HexCoord[] {
	return AXIAL_HEX_NEIGHBOR_STEPS.map((d) => ({
		q: hex.q + d.q,
		r: hex.r + d.r
	}));
}

/** Get neighbors of a hex that are within the grid bounds. */
export function hexNeighborsInBounds(
	hex: HexCoord,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord[] {
	return hexNeighbors(hex).filter((h) => isInBounds(h, cols, rows));
}

/** Get all hexes within `range` (inclusive) of center, not checking bounds. */
export function hexesInRange(center: HexCoord, range: number): HexCoord[] {
	const results: HexCoord[] = [];
	for (let dq = -range; dq <= range; dq++) {
		const rMin = Math.max(-range, -dq - range);
		const rMax = Math.min(range, -dq + range);
		for (let dr = rMin; dr <= rMax; dr++) {
			results.push({ q: center.q + dq, r: center.r + dr });
		}
	}
	return results;
}

/** Get all hexes within `range` (inclusive) of center that are in bounds. */
export function hexesInRangeInBounds(
	center: HexCoord,
	range: number,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord[] {
	return hexesInRange(center, range).filter((h) => isInBounds(h, cols, rows));
}

// ---------------------------------------------------------------------------
// Bounds Checking
// ---------------------------------------------------------------------------

/**
 * Check whether an axial coordinate falls within the grid.
 *
 * The grid uses odd-row offset for rendering, so valid axial coordinates
 * depend on the row parity.
 */
export function isInBounds(
	hex: HexCoord,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): boolean {
	// Convert axial to offset to check bounds
	const offset = axialToOffset(hex.q, hex.r);
	return offset.col >= 0 && offset.col < cols && offset.row >= 0 && offset.row < rows;
}

// ---------------------------------------------------------------------------
// Offset ↔ Axial Conversion
// ---------------------------------------------------------------------------

/** Offset coordinate pair (col, row) used for rendering. */
export interface OffsetCoord {
	col: number;
	row: number;
}

/**
 * Convert odd-row offset coordinates to axial coordinates.
 *
 * In odd-row offset, odd rows are shifted right by half a hex width.
 * This matches the HTML prototype's layout.
 */
export function offsetToAxial(col: number, row: number): HexCoord {
	const q = col - Math.floor((row - (row & 1)) / 2);
	// Simpler (equivalent for non-negative row): q = col - (row >> 1) when row is even,
	// q = col - (row >> 1) when row is odd. But the formula above handles all cases.
	return { q, r: row };
}

/**
 * Convert axial coordinates to odd-row offset coordinates.
 */
export function axialToOffset(q: number, r: number): OffsetCoord {
	const col = q + Math.floor((r - (r & 1)) / 2);
	return { col, row: r };
}

// ---------------------------------------------------------------------------
// Screen Coordinate Conversion (matching HTML prototype)
// ---------------------------------------------------------------------------

/**
 * Convert axial hex coordinates to screen pixel coordinates.
 *
 * Matches the HTML prototype layout:
 * - Pointy-top hexes (vertices at top/bottom)
 * - Odd-row offset (odd rows shifted right)
 * - Horizontal spacing = sqrt(3) * hexRadius
 * - Vertical spacing = 1.5 * hexRadius
 */
export function hexToScreen(
	q: number,
	r: number,
	hexRadius: number = HEX_RADIUS
): { x: number; y: number } {
	const x = hexRadius * (SQRT3 * q + (SQRT3 / 2) * r);
	const y = hexRadius * (1.5 * r);
	return { x, y };
}

/**
 * Convert offset (col, row) coordinates to screen pixel coordinates.
 *
 * This matches the HTML prototype's hexCenter function exactly, including
 * the odd-row shift. Useful for rendering.
 */
export function offsetToScreen(
	col: number,
	row: number,
	hexRadius: number = HEX_RADIUS
): { x: number; y: number } {
	const w = SQRT3 * hexRadius;
	const x = col * w + (row & 1 ? w / 2 : 0);
	const y = row * hexRadius * 1.5;
	return { x, y };
}

/**
 * Convert screen pixel coordinates to axial hex coordinates.
 *
 * Uses fractional hex rounding for accurate click detection.
 */
export function screenToHex(x: number, y: number, hexRadius: number = HEX_RADIUS): HexCoord {
	// Convert from pixel to fractional axial
	const q = ((SQRT3 / 3) * x - (1 / 3) * y) / hexRadius;
	const r = ((2 / 3) * y) / hexRadius;
	return hexRound(q, r);
}

/**
 * Convert screen pixel coordinates to offset (col, row) coordinates.
 */
export function screenToOffset(x: number, y: number, hexRadius: number = HEX_RADIUS): OffsetCoord {
	const axial = screenToHex(x, y, hexRadius);
	return axialToOffset(axial.q, axial.r);
}

// ---------------------------------------------------------------------------
// Hex Corner Computation (for rendering polygons)
// ---------------------------------------------------------------------------

/**
 * Compute the six corners of a flat-top/pointy-top hex centered at (cx, cy).
 *
 * This matches the HTML prototype's hexCorners function exactly.
 * Uses angles starting at -30° with 60° increments.
 */
export function hexCorners(cx: number, cy: number, r: number): [number, number][] {
	const corners: [number, number][] = [];
	for (let i = 0; i < 6; i++) {
		const angle = (Math.PI / 180) * (60 * i - 30);
		corners.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
	}
	return corners;
}

/** Convert an array of corner points to an SVG points string. */
export function cornersToString(corners: [number, number][]): string {
	return corners.map((p) => p.join(',')).join(' ');
}

type Pt = [number, number];

/** Snap so shared corners from adjacent hexes merge (trig + float error otherwise breaks the walk). */
const OUTLINE_SNAP = 1e3;

function snapOutlinePt(p: Pt): Pt {
	return [Math.round(p[0] * OUTLINE_SNAP) / OUTLINE_SNAP, Math.round(p[1] * OUTLINE_SNAP) / OUTLINE_SNAP];
}

function outlinePtKey(p: Pt): string {
	const s = snapOutlinePt(p);
	return `${s[0]},${s[1]}`;
}

/** Chain undirected boundary segments into one closed vertex ring (CCW order not guaranteed). */
function orderBoundaryPolygon(segments: [Pt, Pt][]): Pt[] {
	if (segments.length === 0) return [];

	const snappedSegs: [Pt, Pt][] = segments.map(([a, b]) => [snapOutlinePt(a), snapOutlinePt(b)]);

	const adj = new Map<string, Pt[]>();
	for (const [a, b] of snappedSegs) {
		const ka = outlinePtKey(a);
		const kb = outlinePtKey(b);
		if (!adj.has(ka)) adj.set(ka, []);
		if (!adj.has(kb)) adj.set(kb, []);
		adj.get(ka)!.push(b);
		adj.get(kb)!.push(a);
	}

	const start = snappedSegs[0][0];
	const poly: Pt[] = [start];
	let prev = start;
	let curr: Pt = snappedSegs[0][1];
	poly.push(curr);

	const maxSteps = Math.max(snappedSegs.length * 3, 128);
	for (let step = 0; step < maxSteps; step++) {
		if (outlinePtKey(curr) === outlinePtKey(start) && step > 0) break;
		const nexts = adj.get(outlinePtKey(curr)) ?? [];
		const nx = nexts.find((p) => outlinePtKey(p) !== outlinePtKey(prev));
		if (!nx) break;
		prev = curr;
		curr = nx;
		poly.push(curr);
	}
	return poly;
}

export interface HexAxialClipBounds {
	/** Inclusive min q */
	minQ: number;
	/** Inclusive min r */
	minR: number;
	/** Exclusive max q */
	maxQExclusive: number;
	/** Exclusive max r */
	maxRExclusive: number;
}

/**
 * Outer boundary of the union of all hex tiles within `range` of `center`,
 * clipped to hexes that fall inside `clip` (when provided).
 *
 * Vertices follow the true tile outline (many edges for R≥2), not a single
 * scaled regular hexagon.
 */
export function hexRangeUnionOutlinePoints(
	center: HexCoord,
	range: number,
	hexRadius: number,
	clip?: HexAxialClipBounds
): Pt[] {
	const inRange = hexesInRange(center, range);
	const inside = new Set(
		(clip
			? inRange.filter(
					(h) =>
						h.q >= clip.minQ &&
						h.q < clip.maxQExclusive &&
						h.r >= clip.minR &&
						h.r < clip.maxRExclusive
				)
			: inRange
		).map((h) => hexKey(h))
	);

	const segments: [Pt, Pt][] = [];
	for (const key of inside) {
		const H = parseHexKey(key);
		const { x, y } = hexToScreen(H.q, H.r, hexRadius);
		const corners = hexCorners(x, y, hexRadius);
		for (let i = 0; i < 6; i++) {
			// Edge corner i → (i+1) borders the axial neighbor at index (6-i)%6, not i
			// (hexCorners start at -30°; AXIAL_HEX_NEIGHBOR_STEPS[0] is +q / east).
			const step = AXIAL_HEX_NEIGHBOR_STEPS[(6 - i) % 6];
			const N = { q: H.q + step.q, r: H.r + step.r };
			if (!inside.has(hexKey(N))) {
				segments.push([corners[i], corners[(i + 1) % 6]]);
			}
		}
	}

	return orderBoundaryPolygon(segments);
}

/** SVG `points="..."` string for {@link hexRangeUnionOutlinePoints}. */
export function hexRangeUnionOutlinePointsString(
	center: HexCoord,
	range: number,
	hexRadius: number,
	clip?: HexAxialClipBounds
): string {
	const pts = hexRangeUnionOutlinePoints(center, range, hexRadius, clip);
	return cornersToString(pts);
}

/**
 * For reaction previews: pick a hex **outside** `weaponRange` of `ally` that lies
 * most “ahead” of `enemyEnd` (from the ally), constrained to the clip rectangle.
 * Falls back to `enemyEnd` if none found.
 */
export function reactionApproachStartHex(
	ally: HexCoord,
	enemyEnd: HexCoord,
	weaponRange: number,
	hexRadius: number,
	clip: HexAxialClipBounds
): HexCoord {
	const c0 = hexToScreen(ally.q, ally.r, hexRadius);
	const c1 = hexToScreen(enemyEnd.q, enemyEnd.r, hexRadius);
	const vx = c1.x - c0.x;
	const vy = c1.y - c0.y;
	const vlen = Math.hypot(vx, vy) || 1;

	let best: HexCoord | null = null;
	let bestDot = -2;
	for (let q = clip.minQ; q < clip.maxQExclusive; q++) {
		for (let r = clip.minR; r < clip.maxRExclusive; r++) {
			const h = { q, r };
			if (hexDistance(ally, h) <= weaponRange) continue;
			const p = hexToScreen(q, r, hexRadius);
			const wx = p.x - c0.x;
			const wy = p.y - c0.y;
			const wlen = Math.hypot(wx, wy) || 1;
			const dot = (wx * vx + wy * vy) / (wlen * vlen);
			if (dot > bestDot) {
				bestDot = dot;
				best = h;
			}
		}
	}
	return best ?? enemyEnd;
}

// ---------------------------------------------------------------------------
// Hex Rounding
// ---------------------------------------------------------------------------

/**
 * Round fractional axial coordinates to the nearest integer hex.
 *
 * Uses cube-coordinate rounding for accuracy.
 */
export function hexRound(fq: number, fr: number): HexCoord {
	let rq = Math.round(fq);
	let rr = Math.round(fr);

	const dq = Math.abs(rq - fq);
	const dr = Math.abs(rr - fr);
	const ds = Math.abs(-fq - fr - (-rq - rr));

	if (dq > dr && dq > ds) {
		rq = -rr - (-rq - rr);
	} else if (dr > ds) {
		rr = -rq - (-rq - rr);
	}

	return { q: rq, r: rr };
}

// ---------------------------------------------------------------------------
// Line Drawing (for line-of-sight)
// ---------------------------------------------------------------------------

/**
 * Draw a line of hexes from `from` to `to` (inclusive of both endpoints).
 *
 * Uses the hex line-drawing algorithm (supercover variant that includes
 * all hexes the line passes through).
 */
export function hexLine(from: HexCoord, to: HexCoord): HexCoord[] {
	const distance = hexDistance(from, to);
	if (distance === 0) return [{ q: from.q, r: from.r }];

	const results: HexCoord[] = [];
	const nudge = 1e-6; // Small offset to break ties consistently

	for (let i = 0; i <= distance; i++) {
		const t = distance === 0 ? 0 : i / distance;
		// Nudge slightly toward the target to handle edge cases
		const fq = from.q + (to.q - from.q) * t + nudge * (to.q - from.q);
		const fr = from.r + (to.r - from.r) * t + nudge * (to.r - from.r);
		const rounded = hexRound(fq, fr);
		// Avoid duplicates
		if (
			results.length === 0 ||
			results[results.length - 1].q !== rounded.q ||
			results[results.length - 1].r !== rounded.r
		) {
			results.push(rounded);
		}
	}

	return results;
}

// ---------------------------------------------------------------------------
// Line-of-Sight Check
// ---------------------------------------------------------------------------

/**
 * Check whether there is a clear line of sight from hex `from` to hex `to`.
 *
 * Traces a hex line and checks each intermediate hex. If any hex
 * has blocking terrain (island or high_terrain), the line of sight
 * is blocked.
 *
 * @param from - Source hex
 * @param to - Target hex
 * @param terrainBlocked - A function that returns true if a hex blocks vision
 * @returns true if line of sight is clear, false if blocked
 */
export function hasLineOfSight(
	from: HexCoord,
	to: HexCoord,
	terrainBlocked: (hex: HexCoord) => boolean
): boolean {
	const line = hexLine(from, to);

	// Skip the start and end hexes — only check intermediate hexes
	for (let i = 1; i < line.length - 1; i++) {
		if (terrainBlocked(line[i])) {
			return false;
		}
	}

	return true;
}

// ---------------------------------------------------------------------------
// Ring (hexes at exactly N distance)
// ---------------------------------------------------------------------------

/** Get all hexes at exactly `radius` distance from center (not checking bounds). */
export function hexRing(center: HexCoord, radius: number): HexCoord[] {
	if (radius === 0) return [{ q: center.q, r: center.r }];

	const results: HexCoord[] = [];
	// Start at the hex directly "left" of center at the given radius
	let hex: HexCoord = { q: center.q - radius, r: center.r + radius };

	// Walk the ring using the six directions
	const directions = [
		{ dq: 1, dr: -1 }, // NE
		{ dq: 1, dr: 0 }, // E
		{ dq: 0, dr: 1 }, // SE
		{ dq: -1, dr: 1 }, // SW
		{ dq: -1, dr: 0 }, // W
		{ dq: 0, dr: -1 } // NW
	];

	for (const dir of directions) {
		for (let step = 0; step < radius; step++) {
			results.push({ q: hex.q, r: hex.r });
			hex = { q: hex.q + dir.dq, r: hex.r + dir.dr };
		}
	}

	return results;
}

// ---------------------------------------------------------------------------
// Rotation
// ---------------------------------------------------------------------------

/**
 * Rotate a hex coordinate 60° clockwise around the origin.
 *
 * In cube coordinates, rotation is:
 * (q, r, s) → (-r, -s, -q) = (-r, q+r, -q)
 * In axial: (q, r) → (-r, q+r)
 */
export function hexRotateCW(hex: HexCoord): HexCoord {
	return { q: -hex.r, r: hex.q + hex.r };
}

/**
 * Rotate a hex coordinate 60° counter-clockwise around the origin.
 *
 * In axial: (q, r) → (q+r, -q)
 */
export function hexRotateCCW(hex: HexCoord): HexCoord {
	return { q: hex.q + hex.r, r: -hex.q };
}

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

/** Check if two hex coordinates are equal. */
export function hexEquals(a: HexCoord, b: HexCoord): boolean {
	return a.q === b.q && a.r === b.r;
}

/** Create a HexCoord from separate q and r values. */
export function hex(q: number, r: number): HexCoord {
	return { q, r };
}

/** Add two hex coordinates. */
export function hexAdd(a: HexCoord, b: HexCoord): HexCoord {
	return { q: a.q + b.q, r: a.r + b.r };
}

/** Subtract hex b from hex a. */
export function hexSub(a: HexCoord, b: HexCoord): HexCoord {
	return { q: a.q - b.q, r: a.r - b.r };
}

/** Scale a hex coordinate by a scalar. */
export function hexScale(hex: HexCoord, factor: number): HexCoord {
	return { q: hex.q * factor, r: hex.r * factor };
}

/**
 * Compute the direction vector from one hex to another (normalized to length 1).
 * Returns null if the hexes are the same.
 */
export function hexDirection(from: HexCoord, to: HexCoord): HexCoord | null {
	if (hexEquals(from, to)) return null;
	const diff = hexSub(to, from);
	const dist = hexDistance(from, to);
	// Round to the nearest axial direction
	return hexRound(diff.q / dist, diff.r / dist);
}

/**
 * Generate all valid hex coordinates within the grid bounds.
 */
export function allHexes(cols: number = GRID_COLS, rows: number = GRID_ROWS): HexCoord[] {
	const result: HexCoord[] = [];
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const axial = offsetToAxial(col, row);
			result.push(axial);
		}
	}
	return result;
}

/**
 * Get the center column hexes (useful for control point placement).
 */
export function centerColumnHexes(cols: number = GRID_COLS, rows: number = GRID_ROWS): HexCoord[] {
	const centerCol = Math.floor(cols / 2);
	const result: HexCoord[] = [];
	for (let row = 0; row < rows; row++) {
		const axial = offsetToAxial(centerCol, row);
		result.push(axial);
	}
	return result;
}
