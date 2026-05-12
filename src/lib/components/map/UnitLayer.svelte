<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { hexToScreen } from '$lib/engine/map/HexMath';
	import { gameEventBus } from '$lib/engine/core/EventBus';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import UnitRenderer from '$lib/components/units/UnitRenderer.svelte';
	import type { UnitState, FogOfWarState, Faction, UnitType } from '$lib/engine/state/types';
	import {
		resolveMoveTrail,
		trailStrokeWithFade,
		type MoveTrailPreset
	} from '$lib/skins/registry/moveTrail';

	interface Props {
		units: UnitState[];
		fog: FogOfWarState;
		hexRadius: number;
		/** Scale factor: SVG viewBox px → CSS px (x axis). */
		scaleX?: number;
		/** Scale factor: SVG viewBox px → CSS px (y axis). */
		scaleY?: number;
		/** ViewBox origin X offset (from the vx value). */
		originX?: number;
		/** ViewBox origin Y offset (from the vy value). */
		originY?: number;
	}

	let { units, fog, hexRadius, scaleX = 1, scaleY = 1, originX = 0, originY = 0 }: Props = $props();

	const gs = getState();

	// ---------------------------------------------------------------------------
	// Visibility filter — only show units the current player can see
	// ---------------------------------------------------------------------------

	const visibleUnits = $derived(
		gs.turn.phase === 'setup'
			? units.filter((u) => u.playerId === gs.turn.currentPlayer)
			: units.filter((unit) => {
					const player = gs.turn.currentPlayer;
					if (unit.playerId === player) return true;
					const key = `${unit.hex.q},${unit.hex.r}`;
					return fog.visible[player].has(key) && !unit.isStealthed;
				})
	);

	const SQRT3 = Math.sqrt(3);
	/** Token size tracks on-screen hex size (zoom/pan); no fixed px cap so zoom-in stays proportional to tiles. */
	const skinSize = $derived(
		Math.max(40, Math.round(Math.min(SQRT3 * hexRadius * scaleX, 2 * hexRadius * scaleY) * 0.78))
	);

	// ---------------------------------------------------------------------------
	// Coordinate transform: SVG space → DOM pixel space
	// ---------------------------------------------------------------------------

	function toDomX(svgX: number): number {
		return (svgX - originX) * scaleX;
	}

	function toDomY(svgY: number): number {
		return (svgY - originY) * scaleY;
	}

	/** Time per hex edge (tile-to-tile step); full move = sum of edges. */
	const EDGE_MS = 198;
	/** Brief pause on final heading, then ease back to neutral (HTML demo eases immediately). */
	const POST_ARRIVE_HOLD_MS = 42;
	/** Idle return to bow=0 after hold (HTML demo uses 0.012). */
	const SETTLE_TO_ZERO_EASE = 0.026;

	type TrailSample = { x: number; y: number; t: number };

	type MovingOverride = {
		/** Tile centers in DOM px, shortest engine path (inclusive). */
		pathScreen: Array<{ x: number; y: number }>;
		startMs: number;
		edgeDurationMs: number;
		tiltTarget: number;
		flipped: boolean;
		facingAngle: number;
		lastFrameMs: number;
		lastSegmentIndex: number;
		displayX: number;
		displayY: number;
		unitType: UnitType;
		faction: Faction;
		skinPack: string;
		trailPreset: MoveTrailPreset;
		trailSamples: TrailSample[];
	};

	type SettlingRotation = {
		facingAngle: number;
		flipped: boolean;
		lastFrameMs: number;
		arrivedAtMs: number;
	};

	/** unitId -> in-flight translation + facing (matches demo animState) */
	const movingOverrides = new Map<string, MovingOverride>();
	/** unitId -> post-move ease facing back to 0 and un-flip (matches demo idle branch) */
	const rotationSettling = new Map<string, SettlingRotation>();
	/** Per-unit idle flip from last completed animation (demo keeps global flipped between moves). */
	const idleFlipped = new Map<string, boolean>();

	let movingTick = $state(0);
	let rafId: number | null = null;
	let unsubs: Array<() => void> = [];
	let lastReportedAnimDepth = -1;

	let layerRoot = $state<HTMLDivElement | null>(null);
	let trailCanvas = $state<HTMLCanvasElement | null>(null);

	function syncMapMoveAnimDepth() {
		const depth = movingOverrides.size + rotationSettling.size;
		if (depth === lastReportedAnimDepth) return;
		lastReportedAnimDepth = depth;
		setState((s) => {
			s.ui.mapMoveAnimationDepth = depth;
		});
	}

	function unwrapAngleDelta(da: number): number {
		while (da > Math.PI) da -= Math.PI * 2;
		while (da < -Math.PI) da += Math.PI * 2;
		return da;
	}

	function paintMoveTrails(now: number) {
		const canvas = trailCanvas;
		const root = layerRoot;
		if (!canvas || !root) return;

		const w = root.clientWidth;
		const h = root.clientHeight;
		if (w <= 0 || h <= 0) return;

		const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
		const pw = Math.max(1, Math.floor(w * dpr));
		const ph = Math.max(1, Math.floor(h * dpr));
		if (canvas.width !== pw || canvas.height !== ph) {
			canvas.width = pw;
			canvas.height = ph;
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
		}

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';

		for (const [, ov] of movingOverrides) {
			const preset = ov.trailPreset;
			const samples = ov.trailSamples;
			if (samples.length < 2) continue;

			const drawPass = (stroke: string, lineWidth: number, alphaScale = 1) => {
				for (let i = 1; i < samples.length; i++) {
					const a = samples[i - 1]!;
					const b = samples[i]!;
					const ageMid = now - (a.t + b.t) * 0.5;
					const fade01 = ageMid / preset.fadeMs;
					const strength = Math.max(0, 1 - fade01);
					if (strength <= 0.02) continue;
					ctx.strokeStyle = trailStrokeWithFade(stroke, strength * alphaScale);
					ctx.lineWidth = lineWidth;
					ctx.beginPath();
					ctx.moveTo(a.x, a.y);
					ctx.lineTo(b.x, b.y);
					ctx.stroke();
				}
			};

			drawPass(preset.glowStroke, preset.glowWidth, 0.72);
			drawPass(preset.stroke, preset.width, 1);
		}
	}

	function kickRaf() {
		if (rafId != null) return;
		rafId = requestAnimationFrame(function tick(now) {
			for (const [unitId, ov] of movingOverrides) {
				const dt = Math.min(now - ov.lastFrameMs, 80);
				ov.lastFrameMs = now;

				const path = ov.pathScreen;
				const edges = Math.max(0, path.length - 1);
				const edgeMs = ov.edgeDurationMs;
				const totalMs = edgeMs * edges;
				const elapsed = Math.max(0, now - ov.startMs);

				if (edges === 0 || totalMs <= 0) {
					rotationSettling.delete(unitId);
					movingOverrides.delete(unitId);
					continue;
				}

				if (elapsed >= totalMs) {
					const last = path[path.length - 1]!;
					ov.displayX = last.x;
					ov.displayY = last.y;
					ov.facingAngle = ov.tiltTarget;
					// `UnitRenderer` applies `scaleX(-1)` then `rotate(θ)`. Easing θ→0 while flip stays true
					// leaves the hull mirrored — not the skin's neutral pose. Fold mirror into one angle, no flip.
					let settleAngle = ov.facingAngle;
					if (ov.flipped) {
						settleAngle = unwrapAngleDelta(settleAngle + Math.PI);
					}
					rotationSettling.set(unitId, {
						facingAngle: settleAngle,
						flipped: false,
						lastFrameMs: now,
						arrivedAtMs: now
					});
					idleFlipped.set(unitId, false);
					movingOverrides.delete(unitId);
					continue;
				}

				const seg = Math.max(0, Math.min(edges - 1, Math.floor(elapsed / edgeMs)));
				const p0 = path[seg];
				const p1 = path[seg + 1];
				if (!p0 || !p1) {
					rotationSettling.delete(unitId);
					movingOverrides.delete(unitId);
					continue;
				}

				if (seg !== ov.lastSegmentIndex) {
					ov.lastSegmentIndex = seg;
					const dx = p1.x - p0.x;
					const dy = p1.y - p0.y;
					const moveAngle = Math.atan2(dy, dx);
					const goingLeft = Math.cos(moveAngle) < 0;
					if (goingLeft !== ov.flipped) {
						ov.flipped = goingLeft;
						ov.facingAngle = -ov.facingAngle;
					}
					ov.tiltTarget = goingLeft
						? Math.atan2(Math.sin(moveAngle), -Math.cos(moveAngle))
						: moveAngle;
				}

				const da = unwrapAngleDelta(ov.tiltTarget - ov.facingAngle);
				ov.facingAngle += da * Math.min(1, dt * 0.022);

				const legElapsed = elapsed - seg * edgeMs;
				const legT = Math.min(1, Math.max(0, legElapsed / edgeMs));
				// Linear along each edge — per-edge easeInOut zeros velocity at every hex center (stutter).
				ov.displayX = p0.x + (p1.x - p0.x) * legT;
				ov.displayY = p0.y + (p1.y - p0.y) * legT;

				const preset = ov.trailPreset;
				const samples = ov.trailSamples;
				while (samples.length > 0 && now - samples[0].t > preset.fadeMs) {
					samples.shift();
				}
				const lastS = samples[samples.length - 1];
				if (
					!lastS ||
					Math.hypot(ov.displayX - lastS.x, ov.displayY - lastS.y) >= preset.minSampleDist
				) {
					samples.push({ x: ov.displayX, y: ov.displayY, t: now });
				}
				while (samples.length > preset.maxSamples) {
					samples.shift();
				}
			}

			paintMoveTrails(now);

			for (const [unitId, st] of rotationSettling) {
				const dt = Math.min(now - st.lastFrameMs, 80);
				st.lastFrameMs = now;

				if (now - st.arrivedAtMs < POST_ARRIVE_HOLD_MS) {
					continue;
				}

				const towardZero = unwrapAngleDelta(0 - st.facingAngle);
				st.facingAngle += towardZero * Math.min(1, dt * SETTLE_TO_ZERO_EASE);
				// Snap to neutral a bit above the demo epsilon so return to "bow east" finishes quickly.
				if (Math.abs(st.facingAngle) < 0.02) {
					st.facingAngle = 0;
					st.flipped = false;
					idleFlipped.set(unitId, false);
					rotationSettling.delete(unitId);
				}
			}

			movingTick = now;
			syncMapMoveAnimDepth();
			if (movingOverrides.size > 0 || rotationSettling.size > 0) {
				rafId = requestAnimationFrame(tick);
			} else {
				rafId = null;
			}
		});
	}

	onMount(() => {
		unsubs.push(
			gameEventBus.on('unit:moved', ({ unitId, from, to, path }) => {
				// Animation only makes sense when the unit is visible in battle/setup.
				// If it is out of view, it will still snap correctly once state updates.
				if (gs.turn.phase !== 'battle') return;

				const unitRow = gs.units.find((u) => u.id === unitId);
				if (!unitRow) return;

				const waypoints =
					Array.isArray(path) && path.length >= 2 ? path : [from, to];
				const pathScreen = waypoints.map((h) => {
					const s = hexToScreen(h.q, h.r, hexRadius);
					return { x: toDomX(s.x), y: toDomY(s.y) };
				});

				const prevSettle = rotationSettling.get(unitId);
				let flipped = prevSettle?.flipped ?? idleFlipped.get(unitId) ?? false;
				let facingAngle = prevSettle?.facingAngle ?? 0;
				rotationSettling.delete(unitId);

				const p0 = pathScreen[0];
				const p1 = pathScreen[1];
				if (!p0 || !p1) return;
				const dx0 = p1.x - p0.x;
				const dy0 = p1.y - p0.y;
				const moveAngle0 = Math.atan2(dy0, dx0);
				const goingLeft0 = Math.cos(moveAngle0) < 0;
				if (goingLeft0 !== flipped) {
					flipped = goingLeft0;
					facingAngle = -facingAngle;
				}
				const tiltTarget = goingLeft0
					? Math.atan2(Math.sin(moveAngle0), -Math.cos(moveAngle0))
					: moveAngle0;

				const t0 = performance.now();
				const trailPreset = resolveMoveTrail(unitRow.type, unitRow.faction, unitRow.skin);
				const ov: MovingOverride = {
					pathScreen,
					startMs: t0,
					edgeDurationMs: EDGE_MS,
					tiltTarget,
					flipped,
					facingAngle,
					lastFrameMs: t0,
					lastSegmentIndex: 0,
					displayX: p0.x,
					displayY: p0.y,
					unitType: unitRow.type,
					faction: unitRow.faction,
					skinPack: unitRow.skin,
					trailPreset,
					trailSamples: [{ x: p0.x, y: p0.y, t: t0 }]
				};

				movingOverrides.set(unitId, ov);
				movingTick = t0;
				syncMapMoveAnimDepth();
				kickRaf();
			}),
		);

		unsubs.push(
			gameEventBus.on('unit:destroyed', ({ unitId }) => {
				// Prevent stuck overrides if a move/attack destroys the unit mid-animation.
				movingOverrides.delete(unitId);
				rotationSettling.delete(unitId);
				idleFlipped.delete(unitId);
				syncMapMoveAnimDepth();
			})
		);
	});

	onDestroy(() => {
		movingOverrides.clear();
		rotationSettling.clear();
		idleFlipped.clear();
		lastReportedAnimDepth = -1;
		setState((s) => {
			s.ui.mapMoveAnimationDepth = 0;
		});
		if (rafId != null) cancelAnimationFrame(rafId);
		rafId = null;
		unsubs.forEach((u) => u());
	});
