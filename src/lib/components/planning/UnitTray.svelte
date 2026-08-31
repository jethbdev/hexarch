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
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		color: #ffffff;
		text-transform: uppercase;
		transform: skewX(-4deg);
	}
	.tray-sub {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.04em;
		color: #94a3b8;
	}
	.tray-scroll {
		display: flex;
		gap: 8px;
		overflow-x: auto;
		padding: 4px 0;
	}
</style>

