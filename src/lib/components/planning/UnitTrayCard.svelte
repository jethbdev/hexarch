<script lang="ts">
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import { UNIT_DEFINITIONS } from '$lib/engine/units/UnitDefinitions';
	import type { UnitType } from '$lib/engine/state/types';
	import { getState } from '$lib/engine/state/gameState.svelte';

	interface Props {
		unitType?: UnitType;
		/** Objective marker — drag to any valid hex in your deployment band. */
		controlPoint?: boolean;
		faction: 'blue' | 'red';
		deployed: boolean;
		ondragstart: (e: DragEvent) => void;
	}

	let { unitType, controlPoint = false, faction, deployed, ondragstart }: Props = $props();

	const gs = getState();
	const canDragRedeploy = $derived(deployed && gs.turn.phase === 'setup');
	const draggable = $derived(!deployed || canDragRedeploy);

	const stats = $derived(unitType ? UNIT_DEFINITIONS[unitType] : null);
	const SkinComponent = $derived(
		controlPoint ? resolveSkin('control_point', faction) : unitType ? resolveSkin(unitType, faction) : null
	);
	let isDragging = $state(false);
</script>

<div
	class="tray-card"
	class:deployed
	class:redeploy-active={canDragRedeploy}
	class:cp-card={controlPoint}
	class:dragging={isDragging}
	aria-label={controlPoint ? 'Deploy control point' : `Deploy ${unitType}`}
>
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="card-skin"
		class:skin-draggable={draggable}
		class:cp-skin={controlPoint}
		{draggable}
		ondragstart={(e) => {
			if (!draggable) return;
			isDragging = true;
			const el = e.currentTarget as HTMLElement;
			if (e.dataTransfer) {
				const w = el.offsetWidth;
				const h = el.offsetHeight;
				e.dataTransfer.setDragImage(el, Math.floor(w / 2), Math.floor(h / 2));
				if (controlPoint) {
					e.dataTransfer.setData('text/plain', 'control_point');
				} else if (unitType) {
					e.dataTransfer.setData('text/plain', `unit:${unitType}`);
				}
				e.dataTransfer.effectAllowed = 'move';
			}
			ondragstart(e);
		}}
		ondragend={() => {
			isDragging = false;
		}}
	>
		{#if SkinComponent}
			<SkinComponent size={controlPoint ? 44 : 40} />
		{/if}
	</div>
	<div class="card-name">
		{controlPoint ? 'CTRL PT' : (unitType ?? '').replace(/_/g, ' ').toUpperCase()}
	</div>
	<div class="card-stats">
		{#if controlPoint}
			<span class="stat-chip">PLACE</span>
		{:else if stats}
			<span class="stat-chip">MOV {stats.move}</span>
			<span class="stat-chip">RNG {stats.range}</span>
		{/if}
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
		cursor: default;
		position: relative;
		transition:
			transform 0.12s,
			box-shadow 0.12s,
			border-color 0.12s;
		user-select: none;
		flex-shrink: 0;
	}
	.tray-card.cp-card:hover:not(.deployed) {
		border-color: #d4af37;
		box-shadow: 0 0 12px rgba(212, 175, 55, 0.35);
	}
	.tray-card:hover:not(.deployed):not(.cp-card) {
		border-color: var(--primary);
		box-shadow: 0 0 12px var(--primary-glow-strong);
		transform: translateY(-2px);
	}
	.card-skin.skin-draggable {
		cursor: grab;
		border-radius: 3px;
	}
	.card-skin.skin-draggable:active {
		cursor: grabbing;
	}
	.cp-skin {
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.tray-card.dragging {
		transform: scale(1.06);
		border-color: var(--primary-light);
		box-shadow: 0 0 20px var(--primary-glow-strong);
		cursor: grabbing;
		opacity: 0.85;
	}
	.tray-card.deployed:not(.redeploy-active) {
		opacity: 0.38;
		filter: grayscale(0.7);
		cursor: not-allowed;
	}
	.tray-card.deployed.redeploy-active {
		cursor: default;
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
		pointer-events: none;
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
