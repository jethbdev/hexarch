<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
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
	<PageHeader
		title="STRATEGIC PROTOCOLS"
		sub="{totalCount} COMBAT DOCTRINES // IN-MATCH DRAFT CODEX"
	/>

	<!-- In-Match Draft Notice Ticker -->
	<div class="draft-notice-bar">
		<div class="dnb-left">
			<StatusDot status="online" pulse />
			<span class="dnb-tag">FIELD MANUAL NOTICE:</span>
			<span class="dnb-text">Strategic Protocols are selected and drafted dynamically during match tactical deployment phases.</span>
		</div>
		<div class="dnb-right">
			<span class="dnb-hint">CLICK ANY DOCTRINE TO INSPECT SIMULATION TELEMETRY ›</span>
		</div>
	</div>

	<!-- Category Filter Bar -->
	<div class="filter-bar">
		<FilterTabs tabs={PROTOCOL_CATEGORIES} active={activeFilter} onchange={(key) => (activeFilter = key)} />
	</div>

	<!-- Protocols Deck Grid -->
	<div class="ibody">
		<div class="protocols-grid">
			{#each filteredProtocols as proto (proto.id)}
				{@const Comp = PROTOCOL_COMPONENTS[proto.id]}
				<a href="/client/protocols/{proto.id}" class="protocol-card-link">
					<div class="protocol-item-wrap">
						<div class="inspect-hover-badge">
							<span>INSPECT DOCTRINE ›</span>
						</div>
						<Comp />
					</div>
				</a>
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
		background: var(--bg);
		position: relative;
	}

	/* In-Match Draft Notice Ticker */
	.draft-notice-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 9px 24px;
		background: var(--panel);
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
		font-family: var(--f-mono);
	}

	.dnb-left {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 8.5px;
	}

	.dnb-tag {
		color: var(--cyan);
		font-weight: 700;
		letter-spacing: 1px;
	}

	.dnb-text {
		color: var(--ink-dim);
		letter-spacing: 0.3px;
	}

	.dnb-right {
		font-size: 8px;
	}

	.dnb-hint {
		color: var(--silver);
		letter-spacing: 1px;
		font-weight: 700;
	}

	/* Filter Bar */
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

	.protocols-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 20px;
		justify-items: center;
		align-items: start;
	}

	.protocol-card-link {
		text-decoration: none;
		color: inherit;
		display: block;
		width: 100%;
		max-width: 290px;
		height: 480px;
	}

	.protocol-item-wrap {
		position: relative;
		cursor: pointer;
		width: 100%;
		height: 480px;
		transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), filter 0.22s ease;
	}


	.protocol-item-wrap:hover {
		transform: translateY(-5px);
		filter: drop-shadow(0 0 16px rgba(62, 230, 255, 0.35));
	}

	.inspect-hover-badge {
		position: absolute;
		bottom: 14px;
		left: 50%;
		transform: translateX(-50%) translateY(6px);
		z-index: 20;
		background: var(--cyan);
		color: #04080c;
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 1px;
		padding: 3px 10px;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		box-shadow: 0 0 12px var(--cyan);
		opacity: 0;
		pointer-events: none;
		transition: all 0.18s ease;
		white-space: nowrap;
	}

	.protocol-item-wrap:hover .inspect-hover-badge {
		opacity: 1;
		transform: translateX(-50%) translateY(0);
	}
</style>



