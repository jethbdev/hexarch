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
		/** Registered skin pack id (`default`, `benin_bronze`, …). */
		skinPack?: string;
		deployed: boolean;
		ondragstart: (e: DragEvent) => void;
	}

	let { unitType, controlPoint = false, faction, skinPack = 'default', deployed, ondragstart }: Props =
		$props();

	const gs = getState();
	const canDragRedeploy = $derived(deployed && gs.turn.phase === 'setup');
	const draggable = $derived(!deployed || canDragRedeploy);

	const stats = $derived(unitType ? UNIT_DEFINITIONS[unitType] : null);
	const SkinComponent = $derived(
		controlPoint
			? resolveSkin('control_point', faction, skinPack)
			: unitType
				? resolveSkin(unitType, faction, skinPack)
				: null
	);
	let isDragging = $state(false);
</script>

<div
	class="tray-card clip-sm"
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
			const dt = e.dataTransfer;
			if (!dt) return;
			dt.effectAllowed = 'move';
			if (controlPoint) {
				dt.setData('text/plain', 'control_point');
			} else if (unitType) {
				dt.setData('text/plain', `unit:${unitType}`);
			}
			isDragging = true;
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
			<span class="stat-chip amber">PLACE</span>
		{:else if stats}
			<span class="stat-chip">M {stats.move}</span>
			<span class="stat-chip">R {stats.range}</span>
		{/if}
	</div>
	{#if deployed}
		<div class="placed-overlay">✓ DEPLOYED</div>
	{/if}
</div>

<style>
	.tray-card {
		width: 84px;
		height: 104px;
		background: #121824;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		padding: 6px 4px;
		cursor: default;
		position: relative;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
		user-select: none;
		flex-shrink: 0;
	}
	.tray-card.cp-card:hover:not(.deployed) {
		border-color: var(--rivals-gold);
		box-shadow: 0 0 14px rgba(245, 197, 24, 0.4);
	}
	.tray-card:hover:not(.deployed):not(.cp-card) {
		border-color: #38bdf8;
		box-shadow: 0 0 14px rgba(56, 189, 248, 0.35);
		transform: translateY(-2px);
	}
	.card-skin.skin-draggable {
		cursor: grab;
		border-radius: 2px;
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
		transform: scale(1.08);
		border-color: var(--rivals-gold);
		box-shadow: 0 0 20px rgba(245, 197, 24, 0.6);
		cursor: grabbing;
		opacity: 0.85;
	}
	.tray-card.deployed:not(.redeploy-active) {
		opacity: 0.35;
		filter: grayscale(0.8);
		cursor: not-allowed;
	}
	.tray-card.deployed.redeploy-active {
		cursor: default;
	}
	.card-skin {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.card-name {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		text-align: center;
		line-height: 1.2;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 100%;
		transform: skewX(-4deg);
	}
	.card-stats {
		display: flex;
		gap: 4px;
	}
	.stat-chip {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: #94a3b8;
		background: #090d14;
		border: 1px solid #28364a;
		padding: 1px 5px;
		transform: skewX(-4deg);
	}
	.stat-chip.amber {
		color: var(--rivals-gold);
		border-color: rgba(245, 197, 24, 0.4);
	}
	.placed-overlay {
		pointer-events: none;
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: #10b981;
		background: rgba(8, 12, 18, 0.85);
	}
</style>

