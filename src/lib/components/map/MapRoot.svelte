<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { hexToScreen, offsetToAxial } from '$lib/engine/map/HexMath';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import TerrainLayer from './TerrainLayer.svelte';
	import OverlayLayer from './OverlayLayer.svelte';
	import EffectsLayer from './EffectsLayer.svelte';
	import AnimationLayer from './AnimationLayer.svelte';
	import AnimationController from './AnimationController.svelte';
	import UnitLayer from './UnitLayer.svelte';
	import CoordOverlay from './CoordOverlay.svelte';
	import DeploymentZoneOverlay from '$lib/components/planning/DeploymentZoneOverlay.svelte';
	import UnitActionPopover from '$lib/components/battle/UnitActionPopover.svelte';
	import type { UnitType, HexCoord } from '$lib/engine/state/types';

	const gs = getState();

	// ---------------------------------------------------------------------------
	// Derived map data
	// ---------------------------------------------------------------------------

	const tiles = $derived([...gs.map.tiles.values()]);
	const debugEnabled = $derived(gs.debug.enabled && gs.debug.showCoords);

	// ---------------------------------------------------------------------------
	// ViewBox computation
	// ---------------------------------------------------------------------------

	interface ViewBoxData {
		str: string;
		vx: number;
		vy: number;
		vw: number;
		vh: number;
	}

	function computeViewBox(cols: number, rows: number, hexRadius: number): ViewBoxData {
		let minX = Infinity,
			minY = Infinity,
			maxX = -Infinity,
			maxY = -Infinity;
		const SQRT3 = Math.sqrt(3);
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const { q, r } = offsetToAxial(col, row);
				const { x, y } = hexToScreen(q, r, hexRadius);
				// Pointy-top half-extents: ±(sqrt(3)/2)*R horizontal, ±R vertical
				minX = Math.min(minX, x - (SQRT3 / 2) * hexRadius);
				minY = Math.min(minY, y - hexRadius);
				maxX = Math.max(maxX, x + (SQRT3 / 2) * hexRadius);
				maxY = Math.max(maxY, y + hexRadius);
			}
		}
		const pad = 4;
		const vx = minX - pad;
		const vy = minY - pad;
		const vw = maxX - minX + pad * 2;
		const vh = maxY - minY + pad * 2;
		return { str: `${vx} ${vy} ${vw} ${vh}`, vx, vy, vw, vh };
	}

	const vb = $derived(computeViewBox(gs.map.cols, gs.map.rows, gs.map.hexRadius));

	const svgViewBox = $derived(vb.str);

	// Animation layer SVG ref — passed to AnimationController so it can draw animations
	let animSvg = $state<SVGSVGElement | null>(null);

	// ---------------------------------------------------------------------------
	// Container pixel size tracking (for DOM↔SVG coordinate mapping)
	// ---------------------------------------------------------------------------

	let containerEl = $state<HTMLDivElement | null>(null);
	let containerW = $state<number>(0);
	let containerH = $state<number>(0);

	$effect(() => {
		if (!containerEl) return;
		const obs = new ResizeObserver((entries) => {
			const entry = entries[0];
			if (entry) {
				containerW = entry.contentRect.width;
				containerH = entry.contentRect.height;
			}
		});
		obs.observe(containerEl);
		return () => obs.disconnect();
	});

	// Scale factors: SVG viewBox units → CSS pixels
	// SVG uses "meet" scaling (uniform), so find the constraining dimension
	const scaleX = $derived(
		containerW > 0 && vb.vw > 0 ? Math.min(containerW / vb.vw, containerH / vb.vh) : 1
	);
	const scaleY = $derived(scaleX);

	// Offset: the SVG "meet" alignment centers the viewBox in the container
	const svgOffsetX = $derived(containerW > 0 ? (containerW - vb.vw * scaleX) / 2 : 0);
	const svgOffsetY = $derived(containerH > 0 ? (containerH - vb.vh * scaleY) / 2 : 0);

	// DOM origin = where SVG point (vx, vy) lands in CSS pixels
	const domOriginX = $derived(svgOffsetX - vb.vx * scaleX);
	const domOriginY = $derived(svgOffsetY - vb.vy * scaleY);

	// ---------------------------------------------------------------------------
	// Interaction handlers
	// ---------------------------------------------------------------------------

	function handleHexClick(q: number, r: number) {
		const { selectedUnit, movableHexes, attackableHexes, pendingAction } = gs.ui;
		const key = `${q},${r}`;

		// Pending action: MOVE
		if (pendingAction?.type === 'move' && movableHexes.has(key)) {
			dispatch({ type: 'MOVE_UNIT', unitId: pendingAction.unitId, targetHex: { q, r } });
			clearPendingAction();
			return;
		}

		// Pending action: ATTACK
		if (pendingAction?.type === 'attack') {
			const targetUnit = gs.units.find((u) => u.hex.q === q && u.hex.r === r);
			if (targetUnit && attackableHexes.has(key)) {
				dispatch({ type: 'ATTACK', attackerId: pendingAction.unitId, targetId: targetUnit.id });
				clearPendingAction();
				return;
			}
		}

		// Pending action: ABILITY
		if (pendingAction?.type === 'ability') {
			dispatch({ type: 'USE_ABILITY', unitId: pendingAction.unitId, abilityTarget: { q, r } });
			clearPendingAction();
			return;
		}

		// Legacy: direct move/attack without pending action
		if (selectedUnit && movableHexes.has(key)) {
			dispatch({ type: 'MOVE_UNIT', unitId: selectedUnit, targetHex: { q, r } });
			return;
		}

		const unitOnHex = gs.units.find((u) => u.hex.q === q && u.hex.r === r);

		if (selectedUnit && unitOnHex && attackableHexes.has(key)) {
			dispatch({ type: 'ATTACK', attackerId: selectedUnit, targetId: unitOnHex.id });
			return;
		}

		// Default: select/deselect
		if (unitOnHex && unitOnHex.playerId === gs.turn.currentPlayer) {
			gs.ui.selectedUnit = unitOnHex.id;
			gs.ui.selectedHex = { q, r };
		} else {
			gs.ui.selectedUnit = null;
			gs.ui.selectedHex = { q, r };
		}
		gs.ui.pendingAction = null;
		gs.ui.movableHexes = new Set();
		gs.ui.attackableHexes = new Set();
	}

	function clearPendingAction() {
		gs.ui.pendingAction = null;
		gs.ui.movableHexes = new Set();
		gs.ui.attackableHexes = new Set();
	}

	// Handle unit drop from planning phase tray
	function handleUnitDrop(unitType: UnitType, hex: HexCoord) {
		dispatch({
			type: 'DEPLOY_UNIT',
			unitType,
			hex,
			playerId: gs.turn.currentPlayer
		});
	}

	// Selected unit data for popover
	const selectedUnitData = $derived(
		gs.ui.selectedUnit ? gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null : null
	);

	function handleHexHover(q: number, r: number) {
		gs.ui.hoveredHex = { q, r };
	}
