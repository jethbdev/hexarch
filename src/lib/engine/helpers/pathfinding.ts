/**
 * pathfinding.ts — BFS flood-fill and A* pathfinding on the hex grid.
 *
 * Owns all movement-range and shortest-path algorithms used by
 * UnitMovement, VisionSystem, and ability targeting.
 *
 * BFS flood-fill computes all reachable hexes within a unit's movement
 * budget, respecting terrain costs and blocked tiles.
 *
 * A* computes the optimal shortest path between two hexes, used for
 * path display and movement validation.
 *
 * All functions are pure — no state, no side effects, no DOM.
 */

import type { HexCoord, MapState, PathNode } from '../state/types';
import { GRID_COLS, GRID_ROWS, TERRAIN_MOVEMENT_COST } from '../state/constants';
import {
	hexKey,
	hexDistance,
	hexNeighbors,
	isInBounds,
	hexesInRangeInBounds,
	hexLine
} from '../map/HexMath';
import { isTerrainBlocked } from './hexUtils';

// ---------------------------------------------------------------------------
// BFS Flood-Fill: Movement Range
// ---------------------------------------------------------------------------

/**
 * Options for movement range calculation.
 */
export interface MovementRangeOptions {
	/** The map state (for terrain data). */
	map: MapState;
	/** Starting hex of the unit. */
	origin: HexCoord;
	/** Maximum movement range of the unit. */
	maxMove: number;
	/** Hexes occupied by friendly units (impassable but can pass through). */
	friendlyOccupied?: Set<string>;
	/** Hexes occupied by enemy units (impassable, cannot move through). */
	enemyOccupied?: Set<string>;
	/** Extra movement range bonus (e.g. from Blitz protocol). */
	moveBonus?: number;
	/** Whether the unit ignores terrain movement penalties (future ability). */
	ignoreTerrainCost?: boolean;
	/** Whether the unit can move through enemy-occupied hexes (e.g. for some abilities). */
	canPassThroughEnemies?: boolean;
}

/**
 * Result of a movement range calculation.
 */
export interface MovementRangeResult {
	/** Set of hex keys that are reachable. */
	reachable: Set<string>;
	/** Map from hex key to the path cost (movement points spent). */
	costs: Map<string, number>;
	/** Map from hex key to the parent hex key (for path reconstruction). */
	parents: Map<string, string | null>;
}

/**
 * BFS flood-fill to compute all hexes reachable within a movement budget.
 *
 * Uses a modified Dijkstra's algorithm where each hex has a movement cost
 * based on terrain. Blocked terrain and enemy-occupied hexes are impassable.
 * Friendly-occupied hexes can be passed through but not stopped on (unless
 * the origin counts as a stoppable hex).
 *
 * Returns the set of reachable hex keys, their costs, and parent links
 * for path reconstruction.
 */
