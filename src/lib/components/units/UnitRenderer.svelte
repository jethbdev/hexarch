<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import type { UnitState } from '$lib/engine/state/types';

	interface Props {
		unit: UnitState;
		/** Skin render size in CSS px (map: derived from hex + zoom; cap matches fleet detail hero). */
		skinSize?: number;
		/** X pixel coordinate in SVG-space (already scaled to DOM pixels). */
		centerX: number;
		/** Y pixel coordinate in SVG-space (already scaled to DOM pixels). */
		centerY: number;
	}

	let { unit, skinSize = 72, centerX, centerY }: Props = $props();

	const gs = getState();

	const isSelected = $derived(gs.ui.selectedUnit === unit.id);
	/** In battle we want hex tiles to receive clicks for selection/targeting. */
	const battlePassThrough = $derived(gs.turn.phase !== 'setup');
	const setupDraggable = $derived(gs.turn.phase === 'setup' && unit.playerId === gs.turn.currentPlayer);
	const SkinComponent = $derived(resolveSkin(unit.type, unit.faction, unit.skin));
	const size = $derived(skinSize);

	const hpPct = $derived((unit.hp / unit.maxHp) * 100);
	const hpColor = $derived(
		hpPct > 60 ? '#22ee88' : hpPct > 30 ? '#f5a623' : '#ff3355',
	);

	let isDragging = $state(false);

	function handleDragStart(e: DragEvent) {
		if (!setupDraggable || !e.dataTransfer) return;

		isDragging = true;

		const el = e.currentTarget as HTMLElement;
		const w = el.offsetWidth;
		const h = el.offsetHeight;
		e.dataTransfer.effectAllowed = 'move';
		// `DeploymentZoneOverlay` reads `text/plain` and expects `unit:<unitType>`.
		e.dataTransfer.setData('text/plain', `unit:${unit.type}`);
		e.dataTransfer.setDragImage(el, Math.floor(w / 2), Math.floor(h / 2));
	}

	function handleDragEnd() {
		isDragging = false;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="unit-wrapper"
	class:selected={isSelected}
	class:battle-pass-through={battlePassThrough}
	class:setup-draggable={setupDraggable}
	class:dragging={isDragging}
	style:left="{centerX}px"
	style:top="{centerY}px"
	style:z-index={isSelected ? 10 : 1}
	style:width="{size}px"
	style:height="{size}px"
	draggable={setupDraggable}
	ondragstart={handleDragStart}
	ondragend={handleDragEnd}
>
	<!-- Health bar -->
	<div class="hp-bar" style:width="{size}px">
		<div class="hp-fill" style:width="{hpPct}%" style:background={hpColor}></div>
	</div>

	<!-- Skin component -->
	<SkinComponent
		{size}
		selected={isSelected}
		damaged={unit.hp < unit.maxHp * 0.5}
		critical={unit.hp < unit.maxHp * 0.25}
		stealthed={unit.isStealthed}
		disabled={unit.isDisabled}
		defending={unit.isDefending}
	/>

	<!-- Unit type label -->
	<div class="unit-label">{unit.type.slice(0, 3).toUpperCase()}</div>

	<!-- Stealth indicator -->
	{#if unit.isStealthed}
		<div class="status-badge stealth" title="Stealthed">●</div>
	{/if}

	<!-- Disabled indicator -->
	{#if unit.isDisabled}
		<div class="status-badge disabled" title="Disabled">⚡</div>
	{/if}

	<!-- Defending indicator -->
	{#if unit.isDefending}
		<div class="status-badge defending" title="Defending">🛡</div>
	{/if}
</div>

<style>
	.unit-wrapper {
		position: absolute;
		transform: translate(-50%, -50%);
		pointer-events: auto;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
	}

	.unit-wrapper.selected {
		filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.7));
	}

	.unit-wrapper.battle-pass-through {
		pointer-events: none;
		cursor: default;
	}

	.unit-wrapper.setup-draggable {
		cursor: grab;
	}
	.unit-wrapper.setup-draggable:active {
		cursor: grabbing;
	}

	.unit-wrapper.dragging {
		cursor: grabbing;
		opacity: 0.82;
		filter: drop-shadow(0 0 14px rgba(59, 130, 246, 0.28));
	}

	.hp-bar {
		height: 3px;
		background: rgba(0, 0, 0, 0.5);
		border-radius: 2px;
	}

	.hp-fill {
		height: 100%;
		border-radius: 2px;
		transition: width 0.3s;
	}

	.unit-label {
		font-family: 'Share Tech Mono', 'Courier New', monospace;
		font-size: 7px;
		color: #6a9ab8;
		text-align: center;
		letter-spacing: 0.05em;
		line-height: 1;
	}

	.status-badge {
		font-size: 7px;
		position: absolute;
		top: -4px;
		right: -4px;
	}

	.stealth   { color: rgba(100, 200, 255, 0.8); }
	.disabled  { color: rgba(255, 220, 50, 0.9);  }
	.defending { color: rgba(50, 200, 100, 0.9);  }
</style>
