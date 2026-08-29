import {
  ActionLogEntry,
  AxialCoord,
  CombatForecastResult,
  GamePhase,
  GameState,
  PlayerId,
  ProtocolType,
  UnitState,
  UnitType,
  VisibilityState,
} from '../types/game';
import {
  GRID_COLS,
  GRID_ROWS,
  axialToColRow,
  axialToKey,
  colRowToAxial,
  getEastNeighbor,
  getHexNeighbors,
  getHexesInRange,
  hexDistance,
  isCoordInGrid,
} from './hexMath';
import { getHexTile, isDeploymentZone } from '../map/staticMap';
import {
  AP_PER_TURN,
  MAX_FLEET_SIZE,
  TERRAIN_RULES,
  UNIT_DEFINITIONS,
  WIN_CAPTURE_TURNS,
} from './constants';
import { calculateCombatDamage } from './combat';
import {
  TemporaryReveal,
  computePlayerVisibility,
  hasLineOfSight,
  isUnitVisibleToPlayer,
} from './visibility';

export function createInitialGameState(): GameState {
  const initialVisibility0 = new Map<string, VisibilityState>();
  const initialVisibility1 = new Map<string, VisibilityState>();
  const discovered0 = new Set<string>();
  const discovered1 = new Set<string>();

  // Pre-seed visibility maps
  for (let col = 0; col < GRID_COLS; col++) {
    for (let row = 0; row < GRID_ROWS; row++) {
      const coord = colRowToAxial(col, row);
      const key = axialToKey(coord.q, coord.r);
      initialVisibility0.set(key, 'BLACK_FOG');
      initialVisibility1.set(key, 'BLACK_FOG');
    }
  }

  return {
    phase: 'PROTOCOL',
    round: 1,
    activePlayer: 0,
    ap: AP_PER_TURN,
    protocols: {
      0: null,
      1: null,
    },
    protocolUsedThisRound: {
      0: {},
      1: {},
    },
    fortressNullified: {
      0: false,
      1: false,
    },
    captureProgress: {
      0: 0,
      1: 0,
    },
    units: [],
    selectedUnitId: null,
    selectedAction: null,
    actionTargetCoords: [],
    visibility: {
      0: initialVisibility0,
      1: initialVisibility1,
    },
    discoveredHexes: {
      0: discovered0,
      1: discovered1,
    },
    winner: null,
    winReason: null,
    logs: [
      {
        id: 'init-1',
        round: 1,
        player: 0,
        type: 'SYSTEM',
        text: 'Match Initialized. Command Protocol Selection active.',
        timestamp: Date.now(),
      },
    ],
  };
}

// Recalculate visibility for both players
export function refreshGameStateVisibility(
  state: GameState,
  tempReveals0: TemporaryReveal[] = [],
  tempReveals1: TemporaryReveal[] = []
): GameState {
  const res0 = computePlayerVisibility(
    0,
    state.units,
    state.protocols,
    state.discoveredHexes[0],
    tempReveals0
  );
  const res1 = computePlayerVisibility(
    1,
    state.units,
    state.protocols,
    state.discoveredHexes[1],
    tempReveals1
  );

  return {
    ...state,
    visibility: {
      0: res0.visibilityMap,
      1: res1.visibilityMap,
    },
    discoveredHexes: {
      0: res0.updatedDiscovered,
      1: res1.updatedDiscovered,
    },
  };
}

// Select protocol for a player
export function selectProtocol(
  state: GameState,
  player: PlayerId,
  protocol: ProtocolType
): GameState {
  const newProtocols = { ...state.protocols, [player]: protocol };
  let newPhase: GamePhase = state.phase;
  let newPlayer: PlayerId = state.activePlayer;

  const logs: ActionLogEntry[] = [
    ...state.logs,
    {
      id: `proto-${player}-${Date.now()}`,
      round: 1,
      player,
      type: 'SYSTEM',
      text: `${player === 0 ? 'Blue Fleet' : 'Red Fleet'} locked in Command Protocol: ${protocol}.`,
      timestamp: Date.now(),
    },
  ];

  if (player === 0) {
    newPlayer = 1; // switch to Player 1 for protocol pick
  } else {
    // Both picked protocol, advance to Setup Phase
    newPhase = 'SETUP';
    newPlayer = 0; // Blue starts setup
    logs.push({
      id: `setup-start-${Date.now()}`,
      round: 1,
      player: 0,
      type: 'SYSTEM',
      text: 'Protocols locked. Fleet Deployment Phase begun. Deploy up to 7 naval units.',
      timestamp: Date.now(),
    });
  }

  return {
    ...state,
    protocols: newProtocols,
    phase: newPhase,
    activePlayer: newPlayer,
    logs,
  };
}