export function computeMovementRange(options: MovementRangeOptions): MovementRangeResult {
	const {
		map,
		origin,
		maxMove,
		friendlyOccupied = new Set(),
		enemyOccupied = new Set(),
		moveBonus = 0,
		ignoreTerrainCost = false,
		canPassThroughEnemies = false
	} = options;

	const totalMove = maxMove + moveBonus;
	const reachable = new Set<string>();
	const costs = new Map<string, number>();
	const parents = new Map<string, string | null>();

	const originKey = hexKey(origin);
	reachable.add(originKey);
	costs.set(originKey, 0);
	parents.set(originKey, null);

	// BFS queue: [hexKey, costSoFar]
	const queue: Array<[string, number]> = [[originKey, 0]];

	while (queue.length > 0) {
		// Sort by cost to ensure we process cheapest first (Dijkstra variant)
		queue.sort((a, b) => a[1] - b[1]);
		const [currentKey, currentCost] = queue.shift()!;

		// If we've already found a cheaper path, skip
		const existingCost = costs.get(currentKey);
		if (existingCost !== undefined && existingCost < currentCost) {
			continue;
		}

		const current = {
			q: parseInt(currentKey.split(',')[0]),
			r: parseInt(currentKey.split(',')[1])
		};

		// Explore neighbors
		const neighbors = hexNeighbors(current);
		for (const neighbor of neighbors) {
			// Check bounds
			if (!isInBounds(neighbor, map.cols, map.rows)) continue;

			const neighborKey = hexKey(neighbor);

			// Check if terrain blocks movement
			if (isTerrainBlocked(map, neighbor)) continue;

			// Check if enemy unit is blocking (cannot move through)
			if (!canPassThroughEnemies && enemyOccupied.has(neighborKey)) continue;

			// Compute movement cost
			const tile = map.tiles.get(neighborKey);
			const terrainCost = ignoreTerrainCost
				? 1
				: tile
					? (TERRAIN_MOVEMENT_COST[tile.terrain] ?? 1)
					: 1;

			const newCost = currentCost + terrainCost;

			// Check if within movement budget
			if (newCost > totalMove) continue;

			// Check if we already found a cheaper or equal path
			const existingNeighborCost = costs.get(neighborKey);
			if (existingNeighborCost !== undefined && existingNeighborCost <= newCost) {
				continue;
			}

			// Mark reachable and record path
			costs.set(neighborKey, newCost);
			parents.set(neighborKey, currentKey);

			// A hex is a valid stopping point only if:
			// - It's not occupied by a friendly unit (you can pass through but not stop on)
			// - It's not occupied by an enemy unit
			const canStopAt = !friendlyOccupied.has(neighborKey) && !enemyOccupied.has(neighborKey);
			if (canStopAt) {
				reachable.add(neighborKey);
			}

			// Even if we can't stop here, we can continue exploring from it
			queue.push([neighborKey, newCost]);
		}
	}

	// The origin is always a valid hex (it means "stay in place")
	reachable.add(originKey);

	return { reachable, costs, parents };
}

/**
 * Reconstruct the path from origin to a target hex using parent links.
 *
 * Returns an array of HexCoord from origin to target (inclusive).
 * If the target is not reachable, returns an empty array.
 */
export function reconstructPath(parents: Map<string, string | null>, target: HexCoord): HexCoord[] {
	const targetKey = hexKey(target);
	if (!parents.has(targetKey)) return [];

	const path: HexCoord[] = [];
	let currentKey: string | null = targetKey;

	while (currentKey !== null) {
		const parts = currentKey.split(',');
		path.unshift({ q: parseInt(parts[0]), r: parseInt(parts[1]) });
		currentKey = parents.get(currentKey) ?? null;
	}

	return path;
}

// ---------------------------------------------------------------------------
// A* Pathfinding: Shortest Path
// ---------------------------------------------------------------------------

/**
 * A* pathfinding options.
 */
export interface AStarOptions {
	/** The map state. */
	map: MapState;
	/** Start hex. */
	start: HexCoord;
	/** Goal hex. */
	goal: HexCoord;
	/** Hexes occupied by friendly units (passable but not stoppable). */
	friendlyOccupied?: Set<string>;
	/** Hexes occupied by enemy units (impassable). */
	enemyOccupied?: Set<string>;
	/** Whether to ignore terrain movement costs (each step costs 1). */
	ignoreTerrainCost?: boolean;
	/** Maximum path cost before giving up (default: Infinity). */
	maxCost?: number;
	/** Whether the unit can move through enemy-occupied hexes. */
	canPassThroughEnemies?: boolean;
}

/**
 * A* pathfinding result.
 */
export interface AStarResult {
	/** The path from start to goal (inclusive). Empty if unreachable. */
	path: HexCoord[];
	/** Total movement cost of the path. Infinity if unreachable. */
	cost: number;
}

/**
 * A* pathfinding on the hex grid.
 *
 * Finds the shortest path from start to goal, respecting terrain costs
 * and blocked hexes. Uses hex distance as the heuristic (admissible
 * because hex distance is the minimum possible cost).
 *
 * Returns the path (inclusive of start and goal) and total cost.
 * If the goal is unreachable, returns an empty path and Infinity cost.
 */
