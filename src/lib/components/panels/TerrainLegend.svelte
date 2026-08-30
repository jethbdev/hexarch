<script lang="ts">
	const terrainLegend = [
		{ name: 'OPEN SEA', color: '#1b3a52' },
		{ name: 'ISLAND', color: '#1c3a24' },
		{ name: 'STORM', color: '#3a2350' },
		{ name: 'CURRENT', color: '#123a3d' },
		{ name: 'HIGH TERRAIN', color: '#3a2412' }
	];
</script>

<div class="legend panel clip">
	{#each terrainLegend as t (t.name)}
		<div class="leg-item">
			<span class="sw" style:background={t.color}></span>
			{t.name}
		</div>
	{/each}
</div>

<style>
	.legend {
		grid-area: legend;
		display: flex;
		align-items: center;
		gap: 18px;
		padding: 0 18px;
		overflow-x: auto;
		height: 100%;
	}
	.leg-item {
		display: flex;
		align-items: center;
		gap: 7px;
		font-family: var(--f-mono);
		font-size: 9.5px;
		letter-spacing: 0.3px;
		color: var(--ink-dim);
		white-space: nowrap;
		text-transform: uppercase;
	}
	.sw {
		width: 10px;
		height: 10px;
		border-radius: 1px;
		flex-shrink: 0;
	}
</style>