</script>

<div
	bind:this={layerRoot}
	style:position="relative"
	style:width="100%"
	style:height="100%"
	style:pointer-events="none"
>
	<canvas
		bind:this={trailCanvas}
		class="move-trail-canvas"
		aria-hidden="true"
	></canvas>
	<div class="unit-dom-stack">
	{#each visibleUnits as unit (unit.id)}
		{@const { x: svgX, y: svgY } = hexToScreen(unit.hex.q, unit.hex.r, hexRadius)}
		{@const ov = movingOverrides.get(unit.id)}
		{@const st = rotationSettling.get(unit.id)}
		<!-- Comma evaluates `movingTick` every frame so RAF mutations on `ov`/`st` repaint (plain Maps are not reactive). -->
		{@const centerX = (movingTick, ov ? ov.displayX : toDomX(svgX))}
		{@const centerY = (movingTick, ov ? ov.displayY : toDomY(svgY))}
		{@const orientActive = !!(ov || st)}
		{@const moveFacingRad = (movingTick, ov?.facingAngle ?? st?.facingAngle ?? 0)}
		{@const moveFlip = (movingTick, ov?.flipped ?? st?.flipped ?? false)}
		<UnitRenderer
			{unit}
			skinSize={skinSize + (gs.ui.selectedUnit === unit.id ? Math.round(skinSize * 0.08) : 0)}
			centerX={centerX}
			centerY={centerY}
			moving={!!ov}
			moveGraphicActive={orientActive}
			{moveFacingRad}
			{moveFlip}
		/>
	{/each}
	</div>
</div>

<style>
	.move-trail-canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 0;
	}

	.unit-dom-stack {
		position: relative;
		z-index: 1;
		width: 100%;
		height: 100%;
		/* Let deploy / terrain receive empty-map hits; tokens opt in via `UnitRenderer`. */
		pointer-events: none;
	}
</style>