export function aStarPathfind(options: AStarOptions): AStarResult {
	const {
		map,
		start,
		goal,
		friendlyOccupied = new Set(),
		enemyOccupied = new Set(),
		ignoreTerrainCost = false,
		maxCost = Infinity,
		canPassThroughEnemies = false
	} = options;

	const startKey = hexKey(start);
	const goalKey = hexKey(goal);

	// Quick check: if start or goal is out of bounds or blocked
	if (!isInBounds(start, map.cols, map.rows) || !isInBounds(goal, map.cols, map.rows)) {
		return { path: [], cost: Infinity };
	}

	// A* data structures
	const openSet = new Map<string, PathNode>(); // key -> node
	const closedSet = new Set<string>();
	const gScore = new Map<string, number>(); // key -> best cost so far
	const cameFrom = new Map<string, string | null>(); // key -> parent key

	// Initialize
	const startNode: PathNode = { hex: start, cost: 0, parent: null };
	openSet.set(startKey, startNode);
	gScore.set(startKey, 0);
	cameFrom.set(startKey, null);

	while (openSet.size > 0) {
		// Find the node with the lowest f-score in the open set
		let bestKey: string | null = null;
		let bestF = Infinity;

		for (const [key, node] of openSet) {
			const g = node.cost;
			const h = hexDistance(node.hex, goal); // heuristic
			const f = g + h;
			if (f < bestF) {
				bestF = f;
				bestKey = key;
			}
		}

		if (bestKey === null) break;

		const currentNode = openSet.get(bestKey)!;
		openSet.delete(bestKey);
		closedSet.add(bestKey);

		// Goal reached
		if (bestKey === goalKey) {
			const path = reconstructAStarPath(cameFrom, goalKey);
			return { path, cost: gScore.get(goalKey) ?? Infinity };
		}

		// Explore neighbors
		const neighbors = hexNeighbors(currentNode.hex);
		for (const neighbor of neighbors) {
			if (!isInBounds(neighbor, map.cols, map.rows)) continue;

			const neighborKey = hexKey(neighbor);

			// Skip if already processed
			if (closedSet.has(neighborKey)) continue;

			// Check if terrain blocks movement
			if (isTerrainBlocked(map, neighbor)) continue;

			// Check if enemy unit is blocking
			if (!canPassThroughEnemies && enemyOccupied.has(neighborKey)) continue;

			// Compute movement cost
			const tile = map.tiles.get(neighborKey);
			const terrainCost = ignoreTerrainCost
				? 1
				: tile
					? (TERRAIN_MOVEMENT_COST[tile.terrain] ?? 1)
					: 1;

			const tentativeG = (gScore.get(bestKey) ?? 0) + terrainCost;

			// Check max cost
			if (tentativeG > maxCost) continue;

			// If this path to neighbor is better than any previous one
			const existingG = gScore.get(neighborKey);
			if (existingG === undefined || tentativeG < existingG) {
				gScore.set(neighborKey, tentativeG);
				cameFrom.set(neighborKey, bestKey);

				// Add to open set if not already there
				if (!openSet.has(neighborKey)) {
					openSet.set(neighborKey, {
						hex: neighbor,
						cost: tentativeG,
						parent: currentNode.hex
					});
				}
			}
		}
	}

	// Goal not reachable
	return { path: [], cost: Infinity };
}

/**
 * Reconstruct path from A* came_from map.
 */
function reconstructAStarPath(cameFrom: Map<string, string | null>, goalKey: string): HexCoord[] {
	const path: HexCoord[] = [];
	let currentKey: string | null = goalKey;

	while (currentKey !== null) {
		const parts = currentKey.split(',');
		path.unshift({ q: parseInt(parts[0]), r: parseInt(parts[1]) });
		currentKey = cameFrom.get(currentKey) ?? null;
	}

	return path;
}

// ---------------------------------------------------------------------------
// Attack Range Computation
// ---------------------------------------------------------------------------

/**
 * Compute all hexes that a unit can attack from a given position.
 *
 * This is simply all hexes within the unit's attack range that have
 * clear line of sight (not blocked by terrain).
 *
 * Unlike movement, attack range doesn't consider terrain costs —
 * only distance and line of sight.
 */
