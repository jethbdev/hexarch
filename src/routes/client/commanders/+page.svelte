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

<div class="rivals-protocols-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="page-content-stage">
		<PageHeader
			title="FLEET COMMANDERS"
			sub="{totalCount} COMMANDERS & STRATEGIC DOCTRINES AVAILABLE"
		/>

		<!-- Category Filter Bar -->
		<div class="filter-bar">
			<FilterTabs tabs={PROTOCOL_CATEGORIES} active={activeFilter} onchange={(key) => (activeFilter = key)} />
		</div>

		<!-- Protocols Deck Grid -->
		<div class="ibody">
			<div class="protocols-grid">
				{#each filteredProtocols as proto (proto.id)}
					{@const Comp = PROTOCOL_COMPONENTS[proto.id]}
					<a href="/client/commanders/{proto.id}" class="protocol-card-link">
						<div class="protocol-item-wrap">
							<div class="inspect-hover-badge">
								<span>INSPECT DOSSIER ›</span>
							</div>
							<Comp />
						</div>
					</a>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.rivals-protocols-page {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: #0c1017;
	}

	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #100d1c 0%, #0a0812 50%, #05040a 100%);
		background-image: radial-gradient(rgba(139, 92, 246, 0.08) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 40%, #2e1065 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(139, 92, 246, 0.2) 1.5px, transparent 1.5px);
		background-size: 10px 10px;
		opacity: 0.35;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 40px;
		background: rgba(139, 92, 246, 0.5);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 12px rgba(139, 92, 246, 0.4);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 22px;
		height: 44px;
		background: rgba(6, 182, 212, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 16px rgba(6, 182, 212, 0.5);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	/* Filter Bar */
	.filter-bar {
		display: flex;
		align-items: center;
		padding: 8px 24px;
		background: rgba(19, 23, 31, 0.92);
		border-bottom: 1px solid #28364a;
		flex-shrink: 0;
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 20px 24px;
	}

	.protocols-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 20px;
		justify-items: center;
		align-items: start;
	}

	.protocol-card-link {
		text-decoration: none;
		color: inherit;
		display: block;
		width: 100%;
		max-width: 270px;
		height: 380px;
	}

	.protocol-item-wrap {
		position: relative;
		cursor: pointer;
		width: 100%;
		height: 380px;
		transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), filter 0.22s ease;
	}

	.inspect-hover-badge {
		position: absolute;
		bottom: 14px;
		left: 50%;
		transform: translateX(-50%) translateY(6px);
		z-index: 20;
		background: var(--rivals-gold);
		color: #000000;
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		padding: 4px 14px;
		clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%);
		box-shadow: 0 0 14px rgba(245, 197, 24, 0.6);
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



