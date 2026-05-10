<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import { PROTOCOLS, PROTOCOL_CATEGORIES } from '$lib/data/protocols';
	import type { ProtocolId } from '$lib/engine/state/types';

	// Protocol card components
	import BlitzProtocol from '$lib/protocols/BlitzProtocol.svelte';
	import FortressProtocol from '$lib/protocols/FortressProtocol.svelte';
	import ReconProtocol from '$lib/protocols/ReconProtocol.svelte';
	import SiegeProtocol from '$lib/protocols/SiegeProtocol.svelte';
	import SilentProtocol from '$lib/protocols/SilentProtocol.svelte';
	import EWProtocol from '$lib/protocols/EWProtocol.svelte';
	import RapidResponseProtocol from '$lib/protocols/RapidResponseProtocol.svelte';
	import LogisticsProtocol from '$lib/protocols/LogisticsProtocol.svelte';
	import OverwatchProtocol from '$lib/protocols/OverwatchProtocol.svelte';
	import VanguardProtocol from '$lib/protocols/VanguardProtocol.svelte';

	let activeFilter = $state<string>('all');

	const PROTOCOL_COMPONENTS: Record<ProtocolId, typeof BlitzProtocol> = {
		blitz: BlitzProtocol,
		fortress: FortressProtocol,
		recon_protocol: ReconProtocol,
		siege: SiegeProtocol,
		silent: SilentProtocol,
		electronic_warfare: EWProtocol,
		rapid_response: RapidResponseProtocol,
		logistics: LogisticsProtocol,
		overwatch: OverwatchProtocol,
		vanguard: VanguardProtocol
	};

	const filteredProtocols = $derived(
		activeFilter === 'all'
			? PROTOCOLS
			: PROTOCOLS.filter((p) => p.category === activeFilter)
	);

	const totalCount = $derived(PROTOCOLS.length);
</script>

<div class="protocols-page">
	<PageHeader title="PROTOCOLS" sub="{totalCount} PROTOCOLS AVAILABLE" />

	<div class="filter-bar">
		<FilterTabs tabs={PROTOCOL_CATEGORIES} active={activeFilter} onchange={(key) => (activeFilter = key)} />
	</div>

	<div class="ibody">
		<div class="protocols-grid">
			{#each filteredProtocols as proto (proto.id)}
				{@const Comp = PROTOCOL_COMPONENTS[proto.id]}
				<Comp />
			{/each}
		</div>
	</div>
</div>

<style>
	.protocols-page {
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

	.protocols-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 12px;
	}
</style>
