<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { isInPlayerDeploymentZone } from '$lib/engine/helpers/hexUtils';
	import type { HexTile, FogState } from '$lib/engine/state/types';
	import HexTileComponent from './HexTile.svelte';

	interface Props {
		tiles: HexTile[];
		hexRadius: number;
		onHexClick: (q: number, r: number) => void;
		onHexHover: (q: number, r: number) => void;
	}

	let { tiles, hexRadius, onHexClick, onHexHover }: Props = $props();

	const gs = getState();

	// Pull fog/phase into $derived so battle fog updates reliably when `fog` is replaced.
	const fogCtx = $derived.by(() => {
		const player = gs.turn.currentPlayer;
		return {
			phase: gs.turn.phase,
			player,
			visible: gs.fog.visible[player],
			explored: gs.fog.explored[player]
		};
	});

	/** Own this as $derived so hex rows re-run when only depth changes (not only when `tiles` identity changes). */
	const mapMoveAnimDepth = $derived(gs.ui.mapMoveAnimationDepth);

	// ---------------------------------------------------------------------------
	// Per-tile helpers
	// ---------------------------------------------------------------------------

	function getFogState(tile: HexTile): FogState {
		const { phase, player, visible, explored } = fogCtx;
		if (phase === 'protocol') {
			return 'visible';
		}
		if (phase === 'setup') {
			// Full-map terrain legibility: band is full brightness; elsewhere use gray (not black).
			return isInPlayerDeploymentZone({ q: tile.q, r: tile.r }, player) ? 'visible' : 'gray';
		}
		const key = `${tile.q},${tile.r}`;
		if (visible.has(key)) return 'visible';
		if (explored.has(key)) return 'gray';
		return 'black';
	}

	function isHovered(tile: HexTile): boolean {
		const h = gs.ui.hoveredHex;
		return h !== null && h.q === tile.q && h.r === tile.r;
	}
</script>

<defs>
	<linearGradient id="hex-bevel" x1="0%" y1="0%" x2="30%" y2="100%">
		<stop offset="0%"   stop-color="rgba(255,255,255,0.06)" />
		<stop offset="100%" stop-color="rgba(0,0,0,0.3)" />
	</linearGradient>
	<filter id="hex-shadow" x="-20%" y="-20%" width="140%" height="140%">
		<feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="rgba(0,0,0,0.7)" />
	</filter>
</defs>

{#each tiles as tile (`${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	{@const sel =
		mapMoveAnimDepth > 0
			? false
			: gs.ui.selectedHex !== null &&
				gs.ui.selectedHex.q === tile.q &&
				gs.ui.selectedHex.r === tile.r}
	<HexTileComponent
		{tile}
		{cx}
		{cy}
		{hexRadius}
		mapType={gs.map.type}
		fogState={getFogState(tile)}
		selected={sel}
		hovered={isHovered(tile)}
		{onHexClick}
		{onHexHover}
	/>
{/each}
