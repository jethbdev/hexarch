import { AxialCoord, PlayerId, UnitState, VisibilityState } from '../types/game';
import { GRID_COLS, GRID_ROWS, axialToKey, colRowToAxial, getHexLine, hexDistance } from './hexMath';
import { getHexTile } from '../map/staticMap';
import { UNIT_DEFINITIONS } from './constants';

// Checks Line of Sight between two hexes
export function hasLineOfSight(origin: AxialCoord, target: AxialCoord): boolean {
  const line = getHexLine(origin, target);
  if (line.length <= 2) return true; // Adjacent or same tile

  // Intermediate tiles (exclude origin and target)
  for (let i = 1; i < line.length - 1; i++) {
    const tile = getHexTile(line[i].q, line[i].r);
    if (!tile) continue;
    if (tile.terrain === 'ISLAND' || tile.terrain === 'HIGH_TERRAIN') {
      return false;
    }
  }

  return true;
}

export interface TemporaryReveal {
  center: AxialCoord;
  radius: number;
}

// Compute visibility map for a player
export function computePlayerVisibility(
  player: PlayerId,
  units: UnitState[],
  protocols: { 0: string | null; 1: string | null },
  discoveredSet: Set<string>,
  tempReveals: TemporaryReveal[] = []
): { visibilityMap: Map<string, VisibilityState>; updatedDiscovered: Set<string> } {
  const visibilityMap = new Map<string, VisibilityState>();
  const updatedDiscovered = new Set<string>(discoveredSet);

  const alliedUnits = units.filter((u) => u.owner === player && u.hp > 0);
  const playerProtocol = protocols[player];
  const reconBonus = playerProtocol === 'RECON' ? 1 : 0;

  // Set of all currently visible keys
  const visibleKeys = new Set<string>();

  // 1. Calculate vision from allied units
  for (const unit of alliedUnits) {
    const unitDef = UNIT_DEFINITIONS[unit.type];
    const visionRadius = unitDef.vision + reconBonus;
    const origin = { q: unit.q, r: unit.r };

    // Check all hexes on the board
    for (let col = 0; col < GRID_COLS; col++) {
      for (let row = 0; row < GRID_ROWS; row++) {
        const target = colRowToAxial(col, row);
        const dist = hexDistance(origin, target);
        if (dist <= visionRadius) {
          if (hasLineOfSight(origin, target)) {
            const key = axialToKey(target.q, target.r);
            visibleKeys.add(key);
            updatedDiscovered.add(key);
          }
        }
      }
    }
  }

  // 2. Add temporary reveals (from Scan, Drone Recon, Sonar)
  for (const reveal of tempReveals) {
    for (let col = 0; col < GRID_COLS; col++) {
      for (let row = 0; row < GRID_ROWS; row++) {
        const target = colRowToAxial(col, row);
        const dist = hexDistance(reveal.center, target);
        if (dist <= reveal.radius) {
          const key = axialToKey(target.q, target.r);
          visibleKeys.add(key);
          updatedDiscovered.add(key);
        }
      }
    }
  }

  // 3. Assign visibility state to every tile on the board
  for (let col = 0; col < GRID_COLS; col++) {
    for (let row = 0; row < GRID_ROWS; row++) {
      const coord = colRowToAxial(col, row);
      const key = axialToKey(coord.q, coord.r);

      if (visibleKeys.has(key)) {
        visibilityMap.set(key, 'VISIBLE');
      } else if (updatedDiscovered.has(key)) {
        visibilityMap.set(key, 'GRAY_FOG');
      } else {
        visibilityMap.set(key, 'BLACK_FOG');
      }
    }
  }

  return { visibilityMap, updatedDiscovered };
}

// Check if a specific unit is visible to the given player
export function isUnitVisibleToPlayer(
  unit: UnitState,
  player: PlayerId,
  units: UnitState[],
  visibilityMap: Map<string, VisibilityState>
): boolean {
  // Own units are always visible
  if (unit.owner === player) return true;

  // If unit is dead, not visible
  if (unit.hp <= 0) return false;

  const key = axialToKey(unit.q, unit.r);
  const tileVisibility = visibilityMap.get(key);

  if (tileVisibility !== 'VISIBLE') {
    return false;
  }

  // If unit is stealthed submarine
  if (unit.isStealthed) {
    // Check if any allied Destroyer is in range to detect it
    // Destroyer has passive sonar detection within its base vision range (4 tiles)
    const alliedDestroyers = units.filter(
      (u) => u.owner === player && u.hp > 0 && u.type === 'DESTROYER'
    );

    for (const d of alliedDestroyers) {
      const dist = hexDistance({ q: d.q, r: d.r }, { q: unit.q, r: unit.r });
      if (dist <= 4) {
        return true; // Detected by Destroyer sonar!
      }
    }

    // Submarine stays hidden to other units
    return false;
  }

  return true;
}
