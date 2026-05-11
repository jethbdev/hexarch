/**
 * PreviewAnimationBridge.ts
 *
 * Builds a valid AnimationContext from preview-panel inputs and calls the
 * correct AnimationProvider method for the active tab.
 *
 * This is the ONLY code that knows about the animation engine API. The
 * Svelte components remain coordinate-only; animation logic lives in providers.
 */

import { resolveAnimationProvider } from '$lib/animations/AnimationRegistry';
import { clearAllTimers } from '$lib/animations/AnimationScheduler';
import { hexToScreen, type HexAxialClipBounds } from '$lib/engine/map/HexMath';
import { UNIT_DEFINITIONS } from '$lib/engine/units/UnitDefinitions';
import type { AnimationContext, AnimationColors, UnitMeta } from '$lib/animations/types';
import type { UnitType, HexCoord } from '$lib/engine/state/types';

export type PreviewTab = 'ability' | 'attack' | 'defend' | 'reaction';

/** Backwards-compatible alias — consumers outside the fleet directory use this. */
export type PreviewType = PreviewTab;

export interface PreviewBridgeParams {
	svg: SVGSVGElement; // the <svg> in PreviewMiniMap
	unitType: UnitType;
	skinKey: string; // e.g. 'default'
	faction: 'ally' | 'enemy'; // the unit being previewed is always 'ally'
	allyHex: HexCoord; // fixed position on the 5×5 grid
	enemyHex: HexCoord; // varies per tab (see resolveEnemyHex)
	aoeHexes?: HexCoord[]; // extra AoE positions for ability tab
	hexRadius: number; // mini-map hex radius (smaller than main map)
	tab: PreviewTab;
	/** Optional ref to the SVG <g> hosting the ally skin (for transforms). */
	unitEl?: SVGGElement;
	/** Optional ref to the enemy token <g>. If omitted, the provider/helpers
	 *  may create one. */
	enemyEl?: SVGGElement;
}

/** Axial bounds of the fleet preview mini-map (7×5), used to clip range outlines. */
const PREVIEW_HEX_CLIP: HexAxialClipBounds = {
	minQ: 0,
	minR: 0,
	maxQExclusive: 7,
	maxRExclusive: 5
};

// ---------------------------------------------------------------------------
// Unit classification (used by generic tab animations)
// ---------------------------------------------------------------------------

const SEA_UNITS = new Set<UnitType>([
	'destroyer',
	'battleship',
	'submarine',
	'carrier',
	'corvette',
	'hacker_ship',
	'dreadnought'
]);

/** Default accent color per unit type (matches the HTML reference UI). */
const UNIT_ACCENT: Partial<Record<UnitType, string>> = {
	destroyer: '#00e5ff',
	battleship: '#ff3355',
	submarine: '#a855f7',
	carrier: '#22ee88',
	corvette: '#ff7722',
	hacker_ship: '#00e5ff',
	dreadnought: '#ff3355',
	tank: '#ff3355',
	artillery: '#ff7722',
	recon: '#22ee88',
	land_hacker: '#00e5ff',
	anti_air: '#ffcc44',
	flame_tank: '#ff7722',
	combat_drone: '#22ee88',
	marine_squad: '#ff3355',
	hovercraft: '#22ee88',
	mine_layer: '#a855f7'
};

function buildUnitMeta(unitType: UnitType): UnitMeta {
	const stats = UNIT_DEFINITIONS[unitType];
	return {
		range: stats?.range,
		damage: stats?.damage,
		accent: UNIT_ACCENT[unitType] ?? '#3b82f6',
		isSea: SEA_UNITS.has(unitType)
	};
}

/**
 * Cancel any running timers, build the AnimationContext, and fire the
 * appropriate AnimationProvider method for the given tab.
 *
 * Returns the estimated total duration in ms (used by the caller to
 * schedule auto-replay).
 */
export function runPreview(params: PreviewBridgeParams): number {
	clearAllTimers();

	const {
		svg,
		unitType,
		skinKey,
		faction,
		allyHex,
		enemyHex,
		aoeHexes = [],
		hexRadius,
		tab,
		unitEl,
		enemyEl
	} = params;

	const unitPos = hexToScreen(allyHex.q, allyHex.r, hexRadius);
	const targetPos = hexToScreen(enemyHex.q, enemyHex.r, hexRadius);
	const aoePositions = aoeHexes.map((h) => hexToScreen(h.q, h.r, hexRadius));

	const isAlly = faction === 'ally';
	const unitMeta = buildUnitMeta(unitType);
	const colors: AnimationColors = {
		primary: unitMeta.accent ?? (isAlly ? '#3b82f6' : '#ff3355'),
		secondary: isAlly ? '#1d4ed8' : '#cc2244',
		impact: '#ff7722',
		text: '#e8f4ff'
	};

	const ctx: AnimationContext = {
		svg,
		unit: unitPos,
		target: targetPos,
		aoeHexes: aoePositions,
		colors,
		skinKey,
		faction,
		unitEl,
		enemyEl,
		unitMeta,
		hexRadius,
		allyHex,
		enemyHex,
		previewHexClip: PREVIEW_HEX_CLIP
	};

	const provider = resolveAnimationProvider(unitType, skinKey);

	switch (tab) {
		case 'ability':
			provider.ability?.(ctx);
			break;
		case 'attack':
			provider.attack?.(ctx);
			break;
		case 'defend':
			provider.defend?.(ctx);
			break;
		case 'reaction':
			provider.reaction?.(ctx);
			break;
	}

	// Return estimated duration per tab so callers can auto-replay
	const durations: Record<PreviewTab, number> = {
		ability: 2800,
		attack: 2200,
		defend: 2600,
		reaction: 3000
	};
	return durations[tab];
}

/**
 * Re-export helper functions from previewHelpers.ts so that consumers
 * importing from PreviewAnimationBridge get the full public API surface
 * that previously came from PreviewAnimationController.ts.
 */
export {
	resolveAllyHex,
	resolveEnemyHex,
	resolveAoEHexes,
	resolveIslandHexes,
	resolveAbilityTraits,
	getCollateralHexes,
	getRangeRadius,
	getRangeRingColor,
	getAbilityPreviewDescription,
	getAttackPreviewDescription,
	getDefendPreviewDescription,
	getReactionPreviewDescription,
	getPreviewTitle,
	getPreviewDetails,
	slugToUnitType
} from './previewHelpers';

export type { AbilityTraits, RangeRingType } from './previewHelpers';