</script>

<div
	class="map-root"
	bind:this={containerEl}
	bind:clientWidth={containerW}
	bind:clientHeight={containerH}
>
	<!-- CSS radar sweep + rings (z-index 0, beneath SVG layers) -->
	<div class="radar-sweep" aria-hidden="true"></div>
	<div class="radar-ring" style:width="160px" style:height="160px" aria-hidden="true"></div>
	<div class="radar-ring" style:width="320px" style:height="320px" aria-hidden="true"></div>
	<div class="radar-ring" style:width="480px" style:height="480px" aria-hidden="true"></div>

	<!-- Scan line -->
	<div class="scan-line" aria-hidden="true"></div>

	<!-- Terrain layer (z-index 1) -->
	<svg class="layer terrain-svg" viewBox={svgViewBox}>
		<TerrainLayer
			{tiles}
			hexRadius={gs.map.hexRadius}
			onHexClick={handleHexClick}
			onHexHover={handleHexHover}
		/>
	</svg>

	<!-- Deployment zone layer (z-index 1.5, above terrain, below overlay) -->
	{#if gs.turn.phase === 'planning'}
		<svg class="layer deploy-svg" viewBox={svgViewBox} style:z-index="2">
			<DeploymentZoneOverlay
				playerId={gs.turn.currentPlayer}
				hexRadius={gs.map.hexRadius}
				onUnitDropped={handleUnitDrop}
			/>
		</svg>
	{/if}

	<!-- Overlay layer (z-index 2) -->
	<svg class="layer overlay-svg" viewBox={svgViewBox} style:pointer-events="none">
		<OverlayLayer
			selectedHex={gs.ui.selectedHex}
			movableHexes={gs.ui.movableHexes}
			attackableHexes={gs.ui.attackableHexes}
			hexRadius={gs.map.hexRadius}
			phase={gs.turn.phase}
			currentPlayer={gs.turn.currentPlayer}
			showCenter={gs.debug.enabled && gs.debug.showCenter}
			{tiles}
		/>
	</svg>

	<!-- Effects layer (z-index 3) -->
	<svg class="layer effects-svg" viewBox={svgViewBox} style:pointer-events="none">
		<EffectsLayer {tiles} hexRadius={gs.map.hexRadius} />
	</svg>

	<!-- Animation overlay layer (z-index 3.5) — drawn into imperatively by animation engine -->
	<AnimationLayer
		viewBox={svgViewBox}
		onMount={(svg) => {
			animSvg = svg;
		}}
	/>

	<!-- Unit DOM layer (z-index 4) -->
	<div
		class="layer unit-dom-layer"
		style:pointer-events="none"
		style={`left: ${domOriginX}px; top: ${domOriginY}px; width: ${vb.vw * scaleX}px; height: ${vb.vh * scaleY}px;`}
	>
		<UnitLayer
			units={gs.units}
			fog={gs.fog}
			hexRadius={gs.map.hexRadius}
			{scaleX}
			{scaleY}
			originX={vb.vx}
			originY={vb.vy}
		/>
	</div>

	<!-- Debug coord overlay (z-index 5) -->
	{#if debugEnabled}
		<svg class="layer debug-svg" viewBox={svgViewBox} style:pointer-events="none">
			<CoordOverlay {tiles} hexRadius={gs.map.hexRadius} />
		</svg>
	{/if}

	<!-- Animation controller — subscribes to EventBus, drives AnimationLayer (no DOM) -->
	<AnimationController {animSvg} />

	<!-- Unit action popover (battle phase, when a unit is selected) -->
	{#if gs.turn.phase === 'battle' && selectedUnitData && selectedUnitData.playerId === gs.turn.currentPlayer}
		{@const { x: popSvgX, y: popSvgY } = hexToScreen(selectedUnitData.hex.q, selectedUnitData.hex.r, gs.map.hexRadius)}
		{@const popDomX = (popSvgX - vb.vx) * scaleX + svgOffsetX}
		{@const popDomY = (popSvgY - vb.vy) * scaleY + svgOffsetY}
		<UnitActionPopover
			unit={selectedUnitData}
			centerX={popDomX}
			centerY={popDomY}
			ap={gs.turn.ap}
		/>
	{/if}

	<!-- Compass rose (z-index 6) -->
	<div class="compass-rose" aria-hidden="true">
		<svg viewBox="0 0 64 64" width="64" height="64">
			<circle cx="32" cy="32" r="30" fill="none" stroke="rgba(59,130,246,0.5)" stroke-width="0.5" />
			<polygon points="32,5 35,32 32,59 29,32" fill="rgba(59,130,246,0.6)" />
			<polygon points="5,32 32,29 59,32 32,35" fill="rgba(180,190,210,0.35)" />
			<circle cx="32" cy="32" r="3.5" fill="rgba(59,130,246,0.8)" />
			<text
				x="32"
				y="12"
				text-anchor="middle"
				fill="rgba(59,130,246,0.7)"
				font-size="7"
				font-family="Share Tech Mono, monospace">N</text
			>
		</svg>
	</div>
</div>

<style>
	@keyframes radar-sweep {
		0% {
			transform: translate(-50%, -50%) rotate(0deg);
		}
		100% {
			transform: translate(-50%, -50%) rotate(360deg);
		}
	}
	@keyframes scanline {
		0% {
			transform: translateY(-100%);
		}
		100% {
			transform: translateY(100vh);
		}
	}
	@keyframes compass-float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-3px);
		}
	}

	.map-root {
		position: relative;
		width: 100%;
		height: 100%;
		background:
			radial-gradient(ellipse 60% 50% at 35% 30%, rgba(255, 51, 85, 0.06), transparent),
			radial-gradient(ellipse 70% 60% at 60% 60%, rgba(59, 130, 246, 0.07), transparent), #020d1a;
		overflow: hidden;
	}

	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.radar-sweep {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 700px;
		height: 700px;
		border-radius: 50%;
		background: conic-gradient(
			from 0deg,
			rgba(59, 130, 246, 0.1) 0deg,
			rgba(59, 130, 246, 0.02) 25deg,
			transparent 55deg
		);
		animation: radar-sweep 10s linear infinite;
		pointer-events: none;
		z-index: 0;
	}

	.radar-ring {
		position: absolute;
		top: 50%;
		left: 50%;
		border-radius: 50%;
		border: 1px solid rgba(59, 130, 246, 0.07);
		transform: translate(-50%, -50%);
		pointer-events: none;
		z-index: 0;
	}

	.scan-line {
		position: absolute;
		left: 0;
		right: 0;
		height: 2px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.15), transparent);
		animation: scanline 4s linear infinite;
		pointer-events: none;
		z-index: 18;
	}

	.compass-rose {
		position: absolute;
		bottom: 18px;
		right: 22px;
		width: 64px;
		height: 64px;
		opacity: 0.28;
		pointer-events: none;
		z-index: 17;
		animation: compass-float 4s ease-in-out infinite;
	}

	/* The unit DOM layer is positioned precisely via inline styles */
	.unit-dom-layer {
		inset: unset;
		width: unset;
		height: unset;
	}
</style>
