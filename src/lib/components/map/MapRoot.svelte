<script lang="ts">
	import { getState, setCamera, setState } from '$lib/engine/state/gameState.svelte';
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import {
		computeMapViewBox,
		applyMapCamera,
		clampCameraPan,
		MAP_CAM_ZOOM_MIN,
		MAP_CAM_ZOOM_MAX
	} from './mapView';
	import TerrainLayer from './TerrainLayer.svelte';
	import OverlayLayer from './OverlayLayer.svelte';
	import EffectsLayer from './EffectsLayer.svelte';
	import AnimationLayer from './AnimationLayer.svelte';
	import AnimationController from './AnimationController.svelte';
	import UnitLayer from './UnitLayer.svelte';
	import ControlPointLayer from './ControlPointLayer.svelte';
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
	const mapMoveAnimDepth = $derived(gs.ui.mapMoveAnimationDepth);

	// ---------------------------------------------------------------------------
	// ViewBox: full map + pan/zoom camera
	// ---------------------------------------------------------------------------

	const vbBase = $derived(computeMapViewBox(gs.map.cols, gs.map.rows, gs.map.hexRadius));
	const vb = $derived(applyMapCamera(vbBase, gs.camera));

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

	// Top-left of the letterboxed map in DOM px — must match (svgX - vx)*scale + offset, not subtract vx twice.
	const domOriginX = $derived(svgOffsetX);
	const domOriginY = $derived(svgOffsetY);

	// ---------------------------------------------------------------------------
	// Interaction handlers
	// ---------------------------------------------------------------------------

	function handleHexClick(q: number, r: number) {
		const { selectedUnit, movableHexes, attackableHexes, pendingAction } = gs.ui;
		const key = `${q},${r}`;

		// Pending action: MOVE
		if (pendingAction?.type === 'move' && movableHexes.has(key)) {
			const res = dispatch({
				type: 'MOVE_UNIT',
				unitId: pendingAction.unitId,
				targetHex: { q, r }
			});
			if (res.success) {
				clearPendingAction();
				return;
			}
		}

		// Pending action: ATTACK
		if (pendingAction?.type === 'attack') {
			const targetUnit = gs.units.find((u) => u.hex.q === q && u.hex.r === r);
			if (targetUnit && attackableHexes.has(key)) {
				const res = dispatch({
					type: 'ATTACK',
					attackerId: pendingAction.unitId,
					targetId: targetUnit.id
				});
				if (res.success) {
					clearPendingAction();
					return;
				}
			}
		}

		// Pending action: ABILITY
		if (pendingAction?.type === 'ability') {
			const res = dispatch({
				type: 'USE_ABILITY',
				unitId: pendingAction.unitId,
				abilityTarget: { q, r }
			});
			if (res.success) {
				clearPendingAction();
				return;
			}
		}

		// Legacy: direct move/attack without pending action
		if (selectedUnit && movableHexes.has(key)) {
			if (dispatch({ type: 'MOVE_UNIT', unitId: selectedUnit, targetHex: { q, r } }).success) {
				return;
			}
		}

		const unitOnHex = gs.units.find((u) => u.hex.q === q && u.hex.r === r);

		if (selectedUnit && unitOnHex && attackableHexes.has(key)) {
			dispatch({ type: 'ATTACK', attackerId: selectedUnit, targetId: unitOnHex.id });
			return;
		}

		// Default: select/deselect
		if (unitOnHex) {
			gs.ui.selectedUnit = unitOnHex.id;
			gs.ui.selectedHex = { q, r };
		} else {
			gs.ui.selectedUnit = null;
			gs.ui.selectedHex = { q, r };
		}
		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function clearPendingAction() {
		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function handleDeployDrop(
		payload:
			| { kind: 'unit'; unitType: UnitType; hex: HexCoord }
			| { kind: 'control_point'; hex: HexCoord }
	) {
		if (payload.kind === 'control_point') {
			dispatch({
				type: 'DEPLOY_CONTROL_POINT',
				hex: payload.hex,
				playerId: gs.turn.currentPlayer
			});
		} else {
			dispatch({
				type: 'DEPLOY_UNIT',
				unitType: payload.unitType,
				hex: payload.hex,
				playerId: gs.turn.currentPlayer
			});
		}
	}

	// Selected unit data for popover
	const selectedUnitData = $derived(
		gs.ui.selectedUnit ? gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null : null
	);

	function handleHexHover(q: number, r: number) {
		gs.ui.hoveredHex = { q, r };
	}

	// ---------------------------------------------------------------------------
	// Camera: wheel zoom, middle-mouse / pointer pan, HUD buttons
	// ---------------------------------------------------------------------------

	let panDrag = $state<{ pointerId: number; x: number; y: number } | null>(null);

	/** Middle mouse or Ctrl+primary: start pan in capture phase so hexes do not receive the gesture. */
	$effect(() => {
		const el = containerEl;
		if (!el) return;
		const onCaptureDown = (e: PointerEvent) => {
			const startPan = e.button === 1 || (e.button === 0 && e.ctrlKey);
			if (!startPan) return;
			e.preventDefault();
			e.stopPropagation();
			el.setPointerCapture(e.pointerId);
			panDrag = { pointerId: e.pointerId, x: e.clientX, y: e.clientY };
		};
		el.addEventListener('pointerdown', onCaptureDown, { capture: true });
		return () => el.removeEventListener('pointerdown', onCaptureDown, { capture: true });
	});

	function commitCamera(partial: { offsetX?: number; offsetY?: number; zoom?: number }) {
		const s = getState();
		const base = computeMapViewBox(s.map.cols, s.map.rows, s.map.hexRadius);
		const c = clampCameraPan(base, {
			offsetX: partial.offsetX ?? s.camera.offsetX,
			offsetY: partial.offsetY ?? s.camera.offsetY,
			zoom: partial.zoom ?? s.camera.zoom
		});
		setCamera(c.offsetX, c.offsetY, c.zoom);
	}

	function zoomBy(factor: number) {
		const s = getState();
		const nz = Math.min(MAP_CAM_ZOOM_MAX, Math.max(MAP_CAM_ZOOM_MIN, s.camera.zoom * factor));
		commitCamera({ zoom: nz });
	}

	function resetMapView() {
		commitCamera({ offsetX: 0, offsetY: 0, zoom: 1 });
	}

	function onMapWheel(e: WheelEvent) {
		if (e.ctrlKey) return;
		e.preventDefault();
		const s = getState();
		const base = computeMapViewBox(s.map.cols, s.map.rows, s.map.hexRadius);
		const vis = applyMapCamera(base, s.camera);
		const scale =
			containerW > 0 && vis.vw > 0 ? Math.min(containerW / vis.vw, containerH / vis.vh) : 1;

		if (e.shiftKey) {
			const combined = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
			const svgPan = combined / scale;
			commitCamera({ offsetX: s.camera.offsetX - svgPan });
			return;
		}

		if (e.altKey) {
			const combined = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
			const svgPan = combined / scale;
			commitCamera({ offsetY: s.camera.offsetY - svgPan });
			return;
		}

		const factor = e.deltaY > 0 ? 0.92 : 1 / 0.92;
		const nz = Math.min(MAP_CAM_ZOOM_MAX, Math.max(MAP_CAM_ZOOM_MIN, s.camera.zoom * factor));
		if (Math.abs(nz - s.camera.zoom) < 1e-5) return;
		commitCamera({ zoom: nz });
	}

	function onMapPointerMove(e: PointerEvent) {
		if (!panDrag || e.pointerId !== panDrag.pointerId) return;
		const dx = e.clientX - panDrag.x;
		const dy = e.clientY - panDrag.y;
		panDrag = { ...panDrag, x: e.clientX, y: e.clientY };
		const s = getState();
		const base = computeMapViewBox(s.map.cols, s.map.rows, s.map.hexRadius);
		const vis = applyMapCamera(base, s.camera);
		const scale =
			containerW > 0 && vis.vw > 0 ? Math.min(containerW / vis.vw, containerH / vis.vh) : 1;
		const svgDx = dx / scale;
		const svgDy = dy / scale;
		commitCamera({ offsetX: s.camera.offsetX - svgDx, offsetY: s.camera.offsetY - svgDy });
	}

	function onMapPointerUp(e: PointerEvent) {
		if (!panDrag || e.pointerId !== panDrag.pointerId) return;
		panDrag = null;
		try {
			(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
		} catch {
			/* already released */
		}
	}
</script>

<div
	class="map-root"
	class:map-panning={panDrag !== null}
	bind:this={containerEl}
	bind:clientWidth={containerW}
	bind:clientHeight={containerH}
	onwheel={onMapWheel}
	onpointermove={onMapPointerMove}
	onpointerup={onMapPointerUp}
	onpointercancel={onMapPointerUp}
	onlostpointercapture={onMapPointerUp}
	role="application"
	aria-label="Tactical map — wheel zoom, Shift+wheel pan east-west, Alt+wheel pan north-south, middle or Ctrl+drag to pan"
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
	{#if gs.turn.phase === 'setup'}
		<svg class="layer deploy-svg" viewBox={svgViewBox} style:z-index="2">
			<DeploymentZoneOverlay
				playerId={gs.turn.currentPlayer}
				hexRadius={gs.map.hexRadius}
				viewBoxX={vb.vx}
				viewBoxY={vb.vy}
				viewBoxW={vb.vw}
				viewBoxH={vb.vh}
				mapCols={gs.map.cols}
				mapRows={gs.map.rows}
				onDeploy={handleDeployDrop}
			/>
		</svg>
	{/if}

	<!-- Overlay layer (z-index 2) -->
	<svg class="layer overlay-svg" viewBox={svgViewBox} style:pointer-events="none">
		<OverlayLayer
			selectedHex={gs.ui.selectedHex}
			movableHexes={gs.ui.movableHexes}
			attackableHexes={gs.ui.attackableHexes}
			suppressBattleOverlays={mapMoveAnimDepth > 0}
			hexRadius={gs.map.hexRadius}
			phase={gs.turn.phase}
			currentPlayer={gs.turn.currentPlayer}
			showCenter={gs.debug.enabled && gs.debug.showCenter}
			{tiles}
		/>
	</svg>

	<!-- Effects layer (z-index 3) -->
	<svg class="layer effects-svg" viewBox={svgViewBox} style:pointer-events="none">
		<EffectsLayer
			{tiles}
			hexRadius={gs.map.hexRadius}
			mapType={gs.map.type}
			phase={gs.turn.phase}
			currentPlayer={gs.turn.currentPlayer}
		/>
	</svg>

	<!-- Animation overlay layer (z-index 3.5) — drawn into imperatively by animation engine -->
	<AnimationLayer
		viewBox={svgViewBox}
		onMount={(svg) => {
			animSvg = svg;
		}}
	/>

	<!-- Control point skins (z-index 3.75 — under units, above effects) -->
	<div
		class="layer control-point-dom-layer"
		style:pointer-events="none"
		style={`left: ${domOriginX}px; top: ${domOriginY}px; width: ${vb.vw * scaleX}px; height: ${vb.vh * scaleY}px;`}
	>
		<ControlPointLayer
			{tiles}
			hexRadius={gs.map.hexRadius}
			phase={gs.turn.phase}
			{scaleX}
			{scaleY}
			originX={vb.vx}
			originY={vb.vy}
		/>
	</div>

	<!-- Unit DOM layer — above deploy capture rect so map tokens can be dragged; `pointer-events: none` on this shell so empty map still hits deploy drop zone. -->
	<div
		class="layer unit-dom-layer"
		style:pointer-events="none"
		style:z-index="4"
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

	<!-- Zoom / reset (above map layers) -->
	<div
		class="map-zoom-hud"
		onclick={(e) => e.stopPropagation()}
		role="group"
		aria-label="Map view"
		title="Wheel: zoom · Shift+wheel: pan east/west · Alt+wheel: north/south · Middle-drag or Ctrl+drag: pan"
	>
		<button type="button" class="zoom-btn" onclick={() => zoomBy(1.12)} title="Zoom in">+</button>
		<button
			type="button"
			class="zoom-btn"
			onclick={() => zoomBy(1 / 1.12)}
			title="Zoom out (stops at full map)">−</button
		>
		<button type="button" class="zoom-btn reset" onclick={resetMapView} title="Reset pan & zoom"
			>⊙</button
		>
	</div>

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
		touch-action: none;
		overscroll-behavior: contain;
	}
	.map-root.map-panning {
		cursor: grabbing;
	}

	.map-zoom-hud {
		position: absolute;
		top: 10px;
		right: 12px;
		z-index: 22;
		display: flex;
		flex-direction: column;
		gap: 4px;
		pointer-events: auto;
	}
	.zoom-btn {
		width: 30px;
		height: 28px;
		border-radius: 3px;
		border: 1px solid rgba(59, 130, 246, 0.35);
		background: rgba(2, 12, 24, 0.88);
		color: rgba(200, 220, 255, 0.95);
		font-family: var(--font-mono, monospace);
		font-size: 15px;
		line-height: 1;
		cursor: pointer;
		padding: 0;
		display: grid;
		place-items: center;
	}
	.zoom-btn:hover {
		border-color: rgba(96, 165, 250, 0.6);
		background: rgba(8, 22, 40, 0.95);
	}
	.zoom-btn.reset {
		font-size: 13px;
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

	.control-point-dom-layer {
		inset: unset;
		width: unset;
		height: unset;
		z-index: 3.75;
	}
</style>
