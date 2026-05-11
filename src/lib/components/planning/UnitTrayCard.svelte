<script lang="ts">
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import { UNIT_DEFINITIONS } from '$lib/engine/units/UnitDefinitions';
	import type { UnitType } from '$lib/engine/state/types';

	interface Props {
		unitType: UnitType;
		faction: 'blue' | 'red';
		deployed: boolean;
		ondragstart: (e: DragEvent) => void;
	}

	let { unitType, faction, deployed, ondragstart }: Props = $props();

	const stats = $derived(UNIT_DEFINITIONS[unitType]);
	const SkinComponent = $derived(resolveSkin(unitType, faction));
	let isDragging = $state(false);
</script>

<div
	class="tray-card"
	class:deployed
	class:dragging={isDragging}
	draggable={!deployed}
	ondragstart={(e) => {
		if (deployed) return;
		isDragging = true;
		ondragstart(e);
	}}
	ondragend={() => {
		isDragging = false;
	}}
	role="button"
	tabindex="0"
	aria-label="Deploy {unitType}"
>
	<div class="card-skin">
		<SkinComponent size={40} />
	</div>
	<div class="card-name">{unitType.replace(/_/g, ' ').toUpperCase()}</div>
	<div class="card-stats">
		<span class="stat-chip">MOV {stats.move}</span>
		<span class="stat-chip">RNG {stats.range}</span>
	</div>
	{#if deployed}
		<div class="placed-overlay">✓ PLACED</div>
	{/if}
</div>

<style>
	.tray-card {
		width: 72px;
		height: 96px;
		background: var(--bg-card);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		padding: 6px 4px;
		cursor: grab;
		position: relative;
		transition:
			transform 0.12s,
			box-shadow 0.12s,
			border-color 0.12s;
		user-select: none;
		flex-shrink: 0;
	}
	.tray-card:hover:not(.deployed) {
		border-color: var(--primary);
		box-shadow: 0 0 12px var(--primary-glow-strong);
		transform: translateY(-2px);
	}
	.tray-card.dragging {
		transform: scale(1.06);
		border-color: var(--primary-light);
		box-shadow: 0 0 20px var(--primary-glow-strong);
		cursor: grabbing;
		opacity: 0.85;
	}
	.tray-card.deployed {
		opacity: 0.38;
		filter: grayscale(0.7);
		cursor: not-allowed;
	}
	.card-skin {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.card-name {
		font-family: var(--font-title);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--text-muted);
		text-align: center;
		line-height: 1.2;
	}
	.card-stats {
		display: flex;
		gap: 3px;
	}
	.stat-chip {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		background: var(--bg-raised);
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		padding: 1px 4px;
	}
	.placed-overlay {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.12em;
		color: var(--green);
		background: rgba(2, 9, 18, 0.55);
		border-radius: 4px;
	}
</style>
