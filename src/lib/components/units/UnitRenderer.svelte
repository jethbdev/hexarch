<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import type { UnitState } from '$lib/engine/state/types';

	interface Props {
		unit: UnitState;
		/** Skin render size in CSS px (map: scales with hex + camera zoom). */
		skinSize?: number;
		/** X pixel coordinate in SVG-space (already scaled to DOM pixels). */
		centerX: number;
		/** Y pixel coordinate in SVG-space (already scaled to DOM pixels). */
		centerY: number;
		/** Unit is mid-movement animation (DOM interpolation). */
		moving?: boolean;
		/** Optional facing direction (mainly for skins that use it). */
		direction?: 'n' | 'ne' | 'se' | 's' | 'sw' | 'nw';
		/**
		 * Battle move: rotate/flip the **unit graphic only** (not HP/labels).
		 * Facing comes from `UnitLayer`: direction vector from origin hex → target hex, then eased.
		 */
		moveGraphicActive?: boolean;
		/** Rotation in radians from that direction (see hex-unit-movement.html). */
		moveFacingRad?: number;
		/** Horizontal mirror when travel is in the “left” half-plane (demo `flipped`). */
		moveFlip?: boolean;
	}

	let {
		unit,
		skinSize = 72,
		centerX,
		centerY,
		moving = false,
		direction,
		moveGraphicActive = false,
		moveFacingRad = 0,
		moveFlip = false
	}: Props = $props();

	// Same as hex-unit-movement.html drawUnit: `scale(-1,1)` then `ctx.rotate(facingAngle)`.
	// `facingAngle` / tiltTarget already come from `atan2(Δy, Δx)` in screen space (y down);
	// use that value directly — do not negate (CSS rotate matches canvas 2D here).
	const moveGraphicTransform = $derived(
		moveGraphicActive
			? `${moveFlip ? 'scaleX(-1) ' : ''}rotate(${moveFacingRad}rad)`
			: undefined
	);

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

		const dt = e.dataTransfer;
		dt.effectAllowed = 'move';
		dt.setData('text/plain', `unit:${unit.type}`);
		// Omit setDragImage — custom snapshots + transforms are brittle across engines
		// and can cancel the whole drag when hotspot math disagrees with the raster.
		isDragging = true;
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

	<!-- Token body only: facing follows tile→tile direction from `UnitLayer` -->
	<div class="unit-graphic-orient" style:transform={moveGraphicTransform}>
		<SkinComponent
			{size}
			selected={isSelected}
			damaged={unit.hp < unit.maxHp * 0.5}
			critical={unit.hp < unit.maxHp * 0.25}
			stealthed={unit.isStealthed}
			disabled={unit.isDisabled}
			defending={unit.isDefending}
			moving={moving}
			direction={direction}
		/>
	</div>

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
	.unit-graphic-orient {
		display: flex;
		flex-direction: column;
		align-items: center;
		transform-origin: center center;
	}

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