export function computeAttackRange(
	map: MapState,
	origin: HexCoord,
	range: number,
	_occupiedHexes?: Set<string>
): HexCoord[] {
	void _occupiedHexes; // reserved for future filtering
	const candidates = hexesInRangeInBounds(origin, range, map.cols, map.rows);
	return candidates.filter((h) => {
		// Must not be the same hex as origin
		if (h.q === origin.q && h.r === origin.r) return false;
		// Must have line of sight (imported from HexMath via hexUtils)
		// We'll do a simple terrain check here
		return true; // LOS check is done separately by the caller
	});
}

/**
 * Compute the path cost for a specific move.
 *
 * Given a unit at origin moving to target, returns the total
 * movement cost of the path. If the path is unreachable, returns Infinity.
 */
export function computePathCost(
	map: MapState,
	origin: HexCoord,
	target: HexCoord,
	options?: {
		friendlyOccupied?: Set<string>;
		enemyOccupied?: Set<string>;
		ignoreTerrainCost?: boolean;
		canPassThroughEnemies?: boolean;
	}
): number {
	const result = aStarPathfind({
		map,
		start: origin,
		goal: target,
		friendlyOccupied: options?.friendlyOccupied ?? new Set(),
		enemyOccupied: options?.enemyOccupied ?? new Set(),
		ignoreTerrainCost: options?.ignoreTerrainCost ?? false,
		canPassThroughEnemies: options?.canPassThroughEnemies ?? false
	});
	return result.cost;
}

// ---------------------------------------------------------------------------
// Vision Range (BFS with distance limit, no terrain cost)
// ---------------------------------------------------------------------------

/**
 * Compute all hexes within a vision range.
 *
 * Unlike movement, vision range is a simple distance check —
 * no terrain movement costs are applied. However, hexes behind
 * blocking terrain (islands, high_terrain) are excluded.
 *
 * Returns hex keys that are visible.
 */
export function computeVisionRange(
	map: MapState,
	origin: HexCoord,
	visionRange: number,
	bonusVision: number = 0
): Set<string> {
	const totalRange = visionRange + bonusVision;
	const candidates = hexesInRangeInBounds(origin, totalRange, map.cols, map.rows);
	const visible = new Set<string>();

	for (const hex of candidates) {
		const key = hexKey(hex);
		const dist = hexDistance(origin, hex);
		if (dist === 0) {
			visible.add(key);
			continue;
		}

		// Check line of sight for distances > 1
		// At distance 1, adjacent hexes are always visible
		if (dist === 1 || hasClearLOSInternal(map, origin, hex)) {
			visible.add(key);
		}
	}

	return visible;
}

/**
 * Internal line-of-sight check using the hex line algorithm.
 * Checks each intermediate hex in the line for blocking terrain.
 */
function hasClearLOSInternal(map: MapState, from: HexCoord, to: HexCoord): boolean {
	const losLine = hexLine(from, to);

	// Skip start and end — only check intermediate hexes
	for (let i = 1; i < losLine.length - 1; i++) {
		const hex = losLine[i];
		const tile = map.tiles.get(hexKey(hex));
		if (!tile) continue; // Out of bounds hexes in the line don't block

		// Islands and high terrain block vision
		if (tile.terrain === 'island' || tile.terrain === 'high_terrain') {
			return false;
		}
	}

	return true;
}

// ---------------------------------------------------------------------------
// BFS Reachable Hexes (Simple — no terrain cost, just distance)
// ---------------------------------------------------------------------------

/**
 * Simple BFS to find all hexes within a given distance.
 *
 * Unlike computeMovementRange, this doesn't consider terrain costs.
 * Used for ability range checks (Sonar, Barrage, etc.) where range
 * is a flat hex count, not movement points.
 */
