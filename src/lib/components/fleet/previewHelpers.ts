/**
 * previewHelpers.ts
 *
 * Pure utility functions for the fleet preview system.
 * No animation engine imports — coordinate and description helpers only.
 *
 * All non-animation helpers extracted from PreviewAnimationController.ts
 * so they remain accessible while the bridge replaces the scheduling code.
 */

import type { UnitType, HexCoord } from '$lib/engine/state/types';
import { hexNeighbors, hexNeighborsInBounds, hexesInRangeInBounds } from '$lib/engine/map/HexMath';
import {
	BARRAGE_RADIUS,
	APOCALYPSE_RADIUS,
	CLUSTER_RADIUS,
	SONAR_RADIUS
} from '$lib/engine/state/constants';
import { UNIT_DEFINITIONS } from '$lib/engine/units/UnitDefinitions';

/** Axial bounds of the fleet ability preview mini-map (must match `PreviewMiniMap`). */
const PREVIEW_MAP_COLS = 7;
const PREVIEW_MAP_ROWS = 5;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type PreviewTab = 'ability' | 'attack' | 'defend' | 'reaction';

/** Backwards-compatible alias — consumers outside the fleet directory use this. */
export type PreviewType = PreviewTab;

export interface AbilityTraits {
	isAoe: boolean;
	aoeRadius: number; // 1 or 2 hexes
	isSweep: boolean; // rotating reveal (Destroyer Sonar, Carrier Drone Recon)
	isUtility: boolean; // no direct damage (EMP, Intercept Signals, Radar Breach, Mark Target, Dive)
}

// ---------------------------------------------------------------------------
// AoE ability lookup
// ---------------------------------------------------------------------------

const aoeAbilities: Partial<Record<UnitType, { isAoe: boolean; radius: number }>> = {
	battleship: { isAoe: true, radius: 2 },
	dreadnought: { isAoe: true, radius: 2 },
	artillery: { isAoe: true, radius: 2 },
	flame_tank: { isAoe: true, radius: 1 }
};

// ---------------------------------------------------------------------------
// Ally Hex Resolution (per-unit canonical positions matching the 7×5 preview grid)
// ---------------------------------------------------------------------------

/**
 * Returns the hex the ally unit should be placed on for a given unit type.
 * Positions match the reference HTML prototype's 7-column × 5-row grid layout.
 * Ally is always somewhere in the left half; enemy appears to its right.
 */
export function resolveAllyHex(unitType: UnitType): HexCoord {
	const positions: Partial<Record<UnitType, HexCoord>> = {
		destroyer: { q: 2, r: 2 },
		battleship: { q: 1, r: 2 },
		submarine: { q: 3, r: 2 },
		carrier: { q: 1, r: 2 },
		corvette: { q: 2, r: 2 },
		hacker_ship: { q: 2, r: 2 },
		dreadnought: { q: 1, r: 2 },
		tank: { q: 2, r: 2 },
		artillery: { q: 1, r: 3 },
		recon: { q: 2, r: 2 },
		land_hacker: { q: 2, r: 2 },
		anti_air: { q: 2, r: 2 },
		flame_tank: { q: 3, r: 2 },
		combat_drone: { q: 1, r: 2 },
		marine_squad: { q: 2, r: 2 },
		hovercraft: { q: 1, r: 2 },
		mine_layer: { q: 2, r: 2 }
	};
	return positions[unitType] ?? { q: 2, r: 2 };
}

// ---------------------------------------------------------------------------
// Enemy Hex Resolution
// ---------------------------------------------------------------------------

/**
 * Returns the hex the enemy unit should be placed on for a given tab.
 * Derived from the unit's actual range stat so attack previews show realistic geometry.
 *
 * The 7×5 preview grid uses axial coords. Ally position is determined by
 * resolveAllyHex; enemy q is clamped to [allyQ+1, 6] to stay within the grid.
 */