// Setup Phase: Place Unit
export function placeUnit(
  state: GameState,
  player: PlayerId,
  unitType: UnitType,
  col: number,
  row: number
): GameState {
  if (state.phase !== 'SETUP') return state;
  if (!isDeploymentZone(col, player)) return state;

  const tile = getHexTile(colRowToAxial(col, row).q, colRowToAxial(col, row).r);
  if (!tile || TERRAIN_RULES[tile.terrain].blocksPlacement) return state;

  // Check if hex already occupied
  const existing = state.units.find((u) => u.col === col && u.row === row);
  if (existing) return state;

  const playerUnits = state.units.filter((u) => u.owner === player);
  if (playerUnits.length >= MAX_FLEET_SIZE) return state;

  const unitDef = UNIT_DEFINITIONS[unitType];
  const { q, r } = colRowToAxial(col, row);

  const newUnit: UnitState = {
    id: `unit-${player}-${unitType}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    type: unitType,
    owner: player,
    col,
    row,
    q,
    r,
    hp: unitDef.hp,
    maxHp: unitDef.hp,
    hasMoved: false,
    hasActed: false,
    hasReacted: false,
    isDefending: false,
    isStealthed: false,
    stealthTimer: 0,
    empDisabledTimer: 0,
    abilityCooldownRemaining: 0,
  };

  const updatedUnits = [...state.units, newUnit];
  return refreshGameStateVisibility({
    ...state,
    units: updatedUnits,
    logs: [
      ...state.logs,
      {
        id: `deploy-${Date.now()}`,
        round: 1,
        player,
        type: 'MOVE',
        text: `${player === 0 ? 'Blue' : 'Red'} deployed ${unitDef.name} at (${col}, ${row}).`,
        timestamp: Date.now(),
      },
    ],
  });
}

// Setup Phase: Remove Unit
export function removeUnit(state: GameState, unitId: string): GameState {
  if (state.phase !== 'SETUP') return state;
  const updatedUnits = state.units.filter((u) => u.id !== unitId);
  return refreshGameStateVisibility({
    ...state,
    units: updatedUnits,
  });
}

// Setup Phase: Auto Deploy Fleet for quick start
export function autoDeployFleet(state: GameState, player: PlayerId): GameState {
  if (state.phase !== 'SETUP') return state;

  // Remove existing units for this player
  const otherUnits = state.units.filter((u) => u.owner !== player);

  // Roster of 7 units
  const roster: UnitType[] = [
    'DESTROYER',
    'BATTLESHIP',
    'SUBMARINE',
    'CARRIER',
    'CORVETTE',
    'HACKER_SHIP',
    'DREADNOUGHT',
  ];

  // Default balanced placement coordinates
  const bluePlacements = [
    { col: 1, row: 2 }, // Destroyer
    { col: 2, row: 4 }, // Battleship
    { col: 0, row: 6 }, // Submarine
    { col: 0, row: 8 }, // Carrier
    { col: 1, row: 10 }, // Corvette
    { col: 3, row: 3 }, // Hacker Ship
    { col: 2, row: 8 }, // Dreadnought
  ];

  const redPlacements = [
    { col: 18, row: 2 },
    { col: 17, row: 4 },
    { col: 19, row: 6 },
    { col: 19, row: 8 },
    { col: 18, row: 10 },
    { col: 16, row: 3 },
    { col: 17, row: 8 },
  ];

  const placements = player === 0 ? bluePlacements : redPlacements;
  const newUnits: UnitState[] = [];

  for (let i = 0; i < roster.length; i++) {
    const type = roster[i];
    const { col, row } = placements[i];
    const { q, r } = colRowToAxial(col, row);
    const def = UNIT_DEFINITIONS[type];

    newUnits.push({
      id: `unit-${player}-${type}-${Date.now()}-${i}`,
      type,
      owner: player,
      col,
      row,
      q,
      r,
      hp: def.hp,
      maxHp: def.hp,
      hasMoved: false,
      hasActed: false,
      hasReacted: false,
      isDefending: false,
      isStealthed: false,
      stealthTimer: 0,
      empDisabledTimer: 0,
      abilityCooldownRemaining: 0,
    });
  }

  const updatedUnits = [...otherUnits, ...newUnits];
  return refreshGameStateVisibility({
    ...state,
    units: updatedUnits,
    logs: [
      ...state.logs,
      {
        id: `auto-deploy-${player}-${Date.now()}`,
        round: 1,
        player,
        type: 'SYSTEM',
        text: `${player === 0 ? 'Blue Fleet' : 'Red Fleet'} standard deployment assigned.`,
        timestamp: Date.now(),
      },
    ],
  });
}

// Complete Setup and advance
export function finishSetupPhase(state: GameState, player: PlayerId): GameState {
  if (state.phase !== 'SETUP') return state;

  const playerUnits = state.units.filter((u) => u.owner === player);
  if (playerUnits.length === 0) return state; // must have at least 1 unit

  if (player === 0) {
    return {
      ...state,
      activePlayer: 1,
      logs: [
        ...state.logs,
        {
          id: `setup-p0-ready-${Date.now()}`,
          round: 1,
          player: 0,
          type: 'SYSTEM',
          text: 'Blue Fleet deployed. Red Fleet commander, deploy your flank.',
          timestamp: Date.now(),
        },
      ],
    };
  } else {
    // Both ready, start Battle Phase!
    const battleState: GameState = {
      ...state,
      phase: 'BATTLE',
      round: 1,
      activePlayer: 0,
      ap: AP_PER_TURN,
      selectedUnitId: null,
      selectedAction: null,
      actionTargetCoords: [],
      logs: [
        ...state.logs,
        {
          id: `battle-start-${Date.now()}`,
          round: 1,
          player: 0,
          type: 'SYSTEM',
          text: 'Battle Phase Commenced. Round 1 — Blue Fleet Turn (2 AP).',
          timestamp: Date.now(),
        },
      ],
    };

    return refreshGameStateVisibility(battleState);
  }
}

// Calculate valid reachable hexes for movement
export function getReachableMovementHexes(unit: UnitState, state: GameState): AxialCoord[] {
  if (unit.hasMoved) return [];
  if (unit.owner !== state.activePlayer) return [];
  if (state.ap < 1) return [];

  const unitDef = UNIT_DEFINITIONS[unit.type];
  const player = unit.owner;
  const protocol = state.protocols[player];

  let moveRange = unitDef.move;
  // Blitz protocol bonus (+1 move range on 1st move in rounds 1-2)
  if (
    protocol === 'BLITZ' &&
    state.round <= 2 &&
    !state.protocolUsedThisRound[player]?.blitzMoveUsed
  ) {
    moveRange += 1;
  }

  const start = { q: unit.q, r: unit.r };
  const visited = new Map<string, number>();
  const queue: { coord: AxialCoord; cost: number }[] = [{ coord: start, cost: 0 }];
  visited.set(axialToKey(start.q, start.r), 0);

  const reachable: AxialCoord[] = [];

  while (queue.length > 0) {
    // Pop lowest cost
    queue.sort((a, b) => a.cost - b.cost);
    const { coord, cost } = queue.shift()!;

    if (cost > 0) {
      reachable.push(coord);
    }

    if (cost >= moveRange) continue;

    const neighbors = getHexNeighbors(coord);
    for (const n of neighbors) {
      if (!isCoordInGrid(n)) continue;

      const tile = getHexTile(n.q, n.r);
      if (!tile || TERRAIN_RULES[tile.terrain].blocksMovement) continue;

      // Check if occupied by another alive unit
      const isOccupied = state.units.some(
        (u) => u.hp > 0 && u.id !== unit.id && u.q === n.q && u.r === n.r
      );
      if (isOccupied) continue;

      const stepCost = TERRAIN_RULES[tile.terrain].moveCost;
      const totalCost = cost + stepCost;

      if (totalCost <= moveRange) {
        const key = axialToKey(n.q, n.r);
        if (!visited.has(key) || totalCost < visited.get(key)!) {
          visited.set(key, totalCost);
          queue.push({ coord: n, cost: totalCost });
        }
      }
    }
  }

  return reachable;
}

// Calculate valid targets for standard Attack
export function getValidAttackTargets(attacker: UnitState, state: GameState): UnitState[] {
  if (attacker.hasActed) return [];
  if (attacker.owner !== state.activePlayer) return [];
  if (state.ap < 1) return [];

  const unitDef = UNIT_DEFINITIONS[attacker.type];
  const origin = { q: attacker.q, r: attacker.r };
  const opponent = attacker.owner === 0 ? 1 : 0;
  const visibility = state.visibility[attacker.owner];

  return state.units.filter((target) => {
    if (target.owner !== opponent || target.hp <= 0) return false;

    // Check distance
    const dist = hexDistance(origin, { q: target.q, r: target.r });
    if (dist > unitDef.range) return false;

    // Check visibility and stealth
    if (!isUnitVisibleToPlayer(target, attacker.owner, state.units, visibility)) {
      return false;
    }

    // Direct targeting stealthed submarine is blocked unless detected
    if (target.isStealthed) {
      const isDetected = isUnitVisibleToPlayer(target, attacker.owner, state.units, visibility);
      if (!isDetected) return false;
    }

    // Check Line of Sight
    return hasLineOfSight(origin, { q: target.q, r: target.r });
  });
}

// Calculate valid targets for unit Ability
export function getValidAbilityTargets(unit: UnitState, state: GameState): AxialCoord[] {
  if (unit.hasActed) return [];
  if (unit.owner !== state.activePlayer) return [];
  if (unit.abilityCooldownRemaining > 0) return [];
  if (unit.empDisabledTimer > 0) return [];

  const unitDef = UNIT_DEFINITIONS[unit.type];
  if (state.ap < unitDef.abilityApCost) return [];

  const origin = { q: unit.q, r: unit.r };

  switch (unitDef.type) {
    case 'DESTROYER': // Sonar Sweep: Self target
      return [origin];

    case 'SUBMARINE': // Dive: Self target
      return [origin];

    case 'HACKER_SHIP': // Intercept Signals: Self target
      return [origin];

    case 'BATTLESHIP': { // Naval Barrage: Range 4 hex
      const coords = getHexesInRange(origin, unitDef.abilityRange || 4);
      return coords.filter((c) => {
        // Can target any passable or obstacle hex within LOS
        return hasLineOfSight(origin, c);
      });
    }

    case 'DREADNOUGHT': { // Apocalypse Cannon: Range 5 hex
      const coords = getHexesInRange(origin, unitDef.abilityRange || 5);
      return coords.filter((c) => hasLineOfSight(origin, c));
    }

    case 'CARRIER': { // Drone Recon / Airstrike: Range 6 hex, LOS not required
      return getHexesInRange(origin, unitDef.abilityRange || 6);
    }

    case 'CORVETTE': { // EMP Pulse: Range 2 against visible enemy units
      const targets = getValidAttackTargets(unit, state);
      return targets.map((t) => ({ q: t.q, r: t.r }));
    }

    default:
      return [];
  }
}

// Execute Unit Movement (with Opportunity Fire / Reaction Attacks)
export function executeMove(
  state: GameState,
  unitId: string,
  targetCoord: AxialCoord
): GameState {
  const unit = state.units.find((u) => u.id === unitId);
  if (!unit || unit.hasMoved || state.ap < 1) return state;

  const reachable = getReachableMovementHexes(unit, state);
  const isValid = reachable.some((c) => c.q === targetCoord.q && c.r === targetCoord.r);
  if (!isValid) return state;

  const player = unit.owner;
  const opponent = player === 0 ? 1 : 0;
  const { col: targetCol, row: targetRow } = axialToColRow(targetCoord.q, targetCoord.r);
  const unitDef = UNIT_DEFINITIONS[unit.type];

  let logs: ActionLogEntry[] = [
    ...state.logs,
    {
      id: `move-${Date.now()}`,
      round: state.round,
      player,
      type: 'MOVE',
      text: `${player === 0 ? 'Blue' : 'Red'} ${unitDef.name} moved to (${targetCol}, ${targetRow}).`,
      timestamp: Date.now(),
    },
  ];

  let currentUnitHp = unit.hp;
  let updatedUnits = state.units.map((u) => {
    if (u.id === unitId) {
      return {
        ...u,
        col: targetCol,
        row: targetRow,
        q: targetCoord.q,
        r: targetCoord.r,
        hasMoved: true,
      };
    }
    return u;
  });

  // Track Blitz protocol usage
  const protocolUsed = { ...state.protocolUsedThisRound };
  if (state.protocols[player] === 'BLITZ' && state.round <= 2) {
    protocolUsed[player] = { ...protocolUsed[player], blitzMoveUsed: true };
  }

  // --- REACTION ATTACK / OPPORTUNITY FIRE RESOLUTION ---
  // If moving unit is NOT stealthed, enemies in adjacent hexes (range 1) may react
  if (!unit.isStealthed) {
    const enemyReactors = updatedUnits.filter(
      (u) =>
        u.owner === opponent &&
        u.hp > 0 &&
        !u.isStealthed &&
        !u.hasReacted &&
        hexDistance({ q: u.q, r: u.r }, targetCoord) === 1
    );

    for (const reactor of enemyReactors) {
      if (currentUnitHp <= 0) break; // mover already destroyed

      // Calculate reaction attack damage
      const forecast = calculateCombatDamage(
        reactor,
        { ...unit, hp: currentUnitHp },
        state,
        { isReaction: true }
      );

      currentUnitHp = forecast.targetFinalHp;

      // Mark reactor as having reacted
      updatedUnits = updatedUnits.map((u) => {
        if (u.id === reactor.id) {
          return { ...u, hasReacted: true };
        }
        if (u.id === unitId) {
          return { ...u, hp: currentUnitHp };
        }
        return u;
      });

      // Track Rapid Response protocol
      if (state.protocols[opponent] === 'RAPID_RESPONSE') {
        protocolUsed[opponent] = { ...protocolUsed[opponent], rapidResponseUsed: true };
      }

      logs.push({
        id: `react-${Date.now()}-${reactor.id}`,
        round: state.round,
        player: opponent,
        type: 'REACTION',
        text: `Opportunity Fire! Enemy ${UNIT_DEFINITIONS[reactor.type].name} fired reaction attack on moving ${unitDef.name} for ${forecast.finalDamage} dmg! ${currentUnitHp <= 0 ? 'Target DESTROYED!' : `(HP: ${currentUnitHp})`}`,
        timestamp: Date.now(),
      });
    }
  }

  const nextState: GameState = {
    ...state,
    ap: state.ap - 1,
    units: updatedUnits,
    protocolUsedThisRound: protocolUsed,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };

  const refreshed = refreshGameStateVisibility(nextState);
  return checkWinConditions(refreshed);
}

// Execute Unit Standard Attack
export function executeAttack(
  state: GameState,
  attackerId: string,
  targetId: string
): GameState {
  const attacker = state.units.find((u) => u.id === attackerId);
  const target = state.units.find((u) => u.id === targetId);
  if (!attacker || !target || attacker.hasActed || state.ap < 1) return state;

  const validTargets = getValidAttackTargets(attacker, state);
  if (!validTargets.some((t) => t.id === targetId)) return state;

  const player = attacker.owner;
  const attackerDef = UNIT_DEFINITIONS[attacker.type];
  const targetDef = UNIT_DEFINITIONS[target.type];

  // Calculate damage
  const forecast = calculateCombatDamage(attacker, target, state);

  // Update target HP and consume mark
  let updatedUnits = state.units.map((u) => {
    if (u.id === targetId) {
      return {
        ...u,
        hp: forecast.targetFinalHp,
        isMarked: false, // consume mark
      };
    }
    if (u.id === attackerId) {
      return {
        ...u,
        hasActed: true,
        isStealthed: false, // attacking reveals stealthed submarine
      };
    }
    return u;
  });

  // Track protocol usages
  const protocolUsed = { ...state.protocolUsedThisRound };
  if (state.protocols[player] === 'VANGUARD') {
    protocolUsed[player] = { ...protocolUsed[player], vanguardAttackUsed: true };
  }
  if (state.protocols[player] === 'SILENT' && attacker.type === 'SUBMARINE' && attacker.isStealthed) {
    protocolUsed[player] = { ...protocolUsed[player], silentAttackUsed: true };
  }

  const logs: ActionLogEntry[] = [
    ...state.logs,
    {
      id: `attack-${Date.now()}`,
      round: state.round,
      player,
      type: 'ATTACK',
      text: `${player === 0 ? 'Blue' : 'Red'} ${attackerDef.name} attacked ${targetDef.name} dealing ${forecast.finalDamage} dmg. ${forecast.targetFinalHp <= 0 ? 'Target SUNK!' : `(Target HP: ${forecast.targetFinalHp}/${target.maxHp})`}`,
      timestamp: Date.now(),
    },
  ];

  const nextState: GameState = {
    ...state,
    ap: state.ap - 1,
    units: updatedUnits,
    protocolUsedThisRound: protocolUsed,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };

  const refreshed = refreshGameStateVisibility(nextState);
  return checkWinConditions(refreshed);
}

// Execute Unit Ability
export function executeAbility(
  state: GameState,
  unitId: string,
  targetCoord?: AxialCoord
): GameState {
  const unit = state.units.find((u) => u.id === unitId);
  if (!unit || unit.hasActed || unit.abilityCooldownRemaining > 0 || unit.empDisabledTimer > 0) {
    return state;
  }

  const unitDef = UNIT_DEFINITIONS[unit.type];
  if (state.ap < unitDef.abilityApCost) return state;

  const player = unit.owner;
  const protocol = state.protocols[player];
  let cooldown = unitDef.abilityCooldown;

  // Electronic Warfare protocol: Hacker-class cooldown -1 permanently
  if (protocol === 'ELECTRONIC_WARFARE' && unit.type === 'HACKER_SHIP') {
    cooldown = Math.max(1, cooldown - 1);
  }

  let updatedUnits = [...state.units];
  let logs = [...state.logs];
  let tempReveals0: TemporaryReveal[] = [];
  let tempReveals1: TemporaryReveal[] = [];

  switch (unit.type) {
    case 'DESTROYER': {
      // Sonar Sweep: Reveals 3-tile radius
      const reveal: TemporaryReveal = { center: { q: unit.q, r: unit.r }, radius: 3 };
      if (player === 0) tempReveals0.push(reveal);
      else tempReveals1.push(reveal);

      logs.push({
        id: `ability-sonar-${Date.now()}`,
        round: state.round,
        player,
        type: 'ABILITY',
        text: `${player === 0 ? 'Blue' : 'Red'} Destroyer activated Sonar Sweep, scanning a 3-tile perimeter.`,
        timestamp: Date.now(),
      });
      break;
    }

    case 'SUBMARINE': {
      // Dive: Stealth for 2 rounds
      updatedUnits = updatedUnits.map((u) =>
        u.id === unitId ? { ...u, isStealthed: true, stealthTimer: 2 } : u
      );
      logs.push({
        id: `ability-dive-${Date.now()}`,
        round: state.round,
        player,
        type: 'STEALTH',
        text: `${player === 0 ? 'Blue' : 'Red'} Submarine submerged (Dive Mode: 2 rounds stealth).`,
        timestamp: Date.now(),
      });
      break;
    }

    case 'BATTLESHIP': {
      // Naval Barrage: 45 direct dmg + 50% splash in 2-tile radius (3-tile if Siege)
      if (!targetCoord) return state;
      let splashRadius = 2;
      let revealUnit = false;
      if (protocol === 'SIEGE') {
        splashRadius += 1;
        revealUnit = true;
      }

      // Check all units in splash zone
      updatedUnits = updatedUnits.map((u) => {
        if (u.hp <= 0) return u;
        const dist = hexDistance({ q: u.q, r: u.r }, targetCoord);
        if (dist === 0) {
          // Direct hit
          const dmgResult = calculateCombatDamage(unit, u, state, { customBaseDamage: 45 });
          logs.push({
            id: `barrage-direct-${Date.now()}-${u.id}`,
            round: state.round,
            player,
            type: 'ABILITY',
            text: `Naval Barrage DIRECT HIT on ${UNIT_DEFINITIONS[u.type].name} for ${dmgResult.finalDamage} dmg!`,
            timestamp: Date.now(),
          });
          return { ...u, hp: dmgResult.targetFinalHp };
        } else if (dist <= splashRadius) {
          // Splash hit
          const dmgResult = calculateCombatDamage(unit, u, state, {
            customBaseDamage: 45,
            isAbilitySplash: true,
          });
          logs.push({
            id: `barrage-splash-${Date.now()}-${u.id}`,
            round: state.round,
            player,
            type: 'ABILITY',
            text: `Naval Barrage Splash hit on ${UNIT_DEFINITIONS[u.type].name} for ${dmgResult.finalDamage} dmg.`,
            timestamp: Date.now(),
          });
          return { ...u, hp: dmgResult.targetFinalHp };
        }
        return u;
      });

      if (revealUnit) {
        updatedUnits = updatedUnits.map((u) =>
          u.id === unitId ? { ...u, revealedUntilRoundEnd: true } : u
        );
      }
      break;
    }

    case 'CARRIER': {
      // Drone Recon / Airstrike
      if (!targetCoord) return state;
      const targetUnit = updatedUnits.find(
        (u) => u.hp > 0 && u.q === targetCoord.q && u.r === targetCoord.r && u.owner !== player
      );

      if (targetUnit) {
        // Targeted Airstrike: 30 direct precision dmg
        const dmgResult = calculateCombatDamage(unit, targetUnit, state, { customBaseDamage: 30 });
        updatedUnits = updatedUnits.map((u) =>
          u.id === targetUnit.id ? { ...u, hp: dmgResult.targetFinalHp } : u
        );
        logs.push({
          id: `airstrike-${Date.now()}`,
          round: state.round,
          player,
          type: 'ABILITY',
          text: `Carrier Precision Airstrike struck ${UNIT_DEFINITIONS[targetUnit.type].name} for ${dmgResult.finalDamage} dmg!`,
          timestamp: Date.now(),
        });
      } else {
        // Area Drone Recon: Reveals 4-tile AoE radius
        const reveal: TemporaryReveal = { center: targetCoord, radius: 4 };
        if (player === 0) tempReveals0.push(reveal);
        else tempReveals1.push(reveal);
        logs.push({
          id: `recon-${Date.now()}`,
          round: state.round,
          player,
          type: 'ABILITY',
          text: `Carrier deployed Drone Recon, revealing coordinates around (${axialToColRow(targetCoord.q, targetCoord.r).col}, ${axialToColRow(targetCoord.q, targetCoord.r).row}).`,
          timestamp: Date.now(),
        });
      }
      break;
    }

    case 'CORVETTE': {
      // EMP Pulse: 20 dmg + EMP disabled 1 round
      if (!targetCoord) return state;
      const targetUnit = updatedUnits.find(
        (u) => u.hp > 0 && u.q === targetCoord.q && u.r === targetCoord.r
      );
      if (targetUnit) {
        const dmgResult = calculateCombatDamage(unit, targetUnit, state, { customBaseDamage: 20 });
        updatedUnits = updatedUnits.map((u) =>
          u.id === targetUnit.id
            ? { ...u, hp: dmgResult.targetFinalHp, empDisabledTimer: 1 }
            : u
        );
        logs.push({
          id: `emp-${Date.now()}`,
          round: state.round,
          player,
          type: 'ABILITY',
          text: `Corvette triggered EMP Pulse on ${UNIT_DEFINITIONS[targetUnit.type].name} (${dmgResult.finalDamage} dmg + Systems Disabled for 1 round)!`,
          timestamp: Date.now(),
        });
      }
      break;
    }

    case 'HACKER_SHIP': {
      // Intercept Signals: Reveals all enemy cooldowns
      logs.push({
        id: `hack-${Date.now()}`,
        round: state.round,
        player,
        type: 'ABILITY',
        text: `Hacker Ship intercepted enemy telemetry! All enemy fleet cooldowns & statuses decrypted.`,
        timestamp: Date.now(),
      });
      break;
    }

    case 'DREADNOUGHT': {
      // Apocalypse Cannon: Massive 3-tile AoE (60 direct dmg, 30 splash)
      if (!targetCoord) return state;
      let splashRadius = 3;
      let revealUnit = false;
      if (protocol === 'SIEGE') {
        splashRadius += 1;
        revealUnit = true;
      }

      updatedUnits = updatedUnits.map((u) => {
        if (u.hp <= 0) return u;
        const dist = hexDistance({ q: u.q, r: u.r }, targetCoord);
        if (dist === 0) {
          const dmgResult = calculateCombatDamage(unit, u, state, { customBaseDamage: 60 });
          logs.push({
            id: `apoc-direct-${Date.now()}-${u.id}`,
            round: state.round,
            player,
            type: 'ABILITY',
            text: `APOCALYPSE CANNON DIRECT IMPACT on ${UNIT_DEFINITIONS[u.type].name} for ${dmgResult.finalDamage} CATASTROPHIC DMG!`,
            timestamp: Date.now(),
          });
          return { ...u, hp: dmgResult.targetFinalHp };
        } else if (dist <= splashRadius) {
          const dmgResult = calculateCombatDamage(unit, u, state, {
            customBaseDamage: 60,
            isAbilitySplash: true,
          });
          logs.push({
            id: `apoc-splash-${Date.now()}-${u.id}`,
            round: state.round,
            player,
            type: 'ABILITY',
            text: `Apocalypse Cannon shockwave hit ${UNIT_DEFINITIONS[u.type].name} for ${dmgResult.finalDamage} dmg.`,
            timestamp: Date.now(),
          });
          return { ...u, hp: dmgResult.targetFinalHp };
        }
        return u;
      });

      if (revealUnit) {
        updatedUnits = updatedUnits.map((u) =>
          u.id === unitId ? { ...u, revealedUntilRoundEnd: true } : u
        );
      }
      break;
    }
  }

  // Mark acting unit hasActed = true and set cooldown
  updatedUnits = updatedUnits.map((u) => {
    if (u.id === unitId) {
      return {
        ...u,
        hasActed: true,
        abilityCooldownRemaining: cooldown,
      };
    }
    return u;
  });

  const nextState: GameState = {
    ...state,
    ap: state.ap - unitDef.abilityApCost,
    units: updatedUnits,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };

  const refreshed = refreshGameStateVisibility(nextState, tempReveals0, tempReveals1);
  return checkWinConditions(refreshed);
}

// Execute Scan Command (Recon units)
export function executeScan(state: GameState, unitId: string): GameState {
  const unit = state.units.find((u) => u.id === unitId);
  if (!unit || unit.hasActed || state.ap < 1) return state;

  const unitDef = UNIT_DEFINITIONS[unit.type];
  if (!unitDef.isScout) return state;

  const player = unit.owner;
  const protocol = state.protocols[player];
  const scanRadius = unitDef.vision + 2;

  const tempReveal: TemporaryReveal = {
    center: { q: unit.q, r: unit.r },
    radius: scanRadius,
  };

  let logs = [
    ...state.logs,
    {
      id: `scan-${Date.now()}`,
      round: state.round,
      player,
      type: 'SCAN' as const,
      text: `${player === 0 ? 'Blue' : 'Red'} ${unitDef.name} conducted Radar Scan (${scanRadius}-tile perimeter).`,
      timestamp: Date.now(),
    },
  ];

  // Logistics protocol: reset hasMoved = false to grant bonus move
  const grantsBonusMove = protocol === 'LOGISTICS';
  if (grantsBonusMove) {
    logs.push({
      id: `logistics-${Date.now()}`,
      round: state.round,
      player,
      type: 'SYSTEM' as const,
      text: `Logistics Protocol triggered! ${unitDef.name} movement reset for bonus tactical maneuver.`,
      timestamp: Date.now(),
    });
  }

  const updatedUnits = state.units.map((u) => {
    if (u.id === unitId) {
      return {
        ...u,
        hasActed: true,
        hasMoved: grantsBonusMove ? false : u.hasMoved,
      };
    }
    return u;
  });

  const nextState: GameState = {
    ...state,
    ap: state.ap - 1,
    units: updatedUnits,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };

  const temp0 = player === 0 ? [tempReveal] : [];
  const temp1 = player === 1 ? [tempReveal] : [];
  return refreshGameStateVisibility(nextState, temp0, temp1);
}

// Execute Defend Command
export function executeDefend(state: GameState, unitId: string): GameState {
  const unit = state.units.find((u) => u.id === unitId);
  if (!unit || unit.hasActed || state.ap < 1) return state;

  const player = unit.owner;
  const unitDef = UNIT_DEFINITIONS[unit.type];
  const protocol = state.protocols[player];

  const updatedUnits = state.units.map((u) =>
    u.id === unitId ? { ...u, hasActed: true, isDefending: true } : u
  );

  const logs: ActionLogEntry[] = [
    ...state.logs,
    {
      id: `defend-${Date.now()}`,
      round: state.round,
      player,
      type: 'DEFEND',
      text: `${player === 0 ? 'Blue' : 'Red'} ${unitDef.name} assumed Defensive Stance (${protocol === 'OVERWATCH' ? '-75% incoming dmg' : '-50% incoming dmg'}).`,
      timestamp: Date.now(),
    },
  ];

  return {
    ...state,
    ap: state.ap - 1,
    units: updatedUnits,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };
}

// End Turn & End of Round Resolution
export function executeEndTurn(state: GameState): GameState {
  if (state.phase !== 'BATTLE') return state;

  const nextPlayer: PlayerId = state.activePlayer === 0 ? 1 : 0;

  // If activePlayer is 0, simply switch to Player 1's turn
  if (state.activePlayer === 0) {
    const nextState: GameState = {
      ...state,
      activePlayer: nextPlayer,
      ap: AP_PER_TURN,
      selectedUnitId: null,
      selectedAction: null,
      actionTargetCoords: [],
      logs: [
        ...state.logs,
        {
          id: `turn-p1-${Date.now()}`,
          round: state.round,
          player: 1,
          type: 'SYSTEM',
          text: `Red Fleet's turn (2 AP).`,
          timestamp: Date.now(),
        },
      ],
    };
    return refreshGameStateVisibility(nextState);
  }

  // If activePlayer is 1, END-OF-ROUND RESOLUTION TRIGGERS in exact order:
  let updatedUnits = [...state.units];
  let logs = [...state.logs];
  let captureProgress = { ...state.captureProgress };
  let fortressNullified = { ...state.fortressNullified };

  // 1. Cooldown Tick & EMP Disables
  updatedUnits = updatedUnits.map((u) => ({
    ...u,
    abilityCooldownRemaining: Math.max(0, u.abilityCooldownRemaining - 1),
    empDisabledTimer: Math.max(0, u.empDisabledTimer - 1),
  }));

  // 2. Flag Reset
  updatedUnits = updatedUnits.map((u) => ({
    ...u,
    hasMoved: false,
    hasActed: false,
    hasReacted: false,
    isDefending: false,
    revealedUntilRoundEnd: false,
  }));

  // 3. Stealth Timers
  updatedUnits = updatedUnits.map((u) => {
    if (u.isStealthed && u.stealthTimer > 0) {
      const remaining = u.stealthTimer - 1;
      if (remaining <= 0) {
        logs.push({
          id: `surface-${u.id}-${Date.now()}`,
          round: state.round,
          player: u.owner,
          type: 'STEALTH',
          text: `${u.owner === 0 ? 'Blue' : 'Red'} Submarine surfaced as dive tanks exhausted.`,
          timestamp: Date.now(),
        });
        return { ...u, isStealthed: false, stealthTimer: 0 };
      }
      return { ...u, stealthTimer: remaining };
    }
    return u;
  });

  // 4. Capture Progress
  // Blue CP (col 1, row 6) check for Red units
  const redOnBlueCp = updatedUnits.some(
    (u) => u.hp > 0 && u.owner === 1 && u.col === 1 && u.row === 6
  );
  if (redOnBlueCp) {
    if (state.protocols[0] === 'FORTRESS' && !fortressNullified[0]) {
      fortressNullified[0] = true;
      logs.push({
        id: `fortress-null-0-${Date.now()}`,
        round: state.round,
        player: 0,
        type: 'CAPTURE',
        text: `Blue Fortress Protocol active: Nullified Red capture attempt on Blue Control Point!`,
        timestamp: Date.now(),
      });
    } else {
      captureProgress[0] += 1;
      logs.push({
        id: `cap-p0-${Date.now()}`,
        round: state.round,
        player: 1,
        type: 'CAPTURE',
        text: `Red Fleet occupies Blue Control Point! Capture Progress: ${captureProgress[0]}/${WIN_CAPTURE_TURNS}.`,
        timestamp: Date.now(),
      });
    }
  }

  // Red CP (col 18, row 6) check for Blue units
  const blueOnRedCp = updatedUnits.some(
    (u) => u.hp > 0 && u.owner === 0 && u.col === 18 && u.row === 6
  );
  if (blueOnRedCp) {
    if (state.protocols[1] === 'FORTRESS' && !fortressNullified[1]) {
      fortressNullified[1] = true;
      logs.push({
        id: `fortress-null-1-${Date.now()}`,
        round: state.round,
        player: 1,
        type: 'CAPTURE',
        text: `Red Fortress Protocol active: Nullified Blue capture attempt on Red Control Point!`,
        timestamp: Date.now(),
      });
    } else {
      captureProgress[1] += 1;
      logs.push({
        id: `cap-p1-${Date.now()}`,
        round: state.round,
        player: 0,
        type: 'CAPTURE',
        text: `Blue Fleet occupies Red Control Point! Capture Progress: ${captureProgress[1]}/${WIN_CAPTURE_TURNS}.`,
        timestamp: Date.now(),
      });
    }
  }

  // 5. Ocean Current Push (+1 East for units ending turn on CURRENT tile)
  updatedUnits = updatedUnits.map((u) => {
    if (u.hp <= 0) return u;
    const tile = getHexTile(u.q, u.r);
    if (tile && tile.terrain === 'CURRENT') {
      const eastNeighbor = getEastNeighbor({ q: u.q, r: u.r });
      if (eastNeighbor) {
        const destTile = getHexTile(eastNeighbor.q, eastNeighbor.r);
        const isDestPassable = destTile && !TERRAIN_RULES[destTile.terrain].blocksMovement;
        const isDestOccupied = updatedUnits.some(
          (other) => other.hp > 0 && other.id !== u.id && other.q === eastNeighbor.q && other.r === eastNeighbor.r
        );

        if (isDestPassable && !isDestOccupied) {
          const { col: newCol, row: newRow } = axialToColRow(eastNeighbor.q, eastNeighbor.r);
          logs.push({
            id: `current-push-${u.id}-${Date.now()}`,
            round: state.round,
            player: u.owner,
            type: 'SYSTEM',
            text: `Ocean Current pushed ${u.owner === 0 ? 'Blue' : 'Red'} ${UNIT_DEFINITIONS[u.type].name} East to (${newCol}, ${newRow}).`,
            timestamp: Date.now(),
          });
          return {
            ...u,
            col: newCol,
            row: newRow,
            q: eastNeighbor.q,
            r: eastNeighbor.r,
          };
        }
      }
    }
    return u;
  });

  // 6. Protocol Reset
  const protocolUsedThisRound = {
    0: {},
    1: {},
  };

  // 7. Round Increment
  const nextRound = state.round + 1;
  logs.push({
    id: `round-inc-${Date.now()}`,
    round: nextRound,
    player: 0,
    type: 'SYSTEM',
    text: `Round ${nextRound} Begun. Blue Fleet's Turn (2 AP).`,
    timestamp: Date.now(),
  });

  const nextState: GameState = {
    ...state,
    round: nextRound,
    activePlayer: 0,
    ap: AP_PER_TURN,
    units: updatedUnits,
    captureProgress,
    fortressNullified,
    protocolUsedThisRound,
    selectedUnitId: null,
    selectedAction: null,
    actionTargetCoords: [],
    logs,
  };

  const refreshed = refreshGameStateVisibility(nextState);
  return checkWinConditions(refreshed);
}

