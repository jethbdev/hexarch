<script lang="ts">
	import * as DefaultSeries from '$lib/default';
	import * as NewDefault from '$lib/new-default';
	import * as AuricDominion from '$lib/auric_dominion';
	import * as Emberclaw from '$lib/emberclaw';
	import * as Mystbloom from '$lib/lacquered_bloom';
	import * as LunarSilkSovereign from '$lib/lunar_silk_sovereign';
	import * as PrismCircuit from '$lib/prism_circuit';
	import * as PrismaticForge from '$lib/prismatic_forge';
	import * as SlagCovenant from '$lib/slag_covenant';
	import * as VoidRift from '$lib/void_rift';

	type SeriesModule = {
		Banner?: any;
		[key: string]: any;
	};

	type Series = {
		id: string;
		label: string;
		module: SeriesModule | null;
		rarity: 'Elite' | 'Epic' | 'Legendary' | 'Mythic' | 'Ascendant';
	};

	const seriesList: Series[] = [
		{ id: 'default', label: 'Default', module: DefaultSeries, rarity: 'Elite' },
		{ id: 'new_default', label: 'New Default', module: NewDefault, rarity: 'Elite' },
		{ id: 'auric_dominion', label: 'Auric Dominion', module: AuricDominion, rarity: 'Epic' },
		{ id: 'emberclaw', label: 'Emberclaw', module: Emberclaw, rarity: 'Epic' },
		{ id: 'mystbloom', label: 'Mystbloom', module: Mystbloom, rarity: 'Legendary' },
		{ id: 'lunar_silk_sovereign', label: 'Lunar Silk Sovereign', module: LunarSilkSovereign, rarity: 'Mythic' },
		{ id: 'prism_circuit', label: 'Prism Circuit', module: PrismCircuit, rarity: 'Legendary' },
		{ id: 'prismatic_forge', label: 'Prismatic Forge', module: PrismaticForge, rarity: 'Legendary' },
		{ id: 'slag_covenant', label: 'Slag Covenant', module: SlagCovenant, rarity: 'Epic' },
		{ id: 'void_rift', label: 'Void Rift', module: VoidRift, rarity: 'Legendary' }
	];

	let activeSeriesId = $state(seriesList[0].id);
	const activeSeries = $derived(
		seriesList.find((series) => series.id === activeSeriesId) ?? seriesList[0]
	);
	const activeBanner = $derived(activeSeries.module?.Banner ?? null);
	const activeUnits = $derived.by(() => {
		if (!activeSeries.module) return [];
		return Object.entries(activeSeries.module)
			.filter(([name]) => name !== 'Banner')
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([name, component]) => ({ name, component: component as any }));
	});

	const readableUnitName = (name: string) =>
		name
			.replace(/([a-z])([A-Z])/g, '$1 $2')
			.replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
			.trim();
</script>

<main class="page">
	<h1>Skin Series Banner Preview</h1>

	<div class="tabs" role="tablist" aria-label="Skin series tabs">
		{#each seriesList as series}
			<button
				type="button"
				role="tab"
				class:active={series.id === activeSeriesId}
				aria-selected={series.id === activeSeriesId}
				onclick={() => (activeSeriesId = series.id)}
			>
				{series.label}
			</button>
		{/each}
	</div>

	<div class="preview" aria-label={`${activeSeries.label} banner preview`}>
		{#if activeBanner || activeUnits.length > 0}
			<div class={`rarity-badge rarity-${activeSeries.rarity.toLowerCase()}`}>
				{activeSeries.rarity}
			</div>
			{@const ActiveBanner = activeBanner}
			{#if ActiveBanner}
				<ActiveBanner></ActiveBanner>
			{/if}

			{#if activeUnits.length > 0}
				<div class="units-grid" aria-label={`${activeSeries.label} unit preview`}>
					{#each activeUnits as unit}
						{@const UnitComponent = unit.component}
						<div class="unit-card">
							<div class="unit-name">{readableUnitName(unit.name)}</div>
							<UnitComponent></UnitComponent>
						</div>
					{/each}
				</div>
			{/if}
		{:else}
			<div class="empty-preview">No banner selected.</div>
		{/if}
	</div>
</main>

<style>
	:global(body) {
		margin: 0;
		background: #0a1018;
		font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
		color: #d9e9ff;
	}

	.page {
		max-width: 980px;
		margin: 0 auto;
		padding: 24px 16px 40px;
	}

	h1 {
		margin: 0 0 16px;
		font-size: 1.2rem;
		font-weight: 700;
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 16px;
	}

	button {
		border: 1px solid #29425f;
		background: #101c2b;
		color: #aac9ea;
		padding: 8px 10px;
		border-radius: 8px;
		font-size: 0.85rem;
		cursor: pointer;
	}

	button.active {
		background: #1d3654;
		color: #eaf4ff;
		border-color: #4f78a6;
	}

	.preview {
		border: 1px solid #22384f;
		border-radius: 10px;
		padding: 12px;
		background: #0d1520;
		overflow: auto;
	}

	.rarity-badge {
		display: inline-block;
		margin-bottom: 10px;
		padding: 4px 8px;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		border: 1px solid transparent;
	}

	.rarity-elite {
		color: #9ec4e8;
		background: rgba(49, 83, 116, 0.25);
		border-color: #315374;
	}

	.rarity-epic {
		color: #d6b3ff;
		background: rgba(91, 52, 141, 0.24);
		border-color: #6a45a5;
	}

	.rarity-legendary {
		color: #ffd37a;
		background: rgba(138, 90, 27, 0.22);
		border-color: #c79645;
	}

	.rarity-mythic {
		color: #ff9bd9;
		background: rgba(120, 42, 107, 0.24);
		border-color: #bc58a8;
	}

	.rarity-ascendant {
		color: #e9f7ff;
		background: rgba(90, 125, 165, 0.24);
		border-color: #7fb1e3;
		box-shadow: 0 0 12px rgba(127, 177, 227, 0.28);
	}

	.units-grid {
		margin-top: 16px;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 10px;
	}

	.unit-card {
		border: 1px solid #203347;
		border-radius: 8px;
		background: #0a1320;
		padding: 8px;
	}

	.unit-name {
		font-size: 0.78rem;
		color: #9ec4e8;
		margin-bottom: 6px;
	}

	.empty-preview {
		min-height: 200px;
		display: grid;
		place-items: center;
		color: #6f8dab;
		font-size: 0.9rem;
	}
</style>
