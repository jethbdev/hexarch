<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import MinimapView from '$lib/components/map/MinimapView.svelte';
	import UnitCard from '$lib/components/ui/UnitCard.svelte';
	import AbilityCard from '$lib/components/ui/AbilityCard.svelte';
	import Panel from '$lib/components/layout/Panel.svelte';

	const gs = getState();
	const allyUnits = $derived(gs.units.filter((u) => u.playerId === gs.turn.currentPlayer));
	const selectedUnit = $derived(gs.units.find((u) => u.id === gs.ui.selectedUnit));
</script>

<Panel class="fleet" clip accent="cyan">
	<div class="fleet-scroll">
		<div class="blk-title">FLEET UNITS</div>

		{#if allyUnits.length > 0}
			{#each allyUnits as unit (unit.id)}
				<UnitCard {unit} selected={gs.ui.selectedUnit === unit.id} />
			{/each}
		{:else}
			<p class="empty-msg">NO UNITS DEPLOYED</p>
		{/if}

		{#if selectedUnit && selectedUnit.playerId === gs.turn.currentPlayer}
			<div class="divider"></div>
			<div class="blk-title">ABILITY LOADOUT</div>
			<AbilityCard
				name={selectedUnit.abilityName || 'PASSIVE'}
				cooldown={selectedUnit.currentCooldown}
				maxCooldown={selectedUnit.abilityCooldown}
			/>
		{/if}
	</div>

	<div class="minimap-wrap">
		<div class="blk-title">TACTICAL MAP</div>
		<div class="minimap-container">
			<MinimapView />
		</div>
	</div>
</Panel>

<style>
	:global(.fleet) {
		grid-area: fleet;
		height: 100%;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		min-height: 0;
	}

	.fleet-scroll {
		overflow-y: auto;
		padding: 12px;
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 6px;
		min-height: 0;
	}

	.divider {
		height: 1px;
		background: var(--line);
		margin: 6px 0;
	}

	.minimap-wrap {
		padding: 10px 12px 12px;
		border-top: 1px solid var(--line);
		background: rgba(0, 0, 0, 0.2);
		flex-shrink: 0;
	}

	.minimap-container {
		width: 100%;
		overflow: hidden;
		border: 1px solid var(--line);
		background: #07090b;
	}

	.empty-msg {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--ink-faint);
		text-align: center;
		padding: 16px 0;
		letter-spacing: 1.5px;
	}
</style>

