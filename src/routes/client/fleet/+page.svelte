<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import FleetCard from '$lib/components/client/FleetCard.svelte';
	import { UNITS } from '$lib/data/player';

	let activeFilter = $state<string>('all');

	const tabs = [
		{ key: 'all', label: 'ALL' },
		{ key: 'sea', label: 'SEA' },
		{ key: 'land', label: 'LAND' },
		{ key: 'amphibious', label: 'AMPHIBIOUS' }
	];

	const filteredUnits = $derived(
		activeFilter === 'all'
			? UNITS
			: UNITS.filter((u) => u.cat === activeFilter)
	);

	const totalCount = $derived(UNITS.length);
</script>

<div class="fleet-page">
	<PageHeader title="FLEET" sub="{totalCount} UNITS AVAILABLE" />

	<div class="filter-bar">
		<FilterTabs {tabs} active={activeFilter} onchange={(key) => (activeFilter = key)} />
	</div>

	<div class="ibody">
		<div class="fleet-grid">
			{#each filteredUnits as unit (unit.id)}
				<FleetCard {unit} />
			{/each}
		</div>
	</div>
</div>

<style>
	.fleet-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
	}

	.filter-bar {
		display: flex;
		align-items: center;
		padding: 8px 20px;
		border-bottom: 1px solid var(--border-dim);
		background: linear-gradient(180deg, rgba(5, 14, 28, 0.6), rgba(2, 9, 18, 0.4));
		flex-shrink: 0;
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 18px 20px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.fleet-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
		gap: 10px;
	}
</style>
