/**
 * Terrain fill/stroke tokens for map rendering — sea (ocean / reef) vs land (jungle).
 * Land uses the same `TerrainType` keys as sea; `current` is unused on land maps but kept.
 */

import type { MatchType, TerrainType } from '../state/types';

export type TerrainPalette = {
	fill: Record<TerrainType, string>;
	stroke: Record<TerrainType, string>;
	/** Fog-of-war “unseen” tile tint */
	fogBlack: string;
	/** Explored-but-not-visible hex stroke */
	fogGrayStroke: string;
	/** Subtle edge on “black” fog hexes */
	fogBlackStroke: string;
};

const SEA: TerrainPalette = {
	fill: {
		open: '#061524',
		island: '#1a4a28',
		storm: '#091420',
		current: '#03333d',
		high_terrain: '#2a1a10'
	},
	stroke: {
		open: 'rgba(56,189,248,0.18)',
		island: 'rgba(0,200,80,0.3)',
		storm: 'rgba(56,189,248,0.42)',
		current: 'rgba(0,180,220,0.4)',
		high_terrain: 'rgba(150,100,40,0.35)'
	},
	fogBlack: '#040d18',
	fogGrayStroke: 'rgba(150,150,220,0.3)',
	fogBlackStroke: 'rgba(56,189,248,0.06)'
};

/** Land / jungle — mossy clears, stone ridges, impassable thickets, monsoon cells */
const JUNGLE: TerrainPalette = {
	fill: {
		open: '#132a18',
		island: '#070f0a',
		storm: '#2a1832',
		current: '#062820',
		high_terrain: '#3a2e1f'
	},
	stroke: {
		open: 'rgba(72,160,88,0.2)',
		island: 'rgba(28,52,32,0.55)',
		storm: 'rgba(140,90,180,0.32)',
		current: 'rgba(40,140,110,0.28)',
		high_terrain: 'rgba(110,90,55,0.42)'
	},
	fogBlack: '#050a08',
	fogGrayStroke: 'rgba(100,130,110,0.32)',
	fogBlackStroke: 'rgba(45,95,55,0.12)'
};

export function getTerrainPalette(type: MatchType): TerrainPalette {
	return type === 'land' ? JUNGLE : SEA;
}