export function resolveEnemyHex(
	unitType: UnitType,
	tab: PreviewTab,
	allyHex?: HexCoord
): HexCoord {
	const stats = UNIT_DEFINITIONS[unitType];
	const ally = allyHex ?? resolveAllyHex(unitType);
	const allyQ = ally.q;
	const allyR = ally.r;

	if (!stats) return { q: Math.min(allyQ + 2, 6), r: allyR };

	const clamp = (v: number) => Math.max(allyQ + 1, Math.min(6, v));

	switch (tab) {
		case 'attack':
			return { q: clamp(allyQ + stats.range), r: allyR };

		case 'ability': {
			const aoe = aoeAbilities[unitType];
			if (aoe?.isAoe) {
				return { q: clamp(allyQ + aoe.radius + 1), r: allyR };
			}
			const traits = resolveAbilityTraits(unitType);
			if (traits.isSweep) {
				return { q: clamp(allyQ + stats.range + 1), r: allyR };
			}
			if (traits.isUtility) {
				return { q: clamp(allyQ + stats.range), r: allyR };
			}
			return { q: clamp(allyQ + stats.range + 1), r: allyR };
		}

		case 'defend':
			return { q: clamp(allyQ + stats.range + 1), r: allyR };

		case 'reaction':
			// Enemy just inside range during animation
			return { q: clamp(allyQ + 1), r: allyR };

		default:
			return { q: Math.min(allyQ + 2, 6), r: allyR };
	}
}

// ---------------------------------------------------------------------------
// AoE Hex Resolution
// ---------------------------------------------------------------------------

/**
 * Returns AoE hex positions for ability-tab previews.
 *
 * Hex-target barrages (battleship, dreadnought, artillery) use the same disk as
 * {@link computeAoEHexes} in combat: all hexes within `radius` of `center` (the
 * preview target hex, usually the enemy), clipped to the 7×5 preview grid.
 * Other units keep bespoke layouts (sonar disk, carrier hub, self-centered napalm, etc.).
 */
export function resolveAoEHexes(unitType: UnitType, center: HexCoord): HexCoord[] {
	if (unitType === 'submarine') return [];

	if (unitType === 'battleship') {
		return hexesInRangeInBounds(center, BARRAGE_RADIUS, PREVIEW_MAP_COLS, PREVIEW_MAP_ROWS);
	}
	if (unitType === 'dreadnought') {
		return hexesInRangeInBounds(center, APOCALYPSE_RADIUS, PREVIEW_MAP_COLS, PREVIEW_MAP_ROWS);
	}
	if (unitType === 'artillery') {
		return hexesInRangeInBounds(center, CLUSTER_RADIUS, PREVIEW_MAP_COLS, PREVIEW_MAP_ROWS);
	}

	// Radius-1 splash: true axial neighbors of the caster (preview grid).
	if (unitType === 'flame_tank') {
		const ally = resolveAllyHex(unitType);
		return hexNeighborsInBounds(ally, PREVIEW_MAP_COLS, PREVIEW_MAP_ROWS);
	}

	const ally = resolveAllyHex(unitType);
	const aq = ally.q;
	const ar = ally.r;

	const aoeUnits: Partial<Record<UnitType, HexCoord[]>> = {
		/** Sonar disk clipped to the preview grid — matches combat {@link SONAR_RADIUS}. */
		destroyer: hexesInRangeInBounds(ally, SONAR_RADIUS, PREVIEW_MAP_COLS, PREVIEW_MAP_ROWS),
		carrier: (() => {
			const hub: HexCoord = { q: Math.min(Math.max(aq + 3, 0), 6), r: ar };
			const inBounds = (h: HexCoord) => h.q >= 0 && h.q <= 6 && h.r >= 0 && h.r <= 4;
			return [hub, ...hexNeighbors(hub).filter(inBounds)];
		})(),
		mine_layer: (() => {
			const hub: HexCoord = { q: aq, r: ar };
			const east = hexNeighbors(hub).find(
				(h) => h.q > hub.q && h.q >= 0 && h.q <= 6 && h.r >= 0 && h.r <= 4
			);
			return east ? [east] : [{ q: Math.min(aq + 1, 6), r: ar }];
		})(),
		hacker_ship: [
			{ q: Math.min(aq + 3, 6), r: ar },
			{ q: Math.min(aq + 4, 6), r: Math.max(ar - 1, 0) }
		],
		land_hacker: [
			{ q: Math.min(aq + 3, 6), r: ar },
			{ q: Math.min(aq + 2, 6), r: Math.min(ar + 1, 4) }
		]
	};
	return (aoeUnits[unitType] ?? [{ q: Math.min(aq + 3, PREVIEW_MAP_COLS - 1), r: ar }]).map(
		(h) => ({
			q: Math.min(Math.max(h.q, 0), PREVIEW_MAP_COLS - 1),
			r: Math.min(Math.max(h.r, 0), PREVIEW_MAP_ROWS - 1)
		})
	);
}

