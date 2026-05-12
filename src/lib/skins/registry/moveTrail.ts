/**
 * Battle move trail presets — canvas wake behind moving units.
 * Skin packs can extend via {@link registerMoveTrailPack}.
 */

import type { Faction, UnitType } from '$lib/engine/state/types';

export type MoveTrailKey = `${UnitType}-${Faction}`;

export interface MoveTrailPreset {
	/** Primary stroke (rgba recommended). */
	stroke: string;
	/** Softer under-glow stroke. */
	glowStroke: string;
	/** Core line width (CSS px). */
	width: number;
	/** Glow pass line width. */
	glowWidth: number;
	/** Drop samples older than this (ms). */
	fadeMs: number;
	/** Cap on stored samples per unit. */
	maxSamples: number;
	/** Minimum travel (px) before pushing another sample. */
	minSampleDist: number;
}

const BASE_ALLY: MoveTrailPreset = {
	stroke: 'rgba(120, 200, 255, 0.55)',
	glowStroke: 'rgba(70, 150, 255, 0.2)',
	width: 3.2,
	glowWidth: 12,
	fadeMs: 420,
	maxSamples: 56,
	minSampleDist: 2.4
};

const BASE_ENEMY: MoveTrailPreset = {
	stroke: 'rgba(255, 150, 130, 0.52)',
	glowStroke: 'rgba(255, 90, 70, 0.18)',
	width: 3.2,
	glowWidth: 12,
	fadeMs: 420,
	maxSamples: 56,
	minSampleDist: 2.4
};

/** Per hull tweaks — merged onto faction base. */
const hullOverrides: Partial<Record<MoveTrailKey, Partial<MoveTrailPreset>>> = {
	'battleship-blue': { width: 5, glowWidth: 17, fadeMs: 560, stroke: 'rgba(100, 175, 255, 0.5)' },
	'battleship-red': { width: 5, glowWidth: 17, fadeMs: 560, stroke: 'rgba(255, 130, 110, 0.48)' },
	'submarine-blue': { width: 2.4, glowWidth: 9, fadeMs: 520, minSampleDist: 2 },
	'submarine-red': { width: 2.4, glowWidth: 9, fadeMs: 520, minSampleDist: 2 },
	'carrier-blue': { width: 4, glowWidth: 14, fadeMs: 480 },
	'carrier-red': { width: 4, glowWidth: 14, fadeMs: 480 },
	'dreadnought-blue': { width: 4.5, glowWidth: 15, fadeMs: 500 },
	'dreadnought-red': { width: 4.5, glowWidth: 15, fadeMs: 500 },
	'hovercraft-blue': { width: 2.8, glowWidth: 10, fadeMs: 360, stroke: 'rgba(160, 220, 255, 0.45)' },
	'hovercraft-red': { width: 2.8, glowWidth: 10, fadeMs: 360 },
	'recon-blue': { width: 2.2, glowWidth: 8, fadeMs: 300, minSampleDist: 3 },
	'recon-red': { width: 2.2, glowWidth: 8, fadeMs: 300, minSampleDist: 3 },
	'combat_drone-blue': { width: 2.4, glowWidth: 9, fadeMs: 320, stroke: 'rgba(160, 210, 255, 0.5)' },
	'combat_drone-red': { width: 2.4, glowWidth: 9, fadeMs: 320 }
};

const trailPackOverrides: Record<string, Partial<Record<MoveTrailKey, Partial<MoveTrailPreset>>>> = {};

/**
 * Register trail styling for a skin pack (same `skin` string as unit / {@link registerSkinPack}).
 * Partial fields merge onto the default preset for that unit type + faction.
 */
export function registerMoveTrailPack(
	packName: string,
	entries: Partial<Record<MoveTrailKey, Partial<MoveTrailPreset>>>
): void {
	trailPackOverrides[packName] = { ...(trailPackOverrides[packName] ?? {}), ...entries };
}

function mergePreset(
	base: MoveTrailPreset,
	...layers: Array<Partial<MoveTrailPreset> | undefined>
): MoveTrailPreset {
	const out = { ...base };
	for (const layer of layers) {
		if (!layer) continue;
		Object.assign(out, layer);
	}
	return out;
}

export function resolveMoveTrail(
	unitType: UnitType,
	faction: Faction,
	skinPack: string = 'default'
): MoveTrailPreset {
	const key = `${unitType}-${faction}` as MoveTrailKey;
	const base = faction === 'blue' ? BASE_ALLY : BASE_ENEMY;
	const hull = hullOverrides[key];
	const pack = trailPackOverrides[skinPack]?.[key];
	return mergePreset(base, hull, pack);
}

/** Multiply the alpha channel of an rgba/rgb string (best-effort). */
export function trailStrokeWithFade(color: string, fade01: number): string {
	const clamped = Math.max(0, Math.min(1, fade01));
	const m = color.trim().match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
	if (!m) return color;
	const r = m[1];
	const g = m[2];
	const b = m[3];
	const a0 = m[4] !== undefined ? Number(m[4]) : 1;
	return `rgba(${r}, ${g}, ${b}, ${a0 * clamped})`;
}
