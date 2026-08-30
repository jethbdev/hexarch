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
	let equippedProtocolId = $state<ProtocolId>('blitz');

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
	const equippedProtocol = $derived(PROTOCOLS.find((p) => p.id === equippedProtocolId) ?? PROTOCOLS[0]);
</script>

<div class="protocols-page">
	<PageHeader title="STRATEGIC PROTOCOLS" sub="{totalCount} COMBAT DOCTRINES AVAILABLE" />

	<!-- Active Doctrine Status Banner -->
	<div class="active-doctrine-banner">
		<div class="adb-left">
			<div class="adb-icon">
				<svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="2">
					<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
				</svg>
			</div>
			<div class="adb-info">
				<div class="adb-meta">
					<StatusDot status="online" pulse />
					<span class="adb-tag">ACTIVE FLEET DOCTRINE</span>
					<span class="adb-cat">// {equippedProtocol.category.toUpperCase()}</span>
				</div>
				<h2 class="adb-title">{equippedProtocol.name}</h2>
			</div>
		</div>
		<div class="adb-right">
			<div class="adb-modifier">
				<span class="mod-lbl">TACTICAL MODIFIER</span>
				<span class="mod-val hi-cyan">{equippedProtocol.heroModifier}</span>
			</div>
			<div class="adb-timing">
				<span class="mod-lbl">ACTIVE WINDOW</span>
				<span class="mod-val">{equippedProtocol.timing}</span>
			</div>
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
				<div
					class="protocol-item-wrap"
					class:is-equipped={proto.id === equippedProtocolId}
					onclick={() => (equippedProtocolId = proto.id)}
					role="button"
					tabindex="0"
					onkeydown={(e) => {
						if (e.key === 'Enter' || e.key === ' ') equippedProtocolId = proto.id;
					}}
				>
					{#if proto.id === equippedProtocolId}
						<div class="equipped-tag">
							<span>◈ EQUIPPED</span>
						</div>
					{/if}
					<Comp />
				</div>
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

	/* Active Banner */
	.active-doctrine-banner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 24px;
		background: linear-gradient(90deg, rgba(62, 230, 255, 0.08), rgba(14, 18, 21, 0.8));
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
	}

	.adb-left {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.adb-icon {
		width: 38px;
		height: 38px;
		display: grid;
		place-items: center;
		background: rgba(62, 230, 255, 0.12);
		border: 1px solid var(--cyan);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.3);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}
	.adb-icon svg { width: 22px; height: 22px; }

	.adb-info {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.adb-meta {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1px;
	}

	.adb-tag {
		color: var(--cyan);
		font-weight: 700;
	}

	.adb-cat {
		color: var(--ink-dim);
	}

	.adb-title {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 2px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
		text-shadow: 0 0 16px rgba(62, 230, 255, 0.35);
	}

	.adb-right {
		display: flex;
		align-items: center;
		gap: 24px;
	}

	.adb-modifier, .adb-timing {
		display: flex;
		flex-direction: column;
		gap: 2px;
		text-align: right;
	}

	.mod-lbl {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.mod-val {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
	}

	.hi-cyan { color: var(--cyan); }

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
	}

	.protocol-item-wrap {
		position: relative;
		cursor: pointer;
		transition: transform 0.2s ease;
	}

	.protocol-item-wrap:hover {
		transform: translateY(-4px);
	}

	.protocol-item-wrap.is-equipped {
		filter: drop-shadow(0 0 16px rgba(62, 230, 255, 0.3));
	}

	.equipped-tag {
		position: absolute;
		top: -8px;
		right: 12px;
		z-index: 15;
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		color: #04080c;
		background: var(--cyan);
		padding: 2px 8px;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		box-shadow: 0 0 10px var(--cyan);
	}
</style>