// ---------------------------------------------------------------------------
// Island Tile Placement
// ---------------------------------------------------------------------------

/**
 * Compute island tile positions for the 7×5 mini-map.
 * Islands fill the top and bottom rows near the midpoint between ally and
 * enemy so they never overlap with either unit.
 */
export function resolveIslandHexes(allyHex: HexCoord, enemyHex: HexCoord): HexCoord[] {
	const midQ = Math.floor((allyHex.q + enemyHex.q) / 2);
	const islands: HexCoord[] = [
		{ q: midQ, r: 0 },
		{ q: midQ, r: 4 }
	];
	return islands.filter(
		(h) =>
			!(h.q === allyHex.q && h.r === allyHex.r) &&
			!(h.q === enemyHex.q && h.r === enemyHex.r)
	);
}

// ---------------------------------------------------------------------------
// Ability Traits Resolution
// ---------------------------------------------------------------------------

export function resolveAbilityTraits(unitType: UnitType): AbilityTraits {
	const traits: Partial<Record<UnitType, AbilityTraits>> = {
		destroyer: { isAoe: false, aoeRadius: 1, isSweep: true, isUtility: true },
		battleship: { isAoe: true, aoeRadius: 2, isSweep: false, isUtility: false },
		submarine: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		carrier: { isAoe: false, aoeRadius: 1, isSweep: true, isUtility: true },
		corvette: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		hacker_ship: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		dreadnought: { isAoe: true, aoeRadius: 3, isSweep: false, isUtility: false },
		tank: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		artillery: { isAoe: true, aoeRadius: 2, isSweep: false, isUtility: false },
		recon: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		land_hacker: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		anti_air: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: false },
		flame_tank: { isAoe: true, aoeRadius: 1, isSweep: false, isUtility: false },
		combat_drone: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: false },
		mine_layer: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: true },
		marine_squad: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: false },
		hovercraft: { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: false }
	};
	return traits[unitType] ?? { isAoe: false, aoeRadius: 1, isSweep: false, isUtility: false };
}

// ---------------------------------------------------------------------------
// Collateral Enemy Hexes (for AoE previews)
// ---------------------------------------------------------------------------

/**
 * Legacy fixed pattern for AoE splash markers — inaccurate vs real combat disks.
 * Prefer {@link resolveAoEHexes} + the same list for map markers and animation.
 */
export function getCollateralHexes(enemyQ: number): HexCoord[] {
	return [
		{ q: enemyQ, r: 1 },
		{ q: enemyQ, r: 3 }
	];
}

// ---------------------------------------------------------------------------
// Range Ring Data
// ---------------------------------------------------------------------------

export type RangeRingType = 'attack' | 'ability' | 'reaction';

/**
 * Get the range radius to display as a ring overlay for a given preview type.
 */
export function getRangeRadius(previewType: PreviewTab, unitType: UnitType): number {
	const stats = UNIT_DEFINITIONS[unitType];
	if (!stats) return 1;

	switch (previewType) {
		case 'attack':
			return stats.range;
		case 'ability': {
			const traits = resolveAbilityTraits(unitType);
			if (traits.isAoe) return traits.aoeRadius + 1;
			return stats.range;
		}
		case 'defend':
			return 1;
		case 'reaction':
			return stats.range;
	}
}

/**
 * Get the range ring color for a preview type.
 */
export function getRangeRingColor(previewType: PreviewTab): string {
	switch (previewType) {
		case 'attack':
			return 'var(--primary)';
		case 'ability':
			return 'var(--gold)';
		case 'defend':
			return 'var(--green)';
		case 'reaction':
			return 'var(--gold)';
	}
}

// ---------------------------------------------------------------------------
// Description Generators
// ---------------------------------------------------------------------------

