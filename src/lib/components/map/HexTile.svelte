<script lang="ts">
	import { hexCorners } from '$lib/engine/map/HexMath';
	import { getTerrainPalette } from '$lib/engine/map/terrainPalette';
	import type { HexTile as HexTileType, FogState, MatchType } from '$lib/engine/state/types';

	interface Props {
		tile: HexTileType;
		cx: number;
		cy: number;
		hexRadius: number;
		fogState: FogState;
		selected: boolean;
		hovered: boolean;
		onHexClick: (q: number, r: number) => void;
		onHexHover: (q: number, r: number) => void;
		/** `'land'` → jungle palette; `'sea'` → ocean / reef */
		mapType?: MatchType;
	}

	let {
		tile,
		cx,
		cy,
		hexRadius,
		fogState,
		selected,
		hovered,
		onHexClick,
		onHexHover,
		mapType = 'sea'
	}: Props = $props();

	const palette = $derived(getTerrainPalette(mapType));

	// ---------------------------------------------------------------------------
	// Derived geometry
	// ---------------------------------------------------------------------------

	const corners = $derived(hexCorners(cx, cy, hexRadius - 1));
	const pointsStr = $derived(corners.map(([x, y]) => `${x},${y}`).join(' '));

	// ---------------------------------------------------------------------------
	// Fog-aware colors
	// ---------------------------------------------------------------------------

	const fill = $derived(fogState === 'black' ? palette.fogBlack : palette.fill[tile.terrain]);

	const fillOpacity = $derived(fogState === 'gray' ? 0.4 : 1);

	const stroke = $derived(
		fogState === 'black'
			? palette.fogBlackStroke
			: fogState === 'gray'
				? palette.fogGrayStroke
				: palette.stroke[tile.terrain]
	);

	const showBevel = $derived(fogState !== 'black');
</script>

<!-- Base terrain polygon -->
<polygon
	class="hex-tile"
	class:selected
	class:hovered
	points={pointsStr}
	{fill}
	fill-opacity={fillOpacity}
	{stroke}
	stroke-width="0.8"
	filter="url(#hex-shadow)"
	role="button"
	tabindex="0"
	aria-label="Hex {tile.q},{tile.r}"
	// Use onclick for standard mouse selection.
	onclick={() => onHexClick(tile.q, tile.r)}
	// Use pointerdown for touch/stylus (avoid double-triggering on mouse).
	onpointerdown={(e) => {
		if (e.pointerType === 'mouse') return;
		onHexClick(tile.q, tile.r);
	}}
	onmouseenter={() => onHexHover(tile.q, tile.r)}
	onkeydown={(e) => e.key === 'Enter' && onHexClick(tile.q, tile.r)}
/>

<!-- 3D bevel overlay (light gradient from top-left to bottom-right) -->
{#if showBevel}
	<polygon points={pointsStr} fill="url(#hex-bevel)" pointer-events="none" />
{/if}

<!-- Selected highlight ring -->
{#if selected}
	<polygon
		points={pointsStr}
		fill="rgba(59,130,246,0.12)"
		stroke="rgba(59,130,246,0.8)"
		stroke-width="1.5"
		pointer-events="none"
	/>
{/if}

<!-- Hover highlight -->
{#if hovered && !selected}
	<polygon
		points={pointsStr}
		fill="rgba(255,255,255,0.05)"
		stroke="rgba(255,255,255,0.25)"
		stroke-width="0.8"
		pointer-events="none"
	/>
{/if}

<style>
	.hex-tile {
		cursor: pointer;
		pointer-events: all;
		transition:
			filter 0.15s,
			fill 0.15s;
	}
	.hex-tile:hover {
		filter: brightness(1.3);
	}
	.hex-tile:focus {
		outline: none;
	}
	.hex-tile.selected {
		filter: brightness(1.5) drop-shadow(0 0 10px rgba(59, 130, 246, 0.7));
	}
</style>