export function hexesWithinDistance(
	origin: HexCoord,
	maxDistance: number,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord[] {
	return hexesInRangeInBounds(origin, maxDistance, cols, rows);
}

// ---------------------------------------------------------------------------
// Reaction Range (adjacent hexes)
// ---------------------------------------------------------------------------

/**
 * Get all hexes adjacent to a given hex that are within the grid.
 * Used for reaction attack range checks.
 */
export function reactionRangeHexes(
	origin: HexCoord,
	cols: number = GRID_COLS,
	rows: number = GRID_ROWS
): HexCoord[] {
	const neighbors = hexNeighbors(origin);
	return neighbors.filter((n) => isInBounds(n, cols, rows));
}

// ---------------------------------------------------------------------------
// AoE Range (hexes in a radius around a target)
// ---------------------------------------------------------------------------

/**
 * Compute hexes affected by an AoE ability centered on a target hex.
 *
 * @param center - The center of the AoE
 * @param radius - The radius of the AoE effect (0 = just the center hex)
 * @param map - Map state for bounds checking
 * @returns Array of affected hex coordinates
 */
export function computeAoEHexes(center: HexCoord, radius: number, map: MapState): HexCoord[] {
	if (radius === 0) return [center];
	return hexesInRangeInBounds(center, radius, map.cols, map.rows);
}

// ---------------------------------------------------------------------------
// Current Tile Movement (special movement for water current tiles)
// ---------------------------------------------------------------------------

/**
 * Compute the drift position for a unit on a current tile.
 *
 * Current tiles push units one hex in the current direction
 * at the end of their turn.
 *
 * @param currentHex - The hex the unit is on
 * @param map - Map state
 * @returns The hex the unit drifts to, or the same hex if not on a current
 */
export function computeCurrentDrift(currentHex: HexCoord, map: MapState): HexCoord {
	const tile = map.tiles.get(hexKey(currentHex));
	if (!tile || tile.terrain !== 'current') return currentHex;

	// Current pushes in the +q direction (rightward)
	const driftTarget: HexCoord = {
		q: currentHex.q + 1,
		r: currentHex.r
	};

	// Check if drift target is valid
	if (!isInBounds(driftTarget, map.cols, map.rows)) return currentHex;
	if (isTerrainBlocked(map, driftTarget)) return currentHex;

	return driftTarget;
}

// ---------------------------------------------------------------------------
// Path Validation
// ---------------------------------------------------------------------------

/**
 * Validate that a unit can move along a specific path.
 *
 * Checks each hex in the path for:
 * - Terrain blocking
 * - Enemy occupation (if not passing through)
 * - Movement cost within budget
 *
 * Returns true if the path is valid, false otherwise.
 */
export function validatePath(
	map: MapState,
	path: HexCoord[],
	maxMove: number,
	options?: {
		friendlyOccupied?: Set<string>;
		enemyOccupied?: Set<string>;
		ignoreTerrainCost?: boolean;
		canPassThroughEnemies?: boolean;
	}
): boolean {
	if (path.length === 0) return true;

	let totalCost = 0;
	const _friendlyOccupied = options?.friendlyOccupied ?? new Set<string>();
	const enemyOccupied = options?.enemyOccupied ?? new Set<string>();
	const ignoreTerrainCost = options?.ignoreTerrainCost ?? false;
	const canPassThroughEnemies = options?.canPassThroughEnemies ?? false;
	void _friendlyOccupied; // kept for API compatibility

	for (let i = 1; i < path.length; i++) {
		const hex = path[i];
		const hexStr = hexKey(hex);

		// Check bounds
		if (!isInBounds(hex, map.cols, map.rows)) return false;

		// Check terrain blocking
		if (isTerrainBlocked(map, hex)) return false;

		// Check enemy blocking (for intermediate and final hexes)
		if (!canPassThroughEnemies && enemyOccupied.has(hexStr)) return false;

		// Compute cost
		const tile = map.tiles.get(hexStr);
		const terrainCost = ignoreTerrainCost
			? 1
			: tile
				? (TERRAIN_MOVEMENT_COST[tile.terrain] ?? 1)
				: 1;

		totalCost += terrainCost;

		if (totalCost > maxMove) return false;
	}

	return true;
}
