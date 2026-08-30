<script lang="ts">
	import type { UnitState } from '$lib/engine/state/types';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import HpBar from './HpBar.svelte';

	interface Props {
		unit: UnitState;
		selected: boolean;
	}
	let { unit, selected }: Props = $props();

	const gs = getState();

	const faction = $derived<'blue' | 'red'>(unit.playerId === 0 ? 'blue' : 'red');
	const SkinComponent = $derived(resolveSkin(unit.type, faction, unit.skin));
	const setupRelocate = $derived(
		gs.turn.phase === 'setup' && unit.playerId === gs.turn.currentPlayer
	);
	let isDragging = $state(false);

	function handleClick() {
		gs.ui.selectedUnit = selected ? null : unit.id;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="unit-card"
	class:selected
	class:dragging={isDragging}
	onclick={handleClick}
	role="button"
	tabindex="0"
	onkeydown={(e) => e.key === 'Enter' && handleClick()}
>
	<div class="unit-card-row">
		<div
			class="unit-skin-col"
			class:skin-draggable={setupRelocate}
			draggable={setupRelocate}
			role="presentation"
			ondragstart={(e) => {
				if (!setupRelocate) return;
				const dt = e.dataTransfer;
				if (!dt) return;
				dt.effectAllowed = 'move';
				dt.setData('text/plain', `unit:${unit.type}`);
				isDragging = true;
			}}
			ondragend={() => {
				isDragging = false;
			}}
		>
			<SkinComponent size={40} />
		</div>
		<div class="unit-meta-col">
			<div class="unit-top">
				<span class="unit-name">{unit.type.replace(/_/g, ' ').toUpperCase()}</span>
				<span class="unit-hp-label">{unit.hp}/{unit.maxHp} HP</span>
			</div>
			<HpBar current={unit.hp} max={unit.maxHp} />
			<div class="unit-tags">
				<span class="tag">MOV {unit.move}</span>
				<span class="tag">RNG {unit.range}</span>
				<span class="tag">DMG {unit.damage}</span>
				{#if unit.currentCooldown > 0}
					<span class="tag cd">CD {unit.currentCooldown}</span>
				{/if}
				{#if unit.isStealthed}
					<span class="tag stealth">HIDDEN</span>
				{/if}
				{#if unit.isDefending}
					<span class="tag defend">DEFEND</span>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.unit-card {
		background: var(--panel-2);
		border: 1px solid var(--line);
		border-left: 3px solid transparent;
		padding: 8px 10px;
		margin-bottom: 6px;
		position: relative;
		transition:
			background 0.15s,
			border-color 0.15s,
			transform 0.15s,
			box-shadow 0.15s;
		cursor: pointer;
		outline: none;
	}
	.unit-card:hover,
	.unit-card:focus-visible {
		background: #161c20;
		border-left-color: var(--line-strong);
		transform: translateX(2px);
	}
	.unit-card.selected {
		border-left-color: var(--cyan);
		background: rgba(62, 230, 255, 0.06);
		box-shadow:
			0 0 18px -6px rgba(62, 230, 255, 0.4),
			inset 0 0 0 1px rgba(62, 230, 255, 0.15);
	}
	.unit-card.dragging {
		opacity: 0.85;
		box-shadow: 0 0 18px rgba(62, 230, 255, 0.2);
	}

	.unit-card-row {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.unit-skin-col {
		flex-shrink: 0;
		width: 38px;
		height: 38px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.35);
		border: 1px solid var(--line);
		overflow: hidden;
		transition: border-color 0.15s;
	}
	.unit-card.selected .unit-skin-col {
		border-color: rgba(62, 230, 255, 0.3);
		box-shadow: 0 0 8px rgba(62, 230, 255, 0.2);
	}
	.unit-skin-col.skin-draggable {
		cursor: grab;
	}
	.unit-skin-col.skin-draggable:active {
		cursor: grabbing;
	}

	.unit-meta-col {
		flex: 1;
		min-width: 0;
	}

	.unit-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 5px;
		gap: 6px;
	}
	.unit-name {
		font-family: var(--f-head);
		font-weight: 600;
		font-size: 11.5px;
		letter-spacing: 0.6px;
		text-transform: uppercase;
		color: var(--ink);
		line-height: 1.2;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.unit-card.selected .unit-name {
		color: var(--cyan);
		text-shadow: 0 0 10px rgba(62, 230, 255, 0.4);
	}
	.unit-hp-label {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
		flex-shrink: 0;
	}
	.unit-tags {
		display: flex;
		gap: 4px;
		flex-wrap: wrap;
		margin-top: 4px;
	}
	.tag {
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 0.3px;
		padding: 2px 5px;
		border: 1px solid var(--line);
		background: rgba(255, 255, 255, 0.02);
		color: var(--ink-dim);
	}
	.tag.cd {
		border-color: rgba(255, 176, 32, 0.3);
		color: var(--amber);
		background: rgba(255, 176, 32, 0.06);
	}
	.tag.stealth {
		border-color: rgba(62, 255, 163, 0.3);
		color: var(--green);
		background: rgba(62, 255, 163, 0.06);
	}
	.tag.defend {
		border-color: rgba(62, 230, 255, 0.3);
		color: var(--cyan);
		background: rgba(62, 230, 255, 0.06);
	}
</style>
