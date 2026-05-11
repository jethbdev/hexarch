<script lang="ts">
	import type { UnitType, BaseUnitStats } from '$lib/engine/state/types';
	import { UNIT_DEFINITIONS } from '$lib/engine/units/UnitDefinitions';
	import type { PreviewTab } from './PreviewAnimationBridge';
	import {
		resolveAbilityTraits,
		getAbilityPreviewDescription,
		getAttackPreviewDescription,
		getDefendPreviewDescription,
		getReactionPreviewDescription,
		getPreviewTitle,
		getPreviewDetails
	} from './PreviewAnimationBridge';
	import PreviewMiniMap from './PreviewMiniMap.svelte';

	interface Props {
		unitType: UnitType;
		unitStats?: BaseUnitStats;
		skinKey?: string;
	}

	let { unitType, unitStats: propStats, skinKey = 'default' }: Props = $props();

	let activeTab = $state<PreviewTab>('ability');
	let replayKey = $state(0);

	// Ref for the map column div to listen for the preview:loop CustomEvent
	let mapColumn: HTMLDivElement | undefined = $state();

	$effect(() => {
		const el = mapColumn;
		if (!el) return;
		const handler = () => {
			replayKey++;
		};
		el.addEventListener('preview:loop', handler);
		return () => el.removeEventListener('preview:loop', handler);
	});

	const stats = $derived(propStats ?? UNIT_DEFINITIONS[unitType]);
	const abilityTraits = $derived(resolveAbilityTraits(unitType));

	function setTab(tab: PreviewTab) {
		activeTab = tab;
		replayKey++;
	}

	function replay() {
		replayKey++;
	}

	const tabs: { id: PreviewTab; label: string; icon: string }[] = [
		{ id: 'ability', label: 'ABILITY', icon: '⚡' },
		{ id: 'attack', label: 'ATTACK', icon: '⟐' },
		{ id: 'defend', label: 'DEFEND', icon: '🛡' },
		{ id: 'reaction', label: 'REACTION', icon: '↯' }
	];

	// Description derived from active tab and unit type
	const previewTitle = $derived(getPreviewTitle(activeTab, unitType));

	const previewDescription = $derived(() => {
		switch (activeTab) {
			case 'ability':
				return getAbilityPreviewDescription(unitType);
			case 'attack':
				return getAttackPreviewDescription(unitType);
			case 'defend':
				return getDefendPreviewDescription(unitType);
			case 'reaction':
				return getReactionPreviewDescription(unitType);
		}
	});

	const previewDetails = $derived(getPreviewDetails(activeTab, unitType));

	// Tab-specific color
	const tabColor = $derived(() => {
		switch (activeTab) {
			case 'ability':
				return 'var(--gold)';
			case 'attack':
				return 'var(--red)';
			case 'defend':
				return 'var(--green)';
			case 'reaction':
				return 'var(--gold)';
		}
	});

	const tabColorValue = $derived(tabColor());
	const descriptionValue = $derived(previewDescription());
</script>

