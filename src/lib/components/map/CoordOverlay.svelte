<script lang="ts">
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import type { HexTile } from '$lib/engine/state/types';

	interface Props {
		tiles: HexTile[];
		hexRadius: number;
	}

	let { tiles, hexRadius }: Props = $props();
</script>

{#each tiles as tile (`${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	<text
		x={cx}
		y={cy - 4}
		text-anchor="middle"
		font-family="'Share Tech Mono', monospace"
		font-size="5"
		fill="rgba(100,180,255,0.55)"
		pointer-events="none"
	>{tile.q},{tile.r}</text>
	{#if tile.terrain !== 'open'}
		<text
			x={cx}
			y={cy + 6}
			text-anchor="middle"
			font-family="'Share Tech Mono', monospace"
			font-size="4.5"
			fill="rgba(180,200,130,0.5)"
			pointer-events="none"
		>{tile.terrain.slice(0, 4)}</text>
	{/if}
{/each}
