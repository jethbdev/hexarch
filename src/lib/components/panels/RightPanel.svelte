<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import Panel from '$lib/components/layout/Panel.svelte';
	import IntelCard from '$lib/components/ui/IntelCard.svelte';
	import LogCard from '$lib/components/ui/LogCard.svelte';

	const gs = getState();

	const enemyUnits = $derived(
		gs.units.filter((u) => u.playerId !== gs.turn.currentPlayer)
	);

	const selectedHex = $derived(gs.ui.selectedHex ?? gs.ui.hoveredHex);
	const hexTile = $derived(
		selectedHex ? gs.map.tiles.get(`${selectedHex.q},${selectedHex.r}`) : null
	);

	const combatLogs = [
		{ turn: 'T04', text: '<span class="hl-primary">Cruiser</span> moved to <span class="hl-gold">F6</span>' },
		{ turn: 'T03', text: '<span class="hl-red">Battleship</span> missed at <span class="hl-gold">E5</span>' },
		{ turn: 'T03', text: '<span class="hl-primary">Destroyer</span> dealt <span class="hl-gold">3 dmg</span>' },
		{ turn: 'T02', text: 'Storm clears <span class="hl-gold">sector H3</span>' },
		{ turn: 'T01', text: 'Mission started' }
	];
</script>

<Panel class="intel" clip accent="red">
	<div class="intel-scroll">
		<!-- Enemy Intel -->
		<div class="intel-sec">
			<div class="blk-title">ENEMY INTEL</div>
			{#if enemyUnits.length > 0}
				{#each enemyUnits as unit, i (unit.id)}
					<IntelCard
						mark={String.fromCharCode(65 + (i % 26))}
						name={unit.type.replace(/_/g, ' ').toUpperCase()}
						pos="{unit.hex.q},{unit.hex.r}"
						sub="Player {unit.playerId + 1} · {unit.faction.toUpperCase()}"
					/>
				{/each}
			{:else}
				<IntelCard mark="A" name="BATTLESHIP" pos="G4" sub="Last seen T03 · Heavy armor" />
				<IntelCard mark="B" name="FRIGATE" pos="H7" sub="Moving south · Lightly armed" />
				<IntelCard mark="C" name="PATROL BOAT" pos="??" sub="Unknown position" />
			{/if}
		</div>

		<!-- Map Data -->
		<div class="intel-sec">
			<div class="blk-title">MAP DATA</div>
			<div class="stat-row"><span class="k">TYPE</span><span class="v">{gs.map.type.charAt(0).toUpperCase() + gs.map.type.slice(1)}</span></div>
			<div class="stat-row"><span class="k">SIZE</span><span class="v">{gs.map.cols} × {gs.map.rows}</span></div>
			<div class="stat-row"><span class="k">ROUND</span><span class="v">{gs.turn.round}</span></div>
			<div class="stat-row" style="border-bottom: none;"><span class="k">VICTORY</span><span class="v" style="color: var(--amber);">12 pts</span></div>
		</div>

		<!-- Hex Info -->
		{#if hexTile}
			<div class="intel-sec">
				<div class="blk-title">HEX INFO</div>
				<div class="stat-row"><span class="k">COORD</span><span class="v">{hexTile.q}, {hexTile.r}</span></div>
				<div class="stat-row"><span class="k">TERRAIN</span><span class="v">{hexTile.terrain.replace(/_/g, ' ').toUpperCase()}</span></div>
				{#if hexTile.isControlPoint}
					<div class="stat-row" style="border-bottom: none;"><span class="k">CONTROL</span><span class="v" style="color: var(--amber);">CONTROL POINT</span></div>
				{/if}
			</div>
		{/if}

		<!-- Combat Log -->
		<div class="intel-sec">
			<div class="blk-title">COMBAT LOG</div>
			<div class="log-list">
				{#each combatLogs as log}
					<LogCard turn={log.turn} text={log.text} />
				{/each}
			</div>
		</div>
	</div>
</Panel>

<style>
	:global(.intel) {
		grid-area: intel;
		height: 100%;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		min-height: 0;
	}

	.intel-scroll {
		overflow-y: auto;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		flex: 1;
		min-height: 0;
	}

	.intel-sec {
		display: flex;
		flex-direction: column;
	}

	.stat-row {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 10px;
		padding: 5px 0;
		border-bottom: 1px solid var(--line);
	}
	.stat-row .k {
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}
	.stat-row .v {
		font-weight: 600;
		color: var(--ink);
	}

	.log-list {
		display: flex;
		flex-direction: column;
	}
</style>

