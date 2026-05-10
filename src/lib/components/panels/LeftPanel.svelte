<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import MinimapView from '$lib/components/map/MinimapView.svelte';
	import UnitCard from '$lib/components/ui/UnitCard.svelte';
	import AbilityCard from '$lib/components/ui/AbilityCard.svelte';
	import SectionLabel from '$lib/components/ui/SectionLabel.svelte';
	import EndTurnButton from '$lib/components/ui/EndTurnButton.svelte';
	import Panel from '$lib/components/layout/Panel.svelte';

	const gs = getState();
	const allyUnits = $derived(gs.units.filter((u) => u.playerId === gs.turn.currentPlayer));
	const selectedUnit = $derived(gs.units.find((u) => u.id === gs.ui.selectedUnit));
	const faction = $derived(gs.players[gs.turn.currentPlayer]?.faction ?? 'blue');
	const factionName = $derived(faction === 'blue' ? 'PACIFIC FLEET' : 'IRON FLEET');
	const factionCmdr = $derived(faction === 'blue' ? 'CDR. R. HAYES' : 'CDR. V. ORLOV');
</script>

<Panel class="left-panel">
	<!-- Faction header -->
	<header class="faction-header">
		<div class="faction-grid">
			<div class="faction-badge">
				<svg viewBox="0 0 24 24" fill="none" width="28" height="28">
					<path
						d="M12 2.4l6 3.6v6.6c0 5-3.1 8.2-6 9.6-2.9-1.4-6-4.6-6-9.6V6l6-3.6Z"
						stroke="rgba(59,130,246,0.9)"
						stroke-width="1.4"
					/>
					<path
						d="M12 6.5v9.7m-3.5-7.1 3.5-2.6 3.5 2.6M8.2 16.2c1.2 1.2 2.4 1.8 3.8 1.8s2.6-.6 3.8-1.8"
						stroke="rgba(232,244,255,0.9)"
						stroke-width="1.4"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</div>
			<div>
				<div class="faction-name">{factionName}</div>
				<div class="faction-cmdr">{factionCmdr}</div>
				<div class="faction-score">
					<span class="star">★</span>
					<span style="font-family: var(--font-mono); font-size: 12px;">2,450 XP</span>
				</div>
			</div>
		</div>
	</header>

	<!-- Scrollable body -->
	<div class="panel-scroll">
		<SectionLabel>Fleet Units</SectionLabel>

		{#if allyUnits.length > 0}
			{#each allyUnits as unit (unit.id)}
				<UnitCard {unit} selected={gs.ui.selectedUnit === unit.id} />
			{/each}
		{:else}
			<p class="empty-msg">No units deployed</p>
		{/if}

		{#if selectedUnit}
			<div class="divider"></div>
			<SectionLabel>Abilities</SectionLabel>
			<AbilityCard
				name={selectedUnit.abilityName || 'PASSIVE'}
				cooldown={selectedUnit.currentCooldown}
				maxCooldown={selectedUnit.abilityCooldown}
			/>
		{/if}

		<div class="divider"></div>
		<SectionLabel>Tactical Map</SectionLabel>
		<div class="minimap-wrap">
			<MinimapView />
		</div>
	</div>

	<EndTurnButton />
</Panel>

<style>
	:global(.left-panel) {
		height: 100%;
	}

	.faction-header {
		padding: 14px 14px 12px;
		background: linear-gradient(180deg, rgba(59, 130, 246, 0.07) 0%, transparent 100%);
		border-bottom: 1px solid var(--border-dim);
		position: relative;
		flex-shrink: 0;
	}
	.faction-header::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.3), transparent);
	}
	.faction-grid {
		display: grid;
		grid-template-columns: 40px 1fr;
		gap: 10px;
		align-items: center;
	}
	.faction-badge {
		width: 40px;
		height: 40px;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(59, 130, 246, 0.02));
		border: 1px solid rgba(59, 130, 246, 0.35);
		border-radius: 3px;
		display: grid;
		place-items: center;
		box-shadow:
			0 0 16px rgba(59, 130, 246, 0.2),
			inset 0 0 12px rgba(59, 130, 246, 0.06);
	}
	.faction-name {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--primary);
		text-shadow: 0 0 12px rgba(59, 130, 246, 0.5);
		line-height: 1;
	}
	.faction-cmdr {
		font-size: 11px;
		color: var(--text-muted);
		margin-top: 3px;
		letter-spacing: 0.04em;
	}
	.faction-score {
		margin-top: 5px;
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 12px;
	}
	.star {
		color: var(--gold);
		text-shadow: 0 0 8px var(--gold);
	}

	.panel-scroll {
		flex: 1;
		overflow-y: auto;
		padding: 12px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.divider {
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.15), transparent);
		margin: 10px 0;
	}

	.minimap-wrap {
		margin-top: 10px;
	}

	.empty-msg {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-dim);
		text-align: center;
		padding: 12px 0;
		letter-spacing: 0.1em;
	}
</style>
