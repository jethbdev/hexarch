<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import type { UnitType, MatchType } from '$lib/engine/state/types';
	import { getUnitPool } from './planningUtils';
	import UnitTrayCard from './UnitTrayCard.svelte';

	interface Props {
		playerId: number;
		mapType: MatchType;
	}

	let { playerId, mapType }: Props = $props();

	const gs = getState();

	const availableUnits = $derived(getUnitPool(mapType));

	const deployedTypes = $derived(
		new Set(gs.units.filter((u) => u.playerId === playerId).map((u) => u.type))
	);

	const controlPointDeployed = $derived(gs.players[playerId]?.controlPointHex !== null);

	const faction = $derived(playerId === 0 ? ('blue' as const) : ('red' as const));

	const cpSkinPack = $derived(
		gs.debug.skinPreferenceByPlayerUnit[`${playerId}:control_point`] ?? 'default'
	);

	function skinPackFor(unitType: UnitType): string {
		return gs.debug.skinPreferenceByPlayerUnit[`${playerId}:${unitType}`] ?? 'default';
	}

	function isDeployed(unitType: UnitType): boolean {
		return deployedTypes.has(unitType);
	}

	function noopDrag(_e: DragEvent) {}
</script>

<div class="unit-tray">
	<div class="tray-label">
		<span class="tray-title">AVAILABLE VESSELS & OBJECTIVE</span>
		<span class="tray-sub">Drag fleet vessels and control point onto valid deployment sector hexes</span>
	</div>
	<div class="tray-scroll">
		<UnitTrayCard
			controlPoint
			{faction}
			skinPack={cpSkinPack}
			deployed={controlPointDeployed}
			ondragstart={noopDrag}
		/>
		{#each availableUnits as unitType (unitType)}
			<UnitTrayCard
				{unitType}
				{faction}
				skinPack={skinPackFor(unitType)}
				deployed={isDeployed(unitType)}
				ondragstart={noopDrag}
			/>
		{/each}
	</div>
</div>

<style>
	.unit-tray {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.tray-label {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.tray-title {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink);
		text-transform: uppercase;
	}
	.tray-sub {
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 0.5px;
		color: var(--ink-dim);
	}
	.tray-scroll {
		display: flex;
		gap: 6px;
		overflow-x: auto;
		padding: 4px 0;
	}
</style>