/** Unit-specific description strings for the ability tab. */
export function getAbilityPreviewDescription(unitType: UnitType): string {
	const descriptions: Partial<Record<UnitType, string>> = {
		destroyer:
			'Sonar Sweep reveals all units within a 3-tile radius, cutting through fog of war and exposing hidden submarines.',
		battleship:
			'Naval Barrage saturates a 2-tile AoE with concentrated fire. Ideal for breaking clustered enemy formations.',
		submarine:
			"Dive cloaks the submarine for 2 full rounds. Only a Destroyer's Sonar or an adjacent scan can uncover it.",
		carrier:
			'Drone Recon extends vision and can be upgraded to Airstrike, dealing damage to a targeted hex from safety.',
		corvette:
			"EMP Pulse disables the target's ability for 1 round, buying critical time against high-cooldown threats.",
		hacker_ship:
			'Intercept Signals exposes enemy cooldown timers — letting your team time attacks perfectly.',
		dreadnought:
			'Apocalypse Cannon fires a devastating AoE blast with the widest radius in the fleet. Requires careful positioning.',
		tank: 'Armor Push grants immunity to reaction attacks this turn — perfect for storming fortified positions.',
		artillery:
			'Cluster Strike rains shells across a 2-tile AoE at exceptional range. Safe, lethal, slow.',
		recon:
			'Mark Target paints an enemy unit. The next allied attack against it deals bonus damage.',
		land_hacker:
			"Radar Breach reveals the enemy's movement paths and active cooldowns — intelligence is power.",
		anti_air:
			'Drone Jam disrupts aerial reconnaissance and scan abilities, blinding enemy sensor networks.',
		flame_tank:
			'Napalm Burst engulfs adjacent hexes in fire. Devastating at close quarters but requires commitment.',
		combat_drone:
			'Quick Strike lets the drone attack and then immediately reposition — a lethal hit-and-run.',
		mine_layer:
			'Deploy Mine places an explosive trap on an adjacent hex. Enemies that move onto it take heavy damage.',
		marine_squad:
			'Boarding Assault lets marines close the gap and strike with devastating melee force.',
		hovercraft:
			'Rapid Deployment repositions the hovercraft across the map — unmatched tactical mobility.'
	};
	return (
		descriptions[unitType] ?? "Activate this unit's special ability to turn the tide of battle."
	);
}

/** Attack preview description derived from unit stats. */
export function getAttackPreviewDescription(unitType: UnitType): string {
	const stats = UNIT_DEFINITIONS[unitType];
	if (!stats) return 'Standard attack against an enemy unit within range.';
	return `Fires a standard attack at range ${stats.range}, dealing ${stats.damage} base damage to the target.`;
}

/** Defend preview description per unit type. */
export function getDefendPreviewDescription(unitType: UnitType): string {
	const descriptions: Partial<Record<UnitType, string>> = {
		destroyer:
			"Enters defensive stance, reducing incoming damage by 30% for one round. The destroyer's hull absorbs the hit.",
		battleship:
			"Armor plating engages — 30% damage reduction for one round. The battleship's thick armor shrugs off lighter attacks.",
		submarine:
			'Defensive posture reduces damage by 30%. A surfaced submarine is vulnerable, but its hull still offers protection.',
		carrier:
			'Deflectors activate — 30% damage reduction for one round. The carrier relies on its escort screen for protection.',
		corvette:
			'Evasion stance — 30% damage reduction for one round. The corvette weaves to avoid incoming fire.',
		hacker_ship:
			'Defensive protocols — 30% damage reduction. The hacker ship relies on electronic countermeasures for survival.',
		dreadnought:
			"Fortress mode — 30% damage reduction for one round. The dreadnought's massive hull absorbs punishment.",
		tank: 'Hull down — 30% damage reduction for one round. The tank locks its tracks and braces for impact.',
		artillery:
			'Defensive repositioning — 30% damage reduction. Artillery shifts to a protected firing stance.',
		recon:
			'Evasive maneuvers — 30% damage reduction for one round. The recon vehicle uses speed to avoid hits.',
		land_hacker:
			'Cyber-shield — 30% damage reduction. The hacker deploys electronic countermeasures.',
		anti_air:
			'Point defense — 30% damage reduction for one round. Anti-air activates close-in weapon systems.',
		flame_tank:
			'Heat shielding — 30% damage reduction. The flame tank hunkers behind its armored plating.',
		combat_drone: 'Evasive protocols — 30% damage reduction. The drone executes evasive maneuvers.',
		mine_layer:
			'Deployed armor — 30% damage reduction for one round. The mine layer locks down its position.',
		marine_squad:
			'Defensive formation — 30% damage reduction. The marines take cover and brace for impact.',
		hovercraft:
			'Hover evasion — 30% damage reduction for one round. The hovercraft uses its speed to dodge incoming fire.'
	};
	return (
		descriptions[unitType] ??
		'Enters defensive stance, reducing incoming damage by 30% for one round.'
	);
}

