// src/lib/skins/registry/SkinRegistry.ts — Skin lookup / resolution for unit visuals

import type { UnitType } from '$lib/engine/state/types';
import type { Component } from 'svelte';

// Default skin imports
import * as DefaultSkins from '$lib/skins/default/index';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Faction = 'blue' | 'red';

/** Special skin-only unit types that don't exist in the game engine's UnitType. */
type SpecialSkinUnit = 'mine_layer' | 'control_point';

/** All unit types the skin system recognises — engine types plus special structures. */
type SkinUnitType = UnitType | SpecialSkinUnit;

type SkinKey = `${SkinUnitType}-${'ally' | 'enemy'}`;

// ---------------------------------------------------------------------------
// Default registry — maps every unit-type + faction variant to its component
// ---------------------------------------------------------------------------

const defaultRegistry: Record<SkinKey, Component> = {
	// Sea units
	'destroyer-ally': DefaultSkins.DestroyerAlly,
	'destroyer-enemy': DefaultSkins.DestroyerEnemy,
	'battleship-ally': DefaultSkins.BattleshipAlly,
	'battleship-enemy': DefaultSkins.BattleshipEnemy,
	'submarine-ally': DefaultSkins.SubmarineAlly,
	'submarine-enemy': DefaultSkins.SubmarineEnemy,
	'carrier-ally': DefaultSkins.CarrierAlly,
	'carrier-enemy': DefaultSkins.CarrierEnemy,
	'corvette-ally': DefaultSkins.CorvetteAlly,
	'corvette-enemy': DefaultSkins.CorvetteEnemy,
	'hacker_ship-ally': DefaultSkins.HackerShipAlly,
	'hacker_ship-enemy': DefaultSkins.HackerShipEnemy,
	'dreadnought-ally': DefaultSkins.DreadnoughtAlly,
	'dreadnought-enemy': DefaultSkins.DreadnoughtEnemy,

	// Land units
	'tank-ally': DefaultSkins.TankAlly,
	'tank-enemy': DefaultSkins.TankEnemy,
	'artillery-ally': DefaultSkins.ArtilleryAlly,
	'artillery-enemy': DefaultSkins.ArtilleryEnemy,
	'recon-ally': DefaultSkins.ReconAlly,
	'recon-enemy': DefaultSkins.ReconEnemy,
	'land_hacker-ally': DefaultSkins.LandHackerAlly,
	'land_hacker-enemy': DefaultSkins.LandHackerEnemy,
	'anti_air-ally': DefaultSkins.AntiAirAlly,
	'anti_air-enemy': DefaultSkins.AntiAirEnemy,
	'flame_tank-ally': DefaultSkins.FlameTankAlly,
	'flame_tank-enemy': DefaultSkins.FlameTankEnemy,
	'combat_drone-ally': DefaultSkins.CombatDroneAlly,
	'combat_drone-enemy': DefaultSkins.CombatDroneEnemy,

	// Amphibious units
	'marine_squad-ally': DefaultSkins.MarineSquadAlly,
	'marine_squad-enemy': DefaultSkins.MarineSquadEnemy,
	'hovercraft-ally': DefaultSkins.HovercraftAlly,
	'hovercraft-enemy': DefaultSkins.HovercraftEnemy,

	// Special structures
	'mine_layer-ally': DefaultSkins.MineLayerAlly,
	'mine_layer-enemy': DefaultSkins.MineLayerEnemy,
	'control_point-ally': DefaultSkins.ControlPointAlly,
	'control_point-enemy': DefaultSkins.ControlPointEnemy
};

// ---------------------------------------------------------------------------
// Runtime skin packs — allows lazy-loading premium skins later
// ---------------------------------------------------------------------------

const skinPacks: Record<string, Partial<Record<SkinKey, Component>>> = {
	default: defaultRegistry
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Check whether a specific skin key exists in a given pack.
 */
export function hasSkin(
	unitType: SkinUnitType,
	faction: Faction,
	skinPack: string = 'default'
): boolean {
	const factionKey = faction === 'blue' ? 'ally' : 'enemy';
	const key = `${unitType}-${factionKey}` as SkinKey;
	const pack = skinPacks[skinPack];
	if (!pack) return false;
	return key in pack && pack[key] !== undefined;
}

/**
 * Returns a skin pack id that actually provides this unit+faction, otherwise `default`.
 * Prevents a unit from carrying e.g. `benin_bronze` when that pack has no asset for it.
 */
export function normalizeSkinPack(
	unitType: SkinUnitType,
	faction: Faction,
	skinPack: string
): string {
	const t = skinPack.trim() || 'default';
	if (t === 'default') return 'default';
	if (!hasSkin(unitType, faction, t)) return 'default';
	return t;
}

/**
 * Resolve which Svelte component to render for a given unit.
 *
 * @param unitType  - The game unit type (e.g. 'destroyer', 'tank') or special skin type
 * @param faction   - 'blue' for ally, 'red' for enemy
 * @param skinPack  - Name of the skin pack to use (default: `default`)
 * @returns The Svelte component that should be rendered for this unit.
 */
export function resolveSkin(
	unitType: SkinUnitType,
	faction: Faction,
	skinPack: string = 'default'
): Component {
	const factionKey = faction === 'blue' ? 'ally' : 'enemy';
	const key = `${unitType}-${factionKey}` as SkinKey;
	const effective = normalizeSkinPack(unitType, faction, skinPack);

	const pack = skinPacks[effective] ?? defaultRegistry;
	return pack[key] ?? defaultRegistry[key] ?? DefaultSkins.Banner;
}

/**
 * Register a new skin pack at runtime.
 *
 * This enables lazy-loading of premium skin packs — the pack's components
 * can be dynamically imported and then registered here.
 *
 * @param packName - Unique name for the skin pack (e.g. 'premium', 'holiday')
 * @param skins    - Partial map of skin keys to Svelte components.
 *                   Any key not provided will fall back to the default pack.
 */
export function registerSkinPack(
	packName: string,
	skins: Partial<Record<SkinKey, Component>>
): void {
	skinPacks[packName] = skins;
}

/**
 * List all currently registered skin pack names.
 */
export function listSkinPacks(): string[] {
	return Object.keys(skinPacks);
}

// ---------------------------------------------------------------------------
// Re-export types for consumer convenience
// ---------------------------------------------------------------------------

export type { SkinUnitType, SpecialSkinUnit };

export {
	resolveMoveTrail,
	registerMoveTrailPack,
	trailStrokeWithFade
} from './moveTrail';
export type { MoveTrailPreset, MoveTrailKey } from './moveTrail';
