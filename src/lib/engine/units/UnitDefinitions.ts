/**
 * UnitDefinitions.ts — Unit roster data for Hex Naval Tactics.
 *
 * Owns ALL base unit stat definitions. This is the single source of truth
 * for every unit's intrinsic stats (HP, move, range, damage, vision,
 * ability name, ability cooldown, ability cost, and category).
 *
 * No logic lives here — only data declarations.
 */

import type { BaseUnitStats, UnitType } from '../state/types';

// ---------------------------------------------------------------------------
// Sea Units
// ---------------------------------------------------------------------------

const DESTROYER: BaseUnitStats = {
	type: 'destroyer',
	hp: 90,
	move: 4,
	range: 2,
	damage: 25,
	vision: 4,
	abilityName: 'Sonar Sweep',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'sea'
};

const BATTLESHIP: BaseUnitStats = {
	type: 'battleship',
	hp: 180,
	move: 2,
	range: 4,
	damage: 45,
	vision: 3,
	abilityName: 'Naval Barrage',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'sea'
};

const SUBMARINE: BaseUnitStats = {
	type: 'submarine',
	hp: 70,
	move: 3,
	range: 2,
	damage: 50, // 50 when stealthed, 30 when not — base value is stealthed damage
	vision: 2,
	abilityName: 'Dive',
	abilityCooldown: 4,
	abilityCost: 1,
	category: 'sea'
};

const CARRIER: BaseUnitStats = {
	type: 'carrier',
	hp: 140,
	move: 2,
	range: 1,
	damage: 15,
	vision: 6,
	abilityName: 'Drone Recon/Airstrike', // Two modes: Drone Recon (1 AP) and Airstrike (1 AP)
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'sea'
};

const CORVETTE: BaseUnitStats = {
	type: 'corvette',
	hp: 100,
	move: 4,
	range: 2,
	damage: 20,
	vision: 3,
	abilityName: 'EMP Pulse',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'sea'
};

const HACKER_SHIP: BaseUnitStats = {
	type: 'hacker_ship',
	hp: 80,
	move: 3,
	range: 2,
	damage: 15,
	vision: 5,
	abilityName: 'Intercept Signals',
	abilityCooldown: 4,
	abilityCost: 1,
	category: 'sea'
};

const DREADNOUGHT: BaseUnitStats = {
	type: 'dreadnought',
	hp: 220,
	move: 1,
	range: 5,
	damage: 60,
	vision: 4,
	abilityName: 'Apocalypse Cannon',
	abilityCooldown: 5,
	abilityCost: 2, // Massive AoE — costs 2 AP
	category: 'sea'
};

// ---------------------------------------------------------------------------
// Land Units
// ---------------------------------------------------------------------------

const TANK: BaseUnitStats = {
	type: 'tank',
	hp: 160,
	move: 3,
	range: 2,
	damage: 40,
	vision: 3,
	abilityName: 'Armor Push',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'land'
};

const ARTILLERY: BaseUnitStats = {
	type: 'artillery',
	hp: 80,
	move: 2,
	range: 5,
	damage: 45,
	vision: 4,
	abilityName: 'Cluster Strike',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'land'
};

const RECON: BaseUnitStats = {
	type: 'recon',
	hp: 70,
	move: 5,
	range: 2,
	damage: 20,
	vision: 6,
	abilityName: 'Mark Target',
	abilityCooldown: 2,
	abilityCost: 1,
	category: 'land'
};

const LAND_HACKER: BaseUnitStats = {
	type: 'land_hacker',
	hp: 75,
	move: 3,
	range: 3,
	damage: 10,
	vision: 5,
	abilityName: 'Radar Breach',
	abilityCooldown: 4,
	abilityCost: 1,
	category: 'land'
};

const ANTI_AIR: BaseUnitStats = {
	type: 'anti_air',
	hp: 110,
	move: 2,
	range: 4,
	damage: 25,
	vision: 4,
	abilityName: 'Drone Jam',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'land'
};

const FLAME_TANK: BaseUnitStats = {
	type: 'flame_tank',
	hp: 140,
	move: 3,
	range: 1,
	damage: 50, // AoE splash — base damage value
	vision: 3,
	abilityName: 'Napalm Burst',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'land'
};

const COMBAT_DRONE: BaseUnitStats = {
	type: 'combat_drone',
	hp: 60,
	move: 5,
	range: 2,
	damage: 20,
	vision: 5,
	abilityName: 'Quick Strike',
	abilityCooldown: 2,
	abilityCost: 1,
	category: 'land'
};

// ---------------------------------------------------------------------------
// Amphibious Units (future-proofed, not yet active)
// ---------------------------------------------------------------------------

const MARINE_SQUAD: BaseUnitStats = {
	type: 'marine_squad',
	hp: 100,
	move: 3,
	range: 2,
	damage: 30,
	vision: 4,
	abilityName: 'Boarding Assault',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'amphibious'
};

const HOVERCRAFT: BaseUnitStats = {
	type: 'hovercraft',
	hp: 120,
	move: 5,
	range: 1,
	damage: 20,
	vision: 4,
	abilityName: 'Rapid Deployment',
	abilityCooldown: 3,
	abilityCost: 1,
	category: 'amphibious'
};

// ---------------------------------------------------------------------------
// Land Units (continued)
// ---------------------------------------------------------------------------

const MINE_LAYER: BaseUnitStats = {
	type: 'mine_layer',
	hp: 80,
	move: 3,
	range: 2,
	damage: 20,
	vision: 3,
	abilityName: 'Deploy Mine',
	abilityCooldown: 2,
	abilityCost: 1,
	category: 'land'
};

// ---------------------------------------------------------------------------
// Unit Definitions Record
// ---------------------------------------------------------------------------

/**
 * Complete roster of all unit definitions, keyed by UnitType.
 * This is the single source of truth for base unit stats.
 */
export const UNIT_DEFINITIONS: Record<UnitType, BaseUnitStats> = {
	// Sea
	destroyer: DESTROYER,
	battleship: BATTLESHIP,
	submarine: SUBMARINE,
	carrier: CARRIER,
	corvette: CORVETTE,
	hacker_ship: HACKER_SHIP,
	dreadnought: DREADNOUGHT,
	// Land
	tank: TANK,
	artillery: ARTILLERY,
	recon: RECON,
	land_hacker: LAND_HACKER,
	anti_air: ANTI_AIR,
	flame_tank: FLAME_TANK,
	combat_drone: COMBAT_DRONE,
	mine_layer: MINE_LAYER,
	// Amphibious (future-proofed, not yet active)
	marine_squad: MARINE_SQUAD,
	hovercraft: HOVERCRAFT
};
