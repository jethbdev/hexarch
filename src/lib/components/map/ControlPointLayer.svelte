<script lang="ts">
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import type { HexTile, GamePhase } from '$lib/engine/state/types';

	interface Props {
		tiles: HexTile[];
		hexRadius: number;
		phase: GamePhase;
		scaleX?: number;
		scaleY?: number;
		originX?: number;
		originY?: number;
	}

	let {
		tiles,
		hexRadius,
		phase,
		scaleX = 1,
		scaleY = 1,
		originX = 0,
		originY = 0
	}: Props = $props();

	const gs = getState();

	const cpTiles = $derived(
		tiles.filter((t) => {
			if (!t.isControlPoint) return false;
			if (t.controlPointOwner === undefined) return false;
			if (phase === 'setup') return t.controlPointOwner === gs.turn.currentPlayer;
			return true;
		})
	);

	const SQRT3 = Math.sqrt(3);
	/** Matches {@link UnitLayer} — scales with zoom so CP art stays proportional to hexes. */
	const skinSize = $derived(
		Math.max(40, Math.round(Math.min(SQRT3 * hexRadius * scaleX, 2 * hexRadius * scaleY) * 0.78))
	);

	function toDomX(svgX: number): number {
		return (svgX - originX) * scaleX;
	}

	function toDomY(svgY: number): number {
		return (svgY - originY) * scaleY;
	}

	function ownerFaction(owner: number): 'blue' | 'red' {
		return owner === 0 ? 'blue' : 'red';
	}
</script>

<div class="cp-dom-inner" style:pointer-events="none">
	{#each cpTiles as t (`cp-${t.q},${t.r}`)}
		{@const owner = t.controlPointOwner ?? 0}
		{@const skinPack = gs.debug.skinPreferenceByPlayerUnit[`${owner}:control_point`] ?? 'default'}
		{@const { x: svgX, y: svgY } = hexToScreen(t.q, t.r, hexRadius)}
		{@const CpSkin = resolveSkin('control_point', ownerFaction(owner), skinPack)}
		<div
			class="cp-anchor"
			style:left="{toDomX(svgX)}px"
			style:top="{toDomY(svgY)}px"
			aria-label="Control point"
		>
			<CpSkin size={skinSize} />
		</div>
	{/each}
</div>

<style>
	.cp-dom-inner {
		position: relative;
		width: 100%;
		height: 100%;
	}
	.cp-anchor {
		position: absolute;
		transform: translate(-50%, -50%);
		z-index: 0;
	}
</style>
