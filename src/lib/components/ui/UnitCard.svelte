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
	const SkinComponent = $derived(resolveSkin(unit.type, faction));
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
				isDragging = true;
				const el = e.currentTarget as HTMLElement;
				if (e.dataTransfer) {
					const w = el.offsetWidth;
					const h = el.offsetHeight;
					e.dataTransfer.setDragImage(el, Math.floor(w / 2), Math.floor(h / 2));
					e.dataTransfer.setData('text/plain', `unit:${unit.type}`);
					e.dataTransfer.effectAllowed = 'move';
				}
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
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		padding: 8px 10px 8px 8px;
		margin-bottom: 7px;
		position: relative;
		transition:
			border-color 0.15s,
			box-shadow 0.15s;
		cursor: pointer;
		outline: none;
	}
	.unit-card::before {
		content: '';
		position: absolute;
		left: 0;
		top: 2px;
		bottom: 2px;
		width: 2px;
		background: var(--primary);
		border-radius: 0 2px 2px 0;
		box-shadow: 0 0 6px var(--primary);
	}
	.unit-card:hover,
	.unit-card:focus-visible {
		border-color: rgba(59, 130, 246, 0.3);
		box-shadow: 0 0 12px rgba(59, 130, 246, 0.08);
	}
	.unit-card.selected {
		border-color: var(--primary);
		box-shadow:
			0 0 16px rgba(59, 130, 246, 0.15),
			inset 0 0 20px rgba(59, 130, 246, 0.04);
	}
	.unit-card.dragging {
		opacity: 0.88;
		box-shadow: 0 0 18px rgba(59, 130, 246, 0.2);
	}

	.unit-card-row {
		display: flex;
		flex-direction: row;
		align-items: flex-start;
		gap: 10px;
		padding-left: 4px;
	}

	.unit-skin-col {
		flex-shrink: 0;
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 3px;
		background: rgba(0, 0, 0, 0.25);
		border: 1px solid rgba(59, 130, 246, 0.1);
		overflow: hidden;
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
		font-family: var(--font-title);
		font-weight: 600;
		font-size: 11px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text);
		line-height: 1.2;
	}
	.unit-hp-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		flex-shrink: 0;
	}
	.unit-tags {
		display: flex;
		gap: 4px;
		flex-wrap: wrap;
		margin-top: 4px;
	}
	.tag {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.08em;
		padding: 2px 5px;
		border-radius: 2px;
		border: 1px solid rgba(59, 130, 246, 0.15);
		background: rgba(59, 130, 246, 0.04);
		color: var(--text-muted);
	}
	.tag.cd {
		border-color: rgba(255, 204, 68, 0.25);
		color: var(--gold);
		background: rgba(255, 204, 68, 0.05);
	}
	.tag.stealth {
		border-color: rgba(34, 238, 136, 0.25);
		color: var(--green);
		background: rgba(34, 238, 136, 0.05);
	}
	.tag.defend {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--primary-light);
		background: rgba(59, 130, 246, 0.06);
	}
</style>