// Check Victory Conditions
export function checkWinConditions(state: GameState): GameState {
  if (state.phase === 'END') return state;

  const blueAlive = state.units.some((u) => u.owner === 0 && u.hp > 0);
  const redAlive = state.units.some((u) => u.owner === 1 && u.hp > 0);

  // 1. Total Elimination
  if (!blueAlive && redAlive) {
    return {
      ...state,
      phase: 'END',
      winner: 1,
      winReason: 'ELIMINATION',
      logs: [
        ...state.logs,
        {
          id: `win-elim-1-${Date.now()}`,
          round: state.round,
          player: 1,
          type: 'SYSTEM',
          text: 'VICTORY! Red Fleet has completely eliminated the Blue Fleet!',
          timestamp: Date.now(),
        },
      ],
    };
  }

  if (!redAlive && blueAlive) {
    return {
      ...state,
      phase: 'END',
      winner: 0,
      winReason: 'ELIMINATION',
      logs: [
        ...state.logs,
        {
          id: `win-elim-0-${Date.now()}`,
          round: state.round,
          player: 0,
          type: 'SYSTEM',
          text: 'VICTORY! Blue Fleet has completely eliminated the Red Fleet!',
          timestamp: Date.now(),
        },
      ],
    };
  }

  // 2. Objective Capture (2 consecutive rounds held)
  if (state.captureProgress[0] >= WIN_CAPTURE_TURNS) {
    return {
      ...state,
      phase: 'END',
      winner: 1,
      winReason: 'CAPTURE',
      logs: [
        ...state.logs,
        {
          id: `win-cap-1-${Date.now()}`,
          round: state.round,
          player: 1,
          type: 'CAPTURE',
          text: 'STRATEGIC VICTORY! Red Fleet has held the Blue Control Point for 2 rounds!',
          timestamp: Date.now(),
        },
      ],
    };
  }

  if (state.captureProgress[1] >= WIN_CAPTURE_TURNS) {
    return {
      ...state,
      phase: 'END',
      winner: 0,
      winReason: 'CAPTURE',
      logs: [
        ...state.logs,
        {
          id: `win-cap-0-${Date.now()}`,
          round: state.round,
          player: 0,
          type: 'CAPTURE',
          text: 'STRATEGIC VICTORY! Blue Fleet has held the Red Control Point for 2 rounds!',
          timestamp: Date.now(),
        },
      ],
    };
  }

  return state;
}
