<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import ActionCard from '$lib/components/ui/ActionCard.svelte';
	import PlanningOverlay from '$lib/components/planning/PlanningOverlay.svelte';

	const gs = getState();

	const selectedUnitData = $derived(
		gs.ui.selectedUnit ? (gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null) : null
	);

	const showCombatActions = $derived(
		gs.turn.phase === 'battle' &&
			selectedUnitData !== null &&
			selectedUnitData.playerId === gs.turn.currentPlayer
	);

	const terrainLegend = [
		{ name: 'OPEN SEA', color: 'rgba(10,32,64,0.8)', stroke: 'rgba(59,130,246,0.2)' },
		{ name: 'ISLAND', color: 'rgba(26,53,32,0.8)', stroke: 'rgba(34,200,100,0.3)' },
		{ name: 'STORM', color: 'rgba(26,16,53,0.8)', stroke: 'rgba(120,80,255,0.4)' },
		{ name: 'CURRENT', color: 'rgba(5,48,48,0.8)', stroke: 'rgba(0,180,220,0.4)' },
		{ name: 'HIGH TERRAIN', color: 'rgba(42,26,16,0.8)', stroke: '#4a3020' }
	];

	const actions = [
		{ id: 'move', name: 'MOVE', cost: '1 AP', desc: 'Reposition unit', color: 'blue' as const },
		{ id: 'scan', name: 'SCAN', cost: '1 AP', desc: 'Reveal fogged tiles', color: 'blue' as const },
		{
			id: 'ability',
			name: 'ABILITY',
			cost: '1 AP',
			desc: 'Use unit ability',
			color: 'blue' as const
		},
		{
			id: 'defend',
			name: 'DEFEND',
			cost: '1 AP',
			desc: 'Reduce incoming damage',
			color: 'blue' as const
		},
		{ id: 'attack', name: 'ATTACK', cost: '1 AP', desc: 'Strike enemy unit', color: 'red' as const }
	];

	let selectedAction = $state('move');
</script>

<div class="bottom-bar">
	<!-- Terrain legend -->
	<div class="legend-strip">
		{#each terrainLegend as t (t.name)}
			<div class="legend-chip">
				<div class="legend-swatch" style:background={t.color} style:border-color={t.stroke}></div>
				<span class="l-name">{t.name}</span>
			</div>
		{/each}
	</div>

	{#if gs.turn.phase === 'setup'}
		<PlanningOverlay />
	{/if}

	{#if showCombatActions}
		<div class="actions-area">
			<div class="actions-header">
				<div class="actions-label">◈ Combat Actions</div>
			</div>

			<div class="action-cards">
				{#each actions as action (action.id)}
					<ActionCard
						id={action.id}
						name={action.name}
						cost={action.cost}
						desc={action.desc}
						color={action.color}
						selected={selectedAction === action.id}
						onclick={() => {
							selectedAction = action.id;
						}}
					/>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.bottom-bar {
		flex-shrink: 0;
		border-top: 1px solid var(--border-dim);
		background: linear-gradient(0deg, rgba(59, 130, 246, 0.04), transparent);
		box-shadow:
			0 -2px 4px rgba(0, 0, 0, 0.3),
			0 0 0 1px rgba(0, 0, 0, 0.4),
			inset 0 -1px 0 rgba(255, 255, 255, 0.01);
	}

	.legend-strip {
		display: flex;
		gap: 6px;
		padding: 8px 14px;
		border-bottom: 1px solid var(--border-dim);
		flex-wrap: wrap;
	}
	.legend-chip {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 8px;
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.03);
	}
	.legend-swatch {
		width: 16px;
		height: 16px;
		border-radius: 2px;
		border-width: 1px;
		border-style: solid;
	}
	.l-name {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.actions-area {
		padding: 10px 14px 12px;
	}
	.actions-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 8px;
	}
	.actions-label {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.18em;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.action-cards {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 8px;
	}
</style>