/** Reaction preview description derived from unit stats. */
export function getReactionPreviewDescription(unitType: UnitType): string {
	const stats = UNIT_DEFINITIONS[unitType];
	if (!stats) return 'Triggers a reaction attack when an enemy enters an adjacent hex.';
	return `When an enemy unit moves into an adjacent hex, this unit fires a reaction attack for ${Math.ceil(stats.damage * 0.6)} damage — 60% of its base attack power.`;
}

/** Tab description title for a preview type and unit. */
export function getPreviewTitle(previewType: PreviewTab, unitType: UnitType): string {
	const stats = UNIT_DEFINITIONS[unitType];
	switch (previewType) {
		case 'ability':
			return stats ? `ABILITY — ${(stats.abilityName ?? '').toUpperCase()}` : 'ABILITY';
		case 'attack':
			return 'STANDARD ATTACK';
		case 'defend':
			return 'DEFEND STANCE';
		case 'reaction':
			return 'REACTION ATTACK';
	}
}

/** Mechanical detail bullets for a preview type and unit. */
export function getPreviewDetails(previewType: PreviewTab, unitType: UnitType): string[] {
	const stats = UNIT_DEFINITIONS[unitType];
	if (!stats) return [];

	switch (previewType) {
		case 'ability': {
			const traits = resolveAbilityTraits(unitType);
			const bullets: string[] = [];
			if (traits.isAoe) {
				bullets.push(`AoE radius: ${traits.aoeRadius} hex${traits.aoeRadius > 1 ? 'es' : ''}`);
			}
			bullets.push(`Range: ${stats.range} hex${stats.range > 1 ? 'es' : ''}`);
			bullets.push(
				`Cooldown: ${stats.abilityCooldown} round${stats.abilityCooldown > 1 ? 's' : ''}`
			);
			if (traits.isSweep) {
				bullets.push('Effect: Area reveal / sweep');
			}
			if (traits.isUtility) {
				bullets.push('Type: Utility — no direct damage');
			}
			return bullets;
		}
		case 'attack':
			return [
				`Base damage: ${stats.damage}`,
				`Attack range: ${stats.range} hex${stats.range > 1 ? 'es' : ''}`
			];
		case 'defend':
			return [
				'Damage reduction: −30% incoming damage',
				'Duration: 1 round',
				'Protects against the next incoming attack'
			];
		case 'reaction': {
			const reactionDmg = Math.ceil(stats.damage * 0.6);
			return [
				`Reaction damage: ${reactionDmg} (60% of base)`,
				'Trigger: enemy enters/exits adjacent hex',
				'Can fire once per round'
			];
		}
	}
}

// ---------------------------------------------------------------------------
// Unit Slug → UnitType Mapping
// ---------------------------------------------------------------------------

const slugToTypeMap: Record<string, UnitType> = {
	destroyer: 'destroyer',
	battleship: 'battleship',
	submarine: 'submarine',
	carrier: 'carrier',
	corvette: 'corvette',
	'hacker-ship': 'hacker_ship',
	dreadnought: 'dreadnought',
	tank: 'tank',
	artillery: 'artillery',
	recon: 'recon',
	'land-hacker': 'land_hacker',
	'anti-air': 'anti_air',
	'flame-tank': 'flame_tank',
	'combat-drone': 'combat_drone',
	'mine-layer': 'mine_layer',
	'marine-squad': 'marine_squad',
	hovercraft: 'hovercraft'
};

/**
 * Convert a URL slug (hyphenated) to a UnitType (underscored).
 * Returns undefined if the slug is not recognized.
 */
export function slugToUnitType(slug: string): UnitType | undefined {
	return slugToTypeMap[slug];
}
