/**
 * animations/types.ts
 * Defines the AnimationProvider interface and all shared animation types.
 * Every skin pack implements AnimationProvider per unit type.
 */

import type { UnitType } from '$lib/engine/state/types';

// ── Context passed to every animation function ──────────────────────────────

/**
 * The SVG element that animations draw into.
 * This is the <svg> element of AnimationLayer.svelte — a full-map overlay.
 */
export type AnimationSVG = SVGSVGElement;

/**
 * Screen-space pixel coordinates of a hex center.
 * Computed via hexToScreen() from HexMath.ts, then mapped to the SVG viewport.
 */
export interface ScreenPos {
	x: number;
	y: number;
}

/** Colors resolved from the skin pack or faction defaults. */
export interface AnimationColors {
	primary: string; // main accent color (e.g. '#3b82f6' ally / '#ff3355' enemy)
	secondary: string; // secondary glow (e.g. '#1d4ed8' or '#cc2244')
	impact: string; // explosion / hit color
	text: string; // float text color
}

/** Shared context provided to every animation call. */
export interface AnimationContext {
	svg: AnimationSVG; // draw target
	unit: ScreenPos; // attacker / caster hex center in SVG space
	target?: ScreenPos; // target hex center (may be same as unit for self-abilities)
	aoeHexes?: ScreenPos[]; // additional AoE positions
	colors: AnimationColors;
	skinKey: string; // resolved skin pack name (e.g. 'default', 'emberclaw')
	faction: 'ally' | 'enemy';
}

// ── The Provider Interface ───────────────────────────────────────────────────

/**
 * AnimationProvider — one per (unitType × skinPack) combination.
 *
 * Each method receives a shared AnimationContext and draws SVG elements
 * into ctx.svg using the animation engine helpers.
 *
 * All methods are OPTIONAL. If a skin pack's provider does not implement
 * a method, the AnimationRegistry falls back to the default provider for
 * that unit type.
 */
export interface AnimationProvider {
	/**
	 * ABILITY — the unit's named special ability fires.
	 * Duration budget: ~2400ms.
	 * Examples: Sonar Sweep (Destroyer), Dive (Submarine), Naval Barrage (Battleship).
	 */
	ability?(ctx: AnimationContext): void;

	/**
	 * ATTACK — the unit fires a standard ranged or melee attack.
	 * Duration budget: ~1800ms.
	 * A projectile travels from ctx.unit to ctx.target and impacts.
	 */
	attack?(ctx: AnimationContext): void;

	/**
	 * DEFEND — the unit enters defend stance and absorbs an incoming shot.
	 * Duration budget: ~2200ms.
	 * Shows: shield aura materializes → enemy fires → shield absorbs → "REDUCED!" float.
	 */
	defend?(ctx: AnimationContext): void;

	/**
	 * REACTION — an enemy moves into range, the unit auto-fires.
	 * Duration budget: ~2600ms.
	 * Shows: enemy moves → REACTION! flash → unit fires → impact.
	 * ctx.unit = the reacting unit, ctx.target = where the enemy entered range.
	 */
	reaction?(ctx: AnimationContext): void;
}

// ── Registry types ───────────────────────────────────────────────────────────

/**
 * Key used to look up providers: "{unitType}:{skinKey}"
 * e.g. "destroyer:default", "battleship:emberclaw"
 */
export type ProviderKey = string;

/**
 * A complete skin pack's animation providers.
 * The record is partial — a skin pack only needs to override what it changes.
 */
export type AnimationPackProviders = Partial<Record<UnitType, AnimationProvider>>;

// ── Timeline / Scheduler ─────────────────────────────────────────────────────

export interface AnimationHandle {
	cancel(): void;
}

export interface Timeline {
	at(ms: number, fn: () => void): Timeline;
	start(): AnimationHandle;
}