<div class="ability-preview-panel">
	<!-- Header row -->
	<div class="panel-header">
		<h3 class="panel-title">ABILITY PREVIEW</h3>
		<div class="tab-bar">
			{#each tabs as tab (tab.id)}
				<button
					class="tab-btn"
					class:active={activeTab === tab.id}
					style:border-bottom-color={activeTab === tab.id ? tabColorValue : 'transparent'}
					style:color={activeTab === tab.id ? tabColorValue : 'var(--text-dim)'}
					style:text-shadow={activeTab === tab.id ? '0 0 8px rgba(59,130,246,0.6)' : 'none'}
					onclick={() => setTab(tab.id)}
					aria-label="Switch to {tab.label} preview"
				>
					<span class="tab-icon">{tab.icon}</span>
					<span class="tab-label">{tab.label}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Content: two-column layout -->
	<div class="panel-body">
		<!-- Left: Mini-map — listens for preview:loop CustomEvent from PreviewMiniMap -->
		<div class="map-column" bind:this={mapColumn}>
			<PreviewMiniMap {unitType} unitStats={stats} previewType={activeTab} {replayKey} {skinKey} />
			<button class="replay-btn" onclick={replay} aria-label="Replay animation">
				<span class="replay-icon">↺</span>
				<span class="replay-label">REPLAY</span>
			</button>
		</div>

		<!-- Right: Description -->
		<div class="desc-column">
			<div class="desc-title" style:color={tabColorValue}>
				{previewTitle}
			</div>
			<p class="desc-prose">
				{descriptionValue}
			</p>
			<ul class="desc-details">
				{#each previewDetails as detail (detail)}
					<li class="desc-detail-item">
						<span class="detail-bullet" style:color={tabColorValue}>▸</span>
						<span class="detail-text">{detail}</span>
					</li>
				{/each}
			</ul>
			{#if activeTab === 'ability'}
				<div class="desc-trait" style:border-color={tabColorValue}>
					<span class="trait-label" style:color={tabColorValue}>
						{abilityTraits.isAoe
							? 'AOE'
							: abilityTraits.isSweep
								? 'SWEEP'
								: abilityTraits.isUtility
									? 'UTILITY'
									: 'TARGETED'}
					</span>
					<span class="trait-desc">
						{abilityTraits.isAoe
							? `Affects a ${abilityTraits.aoeRadius}-hex radius area`
							: abilityTraits.isSweep
								? 'Scans in a rotating arc pattern'
								: abilityTraits.isUtility
									? 'No direct damage — tactical effect'
									: 'Direct effect on a single target'}
					</span>
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.ability-preview-panel {
		display: flex;
		flex-direction: column;
		gap: 0;
		min-height: 0;
		flex: 1;
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		overflow: hidden;
	}

	.panel-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 12px;
		border-bottom: 1px solid var(--border-dim);
		background: linear-gradient(180deg, rgba(5, 14, 28, 0.8), rgba(2, 9, 18, 0.6));
		flex-shrink: 0;
	}

	.panel-title {
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--text-dim);
		margin: 0;
	}

	.tab-bar {
		display: flex;
		gap: 2px;
	}

	.tab-btn {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 4px 8px;
		border: none;
		border-bottom: 2px solid transparent;
		background: none;
		cursor: pointer;
		transition: all 0.2s ease;
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-dim);
	}

	.tab-btn:hover {
		color: var(--text-muted);
		background: rgba(59, 130, 246, 0.04);
	}

	.tab-btn.active {
		background: rgba(59, 130, 246, 0.06);
	}

	.tab-icon {
		font-size: 12px;
		line-height: 1;
	}

	.tab-label {
		line-height: 1;
	}

	.panel-body {
		display: flex;
		gap: 14px;
		padding: 12px;
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}

	/* Left column: mini-map */
	.map-column {
		flex: 1 1 55%;
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
		min-height: 0;
	}

	/* Replay button */
	.replay-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 5px;
		padding: 4px 10px;
		border: 1px solid var(--border-dim);
		border-radius: 3px;
		background: rgba(59, 130, 246, 0.04);
		color: var(--text-muted);
		cursor: pointer;
		transition: all 0.15s ease;
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 9px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		align-self: flex-end;
	}

	.replay-btn:hover {
		border-color: var(--primary);
		color: var(--primary);
		background: rgba(59, 130, 246, 0.08);
		box-shadow: 0 0 8px rgba(59, 130, 246, 0.15);
	}

	.replay-btn:active {
		transform: scale(0.97);
	}

	.replay-icon {
		font-size: 12px;
		line-height: 1;
		transition: transform 0.3s ease;
	}

	.replay-btn:hover .replay-icon {
		transform: rotate(-180deg);
	}

	.replay-label {
		line-height: 1;
	}

	/* Right column: description */
	.desc-column {
		flex: 1 1 45%;
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
		min-height: 0;
		overflow: hidden;
	}

	.desc-title {
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		padding-bottom: 4px;
		border-bottom: 1px solid var(--border-dim);
	}

	.desc-prose {
		font-family: var(--font-ui), 'Exo 2', sans-serif;
		font-size: 12px;
		line-height: 1.55;
		color: var(--text-muted);
		margin: 0;
	}

	.desc-details {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.desc-detail-item {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.detail-bullet {
		font-size: 10px;
		flex-shrink: 0;
	}

	.detail-text {
		font-family: var(--font-ui), 'Exo 2', sans-serif;
		font-size: 11px;
		color: var(--text);
		line-height: 1.4;
	}

	.desc-trait {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 8px;
		border: 1px solid;
		border-radius: 3px;
		background: rgba(0, 0, 0, 0.15);
		margin-top: 4px;
	}

	.trait-label {
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.trait-desc {
		font-family: var(--font-ui), 'Exo 2', sans-serif;
		font-size: 11px;
		color: var(--text-muted);
		line-height: 1.4;
	}

	/* Responsive: stack columns on narrow screens */
	@media (max-width: 480px) {
		.panel-body {
			flex-direction: column;
		}

		.map-column {
			flex: none;
		}

		.desc-column {
			flex: none;
		}
	}
</style>
