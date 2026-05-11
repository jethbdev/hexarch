/**
 * animations/AnimationRegistry.ts
 *
 * Resolves the correct AnimationProvider for a given (unitType × skinKey).
 * Falls back gracefully: custom skin → default skin → generic fallback.
 *
 * This mirrors SkinRegistry.ts exactly in pattern so adding a new skin pack
 * requires only registering one extra AnimationPackProviders object.
 */

import type { UnitType } from '$lib/engine/state/types';
import type { AnimationProvider, AnimationPackProviders } from './types';
import { destroyerProvider } from './providers/default/sea/destroyer';
import { battleshipProvider } from './providers/default/sea/battleship';
import { submarineProvider } from './providers/default/sea/submarine';
import { carrierProvider } from './providers/default/sea/carrier';
import { corvetteProvider } from './providers/default/sea/corvette';
import { hackerShipProvider } from './providers/default/sea/hacker-ship';
import { dreadnoughtProvider } from './providers/default/sea/dreadnought';
import { tankProvider } from './providers/default/land/tank';
import { artilleryProvider } from './providers/default/land/artillery';
import { reconProvider } from './providers/default/land/recon';
import { landHackerProvider } from './providers/default/land/land-hacker';
import { antiAirProvider } from './providers/default/land/anti-air';
import { flameTankProvider } from './providers/default/land/flame-tank';
import { combatDroneProvider } from './providers/default/land/combat-drone';
import { marineSquadProvider } from './providers/default/land/marine-squad';
import { hovercraftProvider } from './providers/default/land/hovercraft';
import { mineLayerProvider } from './providers/default/land/mine-layer';

// ---------------------------------------------------------------------------
// Built-in: default skin pack providers
// ---------------------------------------------------------------------------

const defaultProviders: AnimationPackProviders = {
	destroyer: destroyerProvider,
	battleship: battleshipProvider,
	submarine: submarineProvider,
	carrier: carrierProvider,
	corvette: corvetteProvider,
	hacker_ship: hackerShipProvider,
	dreadnought: dreadnoughtProvider,
	tank: tankProvider,
	artillery: artilleryProvider,
	recon: reconProvider,
	land_hacker: landHackerProvider,
	anti_air: antiAirProvider,
	flame_tank: flameTankProvider,
	combat_drone: combatDroneProvider,
	marine_squad: marineSquadProvider,
	hovercraft: hovercraftProvider,
	mine_layer: mineLayerProvider
};

// Registered skin packs — keyed by skin name
const packs: Record<string, AnimationPackProviders> = {
	default: defaultProviders
};

// ---------------------------------------------------------------------------
// Generic fallback provider
// ---------------------------------------------------------------------------

/** Bare-minimum fallback for units without a full provider implementation. */
const GenericFallbackProvider: AnimationProvider = {
	attack(ctx) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Dynamically import to avoid circular deps at module level
		import('./engine/projectiles').then(({ fireMissile }) => {
			fireMissile(svg, unit.x, unit.y, target.x, target.y, colors.primary, 0, () => {
				import('./engine/impacts').then(({ animShockwave }) => {
					animShockwave(svg, target.x, target.y, colors.impact, 0);
				});
			});
		});
	},

	defend(ctx) {
		const { svg, unit, colors } = ctx;
		import('./engine/shields').then(({ animShieldRing }) => {
			animShieldRing(svg, unit.x, unit.y, colors.primary, 0);
		});
	},

	reaction(ctx) {
		const { svg, target, colors } = ctx;
		if (!target) return;
		import('./engine/impacts').then(({ animSparks }) => {
			animSparks(svg, target.x, target.y, '#ffcc44', 8, 0);
		});
	}
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Resolve the AnimationProvider for a unit + skin.
 *
 * Resolution order:
 *  1. packs[skinKey][unitType] — the exact skin's provider
 *  2. packs['default'][unitType] — fallback to default skin
 *  3. GenericFallbackProvider — final fallback (basic shockwave + float text)
 */
export function resolveAnimationProvider(
	unitType: UnitType,
	skinKey = 'default'
): AnimationProvider {
	return packs[skinKey]?.[unitType] ?? packs['default']?.[unitType] ?? GenericFallbackProvider;
}

/**
 * Register a custom skin pack's animation providers.
 * Called once when a skin pack is loaded (mirrors SkinRegistry.registerSkinPack).
 *
 * Example (Emberclaw skin pack):
 *   registerAnimationPack('emberclaw', EmberclawProviders);
 */
export function registerAnimationPack(
	skinKey: string,
	providers: AnimationPackProviders
): void {
	packs[skinKey] = providers;
}

/**
 * List all currently registered skin pack names.
 */
export function listAnimationPacks(): string[] {
	return Object.keys(packs);
}

/**
 * Check whether a specific unit type has a provider in a given pack.
 */
export function hasProvider(
	unitType: UnitType,
	skinKey = 'default'
): boolean {
	const pack = packs[skinKey];
	if (!pack) return false;
	return unitType in pack && pack[unitType] !== undefined;
}
