<script lang="ts">
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import UnitRenderer from '$lib/components/units/UnitRenderer.svelte';
	import type { UnitState, FogOfWarState } from '$lib/engine/state/types';

	interface Props {
		units: UnitState[];
		fog: FogOfWarState;
		hexRadius: number;
		/** Scale factor: SVG viewBox px → CSS px (x axis). */
		scaleX?: number;
		/** Scale factor: SVG viewBox px → CSS px (y axis). */
		scaleY?: number;
		/** ViewBox origin X offset (from the vx value). */
		originX?: number;
		/** ViewBox origin Y offset (from the vy value). */
		originY?: number;
	}

	let { units, fog, hexRadius, scaleX = 1, scaleY = 1, originX = 0, originY = 0 }: Props = $props();

	const gs = getState();

	// ---------------------------------------------------------------------------
	// Visibility filter — only show units the current player can see
	// ---------------------------------------------------------------------------

	const visibleUnits = $derived(
		units.filter((unit) => {
			const player = gs.turn.currentPlayer;
			// Always show own units
			if (unit.playerId === player) return true;
			// Show enemy units only if they're in the current player's visible set
			const key = `${unit.hex.q},${unit.hex.r}`;
			return fog.visible[player].has(key) && !unit.isStealthed;
		}),
	);

	// ---------------------------------------------------------------------------
	// Coordinate transform: SVG space → DOM pixel space
	// ---------------------------------------------------------------------------

	function toDomX(svgX: number): number {
		return (svgX - originX) * scaleX;
	}

	function toDomY(svgY: number): number {
		return (svgY - originY) * scaleY;
	}
</script>

<div style:position="relative" style:width="100%" style:height="100%">
	{#each visibleUnits as unit (unit.id)}
		{@const { x: svgX, y: svgY } = hexToScreen(unit.hex.q, unit.hex.r, hexRadius)}
		<UnitRenderer
			{unit}
			centerX={toDomX(svgX)}
			centerY={toDomY(svgY)}
		/>
	{/each}
</div>
