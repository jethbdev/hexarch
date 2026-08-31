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
		background: #121824;
		border: 1px solid #28364a;
		border-left: 3px solid transparent;
		padding: 8px 10px;
		margin-bottom: 6px;
		position: relative;
		transition: all 0.15s ease;
		cursor: pointer;
		outline: none;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}
	.unit-card:hover,
	.unit-card:focus-visible {
		background: #182232;
		border-color: #38bdf8;
		transform: translateX(2px);
	}
	.unit-card.selected {
		border-color: var(--rivals-gold);
		border-left: 4px solid var(--rivals-gold);
		background: rgba(245, 197, 24, 0.12);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.35);
	}
	.unit-card.dragging {
		opacity: 0.85;
		box-shadow: 0 0 18px rgba(56, 189, 248, 0.3);
	}

	.unit-card-row {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.unit-skin-col {
		flex-shrink: 0;
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: #090d14;
		border: 1px solid #28364a;
		overflow: hidden;
		transition: border-color 0.15s;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}
	.unit-card.selected .unit-skin-col {
		border-color: var(--rivals-gold);
		box-shadow: 0 0 8px rgba(245, 197, 24, 0.3);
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
		margin-bottom: 4px;
		gap: 6px;
	}
	.unit-name {
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		font-size: 13px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		line-height: 1.1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transform: skewX(-4deg);
	}
	.unit-card.selected .unit-name {
		color: var(--rivals-gold);
		text-shadow: 0 0 10px rgba(245, 197, 24, 0.5);
	}
	.unit-hp-label {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #94a3b8;
		flex-shrink: 0;
	}
	.unit-tags {
		display: flex;
		gap: 4px;
		flex-wrap: wrap;
		margin-top: 4px;
	}
	.tag {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.04em;
		padding: 1px 5px;
		border: 1px solid #28364a;
		background: #0b0f17;
		color: #94a3b8;
		transform: skewX(-6deg);
	}
	.tag.cd {
		border-color: rgba(245, 197, 24, 0.4);
		color: var(--rivals-gold);
		background: rgba(245, 197, 24, 0.1);
	}
	.tag.stealth {
		border-color: rgba(16, 185, 129, 0.4);
		color: #10b981;
		background: rgba(16, 185, 129, 0.1);
	}
	.tag.defend {
		border-color: rgba(56, 189, 248, 0.4);
		color: #38bdf8;
		background: rgba(56, 189, 248, 0.1);
	}
</style>
