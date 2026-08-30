<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import FleetCard from '$lib/components/client/FleetCard.svelte';

	let { data }: { data: any } = $props();
	const units = $derived(data?.units ?? []);

	let activeFilter = $state<string>('all');

	const tabs = [
		{ key: 'all', label: 'ALL' },
		{ key: 'SEA', label: 'SEA' },
		{ key: 'LAND', label: 'LAND' },
		{ key: 'AMPHIBIOUS', label: 'AMPHIBIOUS' }
	];

	const filteredUnits = $derived(
		activeFilter === 'all'
			? units
			: units.filter((u: any) => u.category === activeFilter)
	);

	const totalCount = $derived(units.length);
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
		background: var(--bg);
		position: relative;
	}

	.filter-bar {
		display: flex;
		align-items: center;
		padding: 8px 24px;
		border-bottom: 1px solid var(--line);
		background: var(--panel-2);
		flex-shrink: 0;
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 20px 24px;
	}

	.fleet-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 16px;
	}
</style>


