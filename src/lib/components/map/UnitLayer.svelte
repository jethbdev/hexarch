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
		gs.turn.phase === 'setup'
			? units.filter((u) => u.playerId === gs.turn.currentPlayer)
			: units.filter((unit) => {
					const player = gs.turn.currentPlayer;
					if (unit.playerId === player) return true;
					const key = `${unit.hex.q},${unit.hex.r}`;
					return fog.visible[player].has(key) && !unit.isStealthed;
				})
	);

	const SQRT3 = Math.sqrt(3);
	/** Same 140px cap as fleet unit detail hero (`routes/client/fleet/[id]/+page.svelte`); scales down with zoom. */
	const skinSize = $derived(
		Math.min(
			140,
			Math.max(
				48,
				Math.round(Math.min(SQRT3 * hexRadius * scaleX, 2 * hexRadius * scaleY) * 0.82)
			)
		)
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
			skinSize={skinSize + (gs.ui.selectedUnit === unit.id ? Math.round(skinSize * 0.08) : 0)}
			centerX={toDomX(svgX)}
			centerY={toDomY(svgY)}
		/>
	{/each}
</div>
