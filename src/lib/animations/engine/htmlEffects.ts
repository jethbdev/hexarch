/**
 * animations/engine/htmlEffects.ts
 *
 * Single-purpose effect primitives faithfully ported from the HTML reference
 * prototype (`skill-animations_6_.html`). Each helper is self-contained and
 * uses pixel/SVG coordinates; a few helpers use {@link hexCorners} so AoE
 * strike tints line up with the tactical hex grid.
 *
 *   animSonarHtml      — Destroyer sonar sweep (rings + RAF sweep arm + wedge)
 *   animRevealFlashHtml — corner brackets reveal flash for a set of points
 *   animFloatTextHtml  — float-up text label (uses `float-text` keyframe)
 *   animEmp            — Corvette EMP pulse + lightning bolts + JAMMED!
 *   animDataBeam       — Hacker Ship / Land Hacker data extraction beams
 *   animMarkTarget     — Recon mark target reticle + DMG +35% callout
 *   animDroneSweep     — Carrier recon drone + hex recon zone (radius-1 cluster)
 *   animFlame          — Flame Tank Napalm Burst (6-direction jet + pools)
 *   animAaLock         — Anti-Air radar lock + AA missile + shot down
 *   placeEnemyToken    — generic enemy marker; returns the <g> so providers
 *                        can apply `unit-shake` / push transforms to it.
 */

import type { AnimationContext, AnimationSVG, ScreenPos } from '../types';
import { cornersToString, hexCorners } from '$lib/engine/map/HexMath';
import { el } from './svgUtils';
import { after } from '../AnimationScheduler';
import { animExplosion } from './htmlExplosions';

// ─── Float text (HTML-style, no `anim-` prefix) ──────────────────────────────

export function animFloatTextHtml(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	text: string,
	color: string = '#ff3355',
	delay: number = 0
): void {
	after(delay, () => {
		const t = el(
			'text',
			{
				x: cx,
				y: cy - 10,
				'text-anchor': 'middle',
				fill: color,
				'font-size': '10',
				'font-family': 'Rajdhani,sans-serif',
				'font-weight': '700',
				opacity: '0'
			},
			svg
		);
		t.textContent = text;
		t.style.animation = 'float-text 1.2s ease-out forwards';
		setTimeout(() => t.remove(), 1300);
	});
}

// ─── Shockwave (HTML-style, no `anim-` prefix) ───────────────────────────────

export function animShockwaveHtml(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string = '#ffffff',
	delay: number = 0
): void {
	after(delay, () => {
		const ring = el(
			'circle',
			{
				cx,
				cy,
				r: '5',
				fill: 'none',
				stroke: color,
				'stroke-width': '2.5',
				opacity: '0.8'
			},
			svg
		);
		ring.style.animation = 'shockwave 0.55s ease-out forwards';
		setTimeout(() => ring.remove(), 650);
	});
}

// ─── Sparks (HTML-style spray) ───────────────────────────────────────────────

export function animSparksHtml(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string = '#ffcc44',
	count: number = 10,
	delay: number = 0
): void {
	after(delay, () => {
		for (let i = 0; i < count; i++) {
			const ang = ((Math.PI * 2) / count) * i + (Math.random() - 0.5) * 0.6;
			const dist = 20 + Math.random() * 40;
			const dx = Math.cos(ang) * dist;
			const dy = Math.sin(ang) * dist;
			const spark = el(
				'circle',
				{
					cx,
					cy,
					r: (1.5 + Math.random() * 1.5).toFixed(1),
					fill: color,
					opacity: '0.9'
				},
				svg
			);
			spark.style.setProperty('--sx', dx + 'px');
			spark.style.setProperty('--sy', dy + 'px');
			spark.style.animation = `spark-fly ${0.3 + Math.random() * 0.3}s ease-out ${Math.random() * 0.1}s forwards`;
			setTimeout(() => spark.remove(), 800);
		}
	});
}

// ─── Sonar sweep ─────────────────────────────────────────────────────────────

export function animSonarHtml(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string = '#00e5ff',
	count: number = 4,
	unitEl?: SVGGElement
): void {
	if (unitEl) {
		after(0, () => {
			const prevFilter = unitEl.style.filter;
			const prevTransition = unitEl.style.transition;
			unitEl.style.transition = 'filter 0.14s ease-out';
			unitEl.style.filter = `brightness(1.42) drop-shadow(0 0 7px ${color})`;
			after(160, () => {
				unitEl.style.filter = prevFilter;
				unitEl.style.transition = prevTransition;
			});
		});
	}

	for (let i = 0; i < count; i++) {
		after(i * 200, () => {
			const ring = el(
				'circle',
				{
					cx,
					cy,
					r: '8',
					fill: 'none',
					stroke: color,
					'stroke-width': '1.8',
					opacity: '0'
				},
				svg
			);
			ring.style.animation = 'sonar-expand 1.0s ease-out forwards';
			setTimeout(() => ring.remove(), 1100);
		});
	}

	after(50, () => {
		const BEAM_LEN = 55;
		const DURATION_MS = 1800;
		const TRAIL_RAD = 0.52;

		const arm = el(
			'line',
			{
				x1: cx,
				y1: cy,
				x2: cx + BEAM_LEN,
				y2: cy,
				stroke: color,
				'stroke-width': '1.25',
				opacity: '0.78',
				'stroke-linecap': 'round'
			},
			svg
		);
		const wedge = el(
			'polygon',
			{
				points: `${cx},${cy} ${cx + BEAM_LEN},${cy}`,
				fill: color,
				opacity: '0.11',
				stroke: 'none'
			},
			svg
		);
		const wedgeGlow = el(
			'polygon',
			{
				points: `${cx},${cy} ${cx + BEAM_LEN * 0.98},${cy}`,
				fill: color,
				opacity: '0.06',
				stroke: 'none'
			},
			svg
		);
		const tip = el('circle', { cx, cy, r: '3', fill: color, opacity: '0.92' }, svg);

		let sweepStart: number | null = null;
		const sweepStep = (ts: number) => {
			if (sweepStart === null) sweepStart = ts;
			const t = Math.min((ts - sweepStart) / DURATION_MS, 1);
			const theta = t * Math.PI * 2;
			const x2 = cx + Math.cos(theta) * BEAM_LEN;
			const y2 = cy + Math.sin(theta) * BEAM_LEN;
			arm.setAttribute('x2', x2.toFixed(2));
			arm.setAttribute('y2', y2.toFixed(2));
			tip.setAttribute('cx', x2.toFixed(2));
			tip.setAttribute('cy', y2.toFixed(2));

			const steps = 10;
			let glowPts = `${cx},${cy}`;
			let mainPts = `${cx},${cy}`;
			for (let s = 0; s <= steps; s++) {
				const a = theta - TRAIL_RAD * (1 - s / steps);
				const gx = cx + Math.cos(a) * BEAM_LEN * 0.98;
				const gy = cy + Math.sin(a) * BEAM_LEN * 0.98;
				glowPts += ` ${gx.toFixed(2)},${gy.toFixed(2)}`;
			}
			for (let s = 0; s <= steps; s++) {
				const a = theta - TRAIL_RAD * (1 - s / steps);
				const mx = cx + Math.cos(a) * BEAM_LEN;
				const my = cy + Math.sin(a) * BEAM_LEN;
				mainPts += ` ${mx.toFixed(2)},${my.toFixed(2)}`;
			}
			wedgeGlow.setAttribute('points', glowPts);
			wedge.setAttribute('points', mainPts);

			const fade = 1 - t * 0.35;
			wedge.setAttribute('opacity', String(0.11 * fade));
			wedgeGlow.setAttribute('opacity', String(0.06 * fade));

			if (t < 1) {
				requestAnimationFrame(sweepStep);
			} else {
				arm.remove();
				wedge.remove();
				wedgeGlow.remove();
				tip.remove();
			}
		};
		requestAnimationFrame(sweepStep);
	});
}

// ─── Reveal flash (corner brackets on detected hexes) ────────────────────────

export function animRevealFlashHtml(
	svg: AnimationSVG,
	points: ScreenPos[],
	color: string = '#22ee88',
	startDelay: number = 400,
	staggerMs?: number
): void {
	const stagger =
		staggerMs ??
		(points.length > 0 ? Math.min(90, Math.max(26, Math.floor(1550 / points.length))) : 90);
	points.forEach((p, i) => {
		after(startDelay + i * stagger, () => {
			const g = el('g', {}, svg);
			const brackets = [
				[-14, -14, -6, -14],
				[-14, -14, -14, -6],
				[14, -14, 6, -14],
				[14, -14, 14, -6],
				[-14, 14, -6, 14],
				[-14, 14, -14, 6],
				[14, 14, 6, 14],
				[14, 14, 14, 6]
			];
			brackets.forEach(([x1, y1, x2, y2]) => {
				const ln = el(
					'line',
					{
						x1: p.x + x1,
						y1: p.y + y1,
						x2: p.x + x2,
						y2: p.y + y2,
						stroke: color,
						'stroke-width': '1.8',
						opacity: '0'
					},
					g
				);
				ln.style.animation = 'reveal-flash 0.7s ease-out forwards';
			});
			const dot = el('circle', { cx: p.x, cy: p.y, r: '3', fill: color, opacity: '0' }, g);
			dot.style.animation = 'reveal-flash 0.5s ease-out forwards';
			setTimeout(() => g.remove(), 900);
		});
	});
	if (points.length > 0) {
		animFloatTextHtml(svg, points[0].x, points[0].y, 'DETECTED', color, startDelay + 280);
	}
}

// ─── Ability strike hex tiles (AoE + single-target previews) ───────────────

function dedupeScreenPts(pts: ScreenPos[], eps = 6): ScreenPos[] {
	const out: ScreenPos[] = [];
	for (const p of pts) {
		if (!out.some((o) => Math.hypot(o.x - p.x, o.y - p.y) < eps)) out.push(p);
	}
	return out;
}

/** Which screen points should show the “will hit here” hex tint for this ability preview. */
export function pickAbilityStrikeHexCells(ctx: AnimationContext): ScreenPos[] {
	const aoe = ctx.aoeHexes ?? [];
	const t = ctx.target;
	const hr = ctx.hexRadius ?? 30;
	if (aoe.length >= 2) return dedupeScreenPts(aoe);
	if (aoe.length === 0) return t ? [t] : [];
	if (t) {
		const d = Math.hypot(aoe[0].x - t.x, aoe[0].y - t.y);
		if (d > hr * 0.35) return dedupeScreenPts([t]);
	}
	return dedupeScreenPts(aoe);
}

function abilityStrikeFillRgba(accent: string, alpha: number): string {
	const h = accent.trim();
	const m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h);
	if (!m) return `rgba(59, 130, 246, ${alpha})`;
	return `rgba(${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}, ${alpha})`;
}

/**
 * Semi-transparent hex tiles + dashed outline for every strike cell (from
 * `ctx.aoeHexes` and/or `ctx.target`). Call at the start of `ability()` for
 * each unit except Carrier (it paints its own recon cluster in-flight).
 *
 * Pass `strikeCells` for self-centered AoE (e.g. Flame Tank): the preview
 * tint stays on the caster hex instead of every `aoeHexes` tile.
 */
export function animAbilityHexStrikeZone(
	ctx: AnimationContext,
	opts?: { holdMs?: number; extraCells?: ScreenPos[]; strikeCells?: ScreenPos[] }
): void {
	const merged = dedupeScreenPts(
		opts?.strikeCells != null
			? opts.strikeCells
			: [...pickAbilityStrikeHexCells(ctx), ...(opts?.extraCells ?? [])]
	);
	if (merged.length === 0) return;

	const { svg } = ctx;
	const hr = ctx.hexRadius ?? 30;
	const color = ctx.unitMeta?.accent ?? ctx.colors.primary;
	const hold = opts?.holdMs ?? 4400;
	const inset = hr * 0.92;
	const fill = abilityStrikeFillRgba(color, 0.16);

	const zg = el('g', { class: 'ability-hex-strike-zone' }, svg);
	for (const p of merged) {
		const poly = el(
			'polygon',
			{
				points: cornersToString(hexCorners(p.x, p.y, inset)),
				fill,
				stroke: color,
				'stroke-width': '1.25',
				'stroke-dasharray': '4 3',
				'stroke-opacity': '0.7',
				opacity: '0'
			},
			zg
		);
		poly.style.transition = 'opacity 0.32s ease-out';
		requestAnimationFrame(() => {
			poly.style.opacity = '1';
		});
	}
	setTimeout(() => zg.remove(), hold);
}

// ─── Carrier recon hex zone (sustained highlight + brackets, matches recon UI) ─

function appendCornerBrackets(parent: SVGGElement, px: number, py: number, color: string): void {
	const g = el('g', {}, parent);
	const brackets: [number, number, number, number][] = [
		[-14, -14, -6, -14],
		[-14, -14, -14, -6],
		[14, -14, 6, -14],
		[14, -14, 14, -6],
		[-14, 14, -6, 14],
		[-14, 14, -14, 6],
		[14, 14, 6, 14],
		[14, 14, 14, 6]
	];
	for (const [x1, y1, x2, y2] of brackets) {
		el(
			'line',
			{
				x1: px + x1,
				y1: py + y1,
				x2: px + x2,
				y2: py + y2,
				stroke: color,
				'stroke-width': '1.8',
				opacity: '0'
			},
			g
		);
	}
	requestAnimationFrame(() => {
		for (const ln of g.querySelectorAll('line')) {
			(ln as SVGLineElement).style.transition = 'opacity 0.38s ease-out';
			(ln as SVGLineElement).style.opacity = '0.9';
		}
	});
}

/**
 * Fills each recon hex like the tactical grid, corner brackets on **every**
 * tile in the cluster, hub→east ping link + dot, and DETECTED label (RECON
 * ACTIVE is emitted from {@link animDroneSweep}).
 */
export function animCarrierReconHexZone(
	svg: AnimationSVG,
	cells: ScreenPos[],
	hubX: number,
	hubY: number,
	color: string,
	hexRadius: number,
	startDelay = 0
): void {
	if (cells.length === 0) return;

	after(startDelay, () => {
		const zg = el('g', { class: 'carrier-recon-hex-zone' }, svg);
		const fill = 'rgba(34,238,136,0.13)';
		const inset = hexRadius * 0.93;

		for (const p of cells) {
			const pts = cornersToString(hexCorners(p.x, p.y, inset));
			const poly = el(
				'polygon',
				{
					points: pts,
					fill,
					stroke: color,
					'stroke-width': '1.15',
					'stroke-opacity': '0.55',
					opacity: '0'
				},
				zg
			);
			poly.style.transition = 'opacity 0.42s ease-out';
			requestAnimationFrame(() => {
				poly.style.opacity = '1';
			});
		}

		// Forward “ping” hex (east of hub on same row) + link line + dot
		const east = cells
			.filter(
				(p) =>
					p.x > hubX + hexRadius * 0.25 && Math.abs(p.y - hubY) < hexRadius * 0.42
			)
			.sort((a, b) => b.x - a.x)[0];
		if (east) {
			const link = el(
				'line',
				{
					x1: hubX,
					y1: hubY,
					x2: east.x,
					y2: east.y,
					stroke: color,
					'stroke-width': '1.35',
					opacity: '0',
					'stroke-dasharray': '3 2'
				},
				zg
			);
			link.style.transition = 'opacity 0.35s ease-out 0.12s';
			requestAnimationFrame(() => {
				link.style.opacity = '0.72';
			});
			const dot = el(
				'circle',
				{ cx: east.x, cy: east.y, r: '3.5', fill: color, opacity: '0', stroke: '#001a0a', 'stroke-width': '0.6' },
				zg
			);
			dot.style.transition = 'opacity 0.35s ease-out 0.18s';
			requestAnimationFrame(() => {
				dot.style.opacity = '0.95';
			});
		}

		// Corner brackets on every tile in the revealed ring (incl. enemy / bottom cells)
		cells.forEach((p, i) => {
			after(40 + i * 50, () => appendCornerBrackets(zg, p.x, p.y, color));
		});

		const minX = Math.min(...cells.map((c) => c.x));
		const minY = Math.min(...cells.map((c) => c.y));
		const det = el(
			'text',
			{
				x: minX - 18,
				y: minY - 10,
				fill: color,
				'font-size': '8',
				'font-family': 'Share Tech Mono,monospace',
				'font-weight': '700',
				'text-anchor': 'start',
				opacity: '0'
			},
			zg
		);
		det.textContent = 'DETECTED';
		det.style.animation = 'data-pop 0.9s ease-out forwards';
		requestAnimationFrame(() => {
			det.style.opacity = '1';
		});

		setTimeout(() => zg.remove(), 3600);
	});
}

// ─── EMP pulse ───────────────────────────────────────────────────────────────

export function animEmp(svg: AnimationSVG, sx: number, sy: number, tx: number, ty: number): void {
	const angle = Math.atan2(ty - sy, tx - sx);

	const makeLightningPath = (
		x1: number,
		y1: number,
		x2: number,
		y2: number,
		segs = 8,
		jitter = 10
	) => {
		const pts: [number, number][] = [[x1, y1]];
		for (let i = 1; i < segs; i++) {
			const t = i / segs;
			const mx = x1 + (x2 - x1) * t;
			const my = y1 + (y2 - y1) * t;
			const perp = angle + Math.PI / 2;
			const off = (Math.random() - 0.5) * 2 * jitter;
			pts.push([mx + Math.cos(perp) * off, my + Math.sin(perp) * off]);
		}
		pts.push([x2, y2]);
		return 'M ' + pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' L ');
	};

	// Charge pulses from EMP unit
	for (let i = 0; i < 3; i++) {
		after(i * 130, () => {
			const wave = el(
				'circle',
				{
					cx: sx,
					cy: sy,
					r: '6',
					fill: 'none',
					stroke: '#ff7722',
					'stroke-width': '1.5',
					opacity: '0'
				},
				svg
			);
			wave.style.animation = 'emp-wave 0.5s ease-out forwards';
			setTimeout(() => wave.remove(), 600);
		});
	}

	// Lightning bolts
	after(360, () => {
		for (let bolt = 0; bolt < 3; bolt++) {
			after(bolt * 80, () => {
				const pathD = makeLightningPath(sx, sy, tx, ty, 9, 12);
				const lbolt = el(
					'path',
					{
						d: pathD,
						fill: 'none',
						stroke: bolt === 1 ? '#ffffff' : '#ff7722',
						'stroke-width': bolt === 1 ? '1.5' : '1',
						'stroke-linecap': 'round',
						opacity: '0'
					},
					svg
				);
				lbolt.style.animation = 'emp-zap 0.25s ease-out forwards';
				after(250, () => lbolt.remove());
			});
		}
		after(40, () => {
			const glow = el(
				'line',
				{
					x1: sx,
					y1: sy,
					x2: tx,
					y2: ty,
					stroke: '#ff7722',
					'stroke-width': '4',
					opacity: '0.15'
				},
				svg
			);
			glow.style.animation = 'emp-zap 0.35s ease-out forwards';
			setTimeout(() => glow.remove(), 400);
		});
	});

	// Impact at target — sparks + X marks + JAMMED!
	after(680, () => {
		for (let arc = 0; arc < 5; arc++) {
			const arcAngle = ((Math.PI * 2) / 5) * arc + Math.random() * 0.4;
			const ex = tx + Math.cos(arcAngle) * 18;
			const ey = ty + Math.sin(arcAngle) * 18;
			const jolt = el(
				'line',
				{
					x1: tx,
					y1: ty,
					x2: ex.toFixed(1),
					y2: ey.toFixed(1),
					stroke: '#ff7722',
					'stroke-width': '1.5',
					opacity: '0'
				},
				svg
			);
			jolt.style.animation = `emp-zap 0.3s ease-out ${arc * 40}ms forwards`;
			setTimeout(() => jolt.remove(), 400);
		}
		const burst = el(
			'circle',
			{
				cx: tx,
				cy: ty,
				r: '5',
				fill: 'none',
				stroke: '#ff7722',
				'stroke-width': '2',
				opacity: '0'
			},
			svg
		);
		burst.style.animation = 'jam-spin 0.5s ease-out forwards';
		setTimeout(() => burst.remove(), 600);

		const xa = el(
			'line',
			{
				x1: tx - 11,
				y1: ty - 11,
				x2: tx + 11,
				y2: ty + 11,
				stroke: '#ff3355',
				'stroke-width': '2.5',
				opacity: '0'
			},
			svg
		);
		const xb = el(
			'line',
			{
				x1: tx + 11,
				y1: ty - 11,
				x2: tx - 11,
				y2: ty + 11,
				stroke: '#ff3355',
				'stroke-width': '2.5',
				opacity: '0'
			},
			svg
		);
		[xa, xb].forEach((x) => {
			x.style.animation = 'reveal-flash 0.5s ease-out forwards';
			setTimeout(() => x.remove(), 700);
		});
		animShockwaveHtml(svg, tx, ty, '#ff7722', 0);
		animFloatTextHtml(svg, tx, ty, 'JAMMED!', '#ff7722', 140);
	});
}

// ─── Data beam ───────────────────────────────────────────────────────────────

export function animDataBeam(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	targets: ScreenPos[],
	color: string = '#00e5ff',
	labels: string[] = []
): void {
	targets.forEach((target, i) => {
		const dist = Math.hypot(target.x - sx, target.y - sy);
		after(i * 260, () => {
			const beam = el(
				'line',
				{
					x1: sx,
					y1: sy,
					x2: target.x,
					y2: target.y,
					stroke: color,
					'stroke-width': '1.5',
					'stroke-dasharray': dist + ' ' + dist,
					'stroke-dashoffset': dist,
					opacity: '0.85'
				},
				svg
			);
			beam.style.transition = `stroke-dashoffset 0.5s ease-in`;
			after(20, () => {
				beam.style.strokeDashoffset = '0';
			});
			setTimeout(() => beam.remove(), 1800);

			const glow = el(
				'line',
				{
					x1: sx,
					y1: sy,
					x2: target.x,
					y2: target.y,
					stroke: color,
					'stroke-width': '4',
					'stroke-dasharray': dist + ' ' + dist,
					'stroke-dashoffset': dist,
					opacity: '0.1'
				},
				svg
			);
			glow.style.transition = `stroke-dashoffset 0.5s ease-in`;
			after(20, () => {
				glow.style.strokeDashoffset = '0';
			});
			setTimeout(() => glow.remove(), 1800);

			after(60, () => {
				const pulseG = el('g', {}, svg);
				const dot = el(
					'circle',
					{ cx: sx, cy: sy, r: '3.5', fill: color, opacity: '0.95' },
					pulseG
				);
				const trail = el(
					'circle',
					{ cx: sx, cy: sy, r: '6', fill: color, opacity: '0.2' },
					pulseG
				);
				let pst: number | null = null;
				const pdur = 420;
				const pf = (ts: number) => {
					if (pst === null) pst = ts;
					const t = Math.min((ts - pst) / pdur, 1);
					const px = sx + (target.x - sx) * t;
					const py = sy + (target.y - sy) * t;
					dot.setAttribute('cx', px.toFixed(1));
					dot.setAttribute('cy', py.toFixed(1));
					trail.setAttribute('cx', px.toFixed(1));
					trail.setAttribute('cy', py.toFixed(1));
					if (t < 1) requestAnimationFrame(pf);
					else pulseG.remove();
				};
				requestAnimationFrame(pf);
			});

			if (labels[i]) {
				after(520, () => {
					const scanR = el(
						'circle',
						{
							cx: target.x,
							cy: target.y,
							r: '16',
							fill: 'none',
							stroke: color,
							'stroke-width': '1',
							'stroke-dasharray': '4 3',
							opacity: '0'
						},
						svg
					);
					scanR.style.animation = 'reveal-flash 0.6s ease-out forwards';
					setTimeout(() => scanR.remove(), 800);
					const box = el(
						'rect',
						{
							x: target.x + 6,
							y: target.y - 20,
							width: 34,
							height: 14,
							rx: '2',
							fill: '#050e1c',
							stroke: color,
							'stroke-width': '0.8',
							opacity: '0'
						},
						svg
					);
					box.style.animation = 'data-pop 1s ease-out forwards';
					setTimeout(() => box.remove(), 1200);
					const txt = el(
						'text',
						{
							x: target.x + 23,
							y: target.y - 9,
							'text-anchor': 'middle',
							fill: color,
							'font-size': '7',
							'font-family': 'Share Tech Mono,monospace',
							'font-weight': '700',
							opacity: '0'
						},
						svg
					);
					txt.textContent = labels[i];
					txt.style.animation = 'data-pop 1s ease-out forwards';
					setTimeout(() => txt.remove(), 1200);
				});
			}
		});
	});
	if (targets.length > 0) {
		animFloatTextHtml(svg, targets[0].x, targets[0].y - 22, 'INTERCEPTED', color, 700);
	}
}

// ─── Mark Target (Recon) ─────────────────────────────────────────────────────

export function animMarkTarget(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number
): void {
	// Laser line
	after(120, () => {
		const laser = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: tx,
				y2: ty,
				stroke: '#22ee88',
				'stroke-width': '0.8',
				'stroke-dasharray': '4 3',
				opacity: '0'
			},
			svg
		);
		laser.style.animation = 'emp-zap 1.2s ease-out forwards';
		setTimeout(() => laser.remove(), 1400);
	});

	// Outer ring zoom-in
	after(250, () => {
		const outer = el(
			'circle',
			{
				cx: tx,
				cy: ty,
				r: '40',
				fill: 'none',
				stroke: '#22ee88',
				'stroke-width': '1',
				'stroke-dasharray': '6 4',
				opacity: '0'
			},
			svg
		);
		outer.style.transition = 'r 0.4s ease-out, opacity 0.3s ease-out';
		after(20, () => {
			outer.style.opacity = '0.5';
			outer.setAttribute('r', '22');
		});
		setTimeout(() => outer.remove(), 1800);
	});

	// Reticle
	after(320, () => {
		const g = el('g', { opacity: '0' }, svg);
		g.style.transformOrigin = `${tx}px ${ty}px`;
		g.style.animation = 'mark-appear 0.55s ease-out forwards';
		el(
			'circle',
			{
				cx: tx,
				cy: ty,
				r: '20',
				fill: 'none',
				stroke: '#22ee88',
				'stroke-width': '1.5',
				'stroke-dasharray': '4 4'
			},
			g
		);
		el(
			'line',
			{ x1: tx - 26, y1: ty, x2: tx - 14, y2: ty, stroke: '#22ee88', 'stroke-width': '1.5' },
			g
		);
		el(
			'line',
			{ x1: tx + 14, y1: ty, x2: tx + 26, y2: ty, stroke: '#22ee88', 'stroke-width': '1.5' },
			g
		);
		el(
			'line',
			{ x1: tx, y1: ty - 26, x2: tx, y2: ty - 14, stroke: '#22ee88', 'stroke-width': '1.5' },
			g
		);
		el(
			'line',
			{ x1: tx, y1: ty + 14, x2: tx, y2: ty + 26, stroke: '#22ee88', 'stroke-width': '1.5' },
			g
		);
		el('circle', { cx: tx, cy: ty, r: '3', fill: '#22ee88', opacity: '0.9' }, g);
		setTimeout(() => g.remove(), 2200);
	});

	// Ping rings
	for (let p = 0; p < 3; p++) {
		after(550 + p * 160, () => {
			const ping = el(
				'circle',
				{
					cx: tx,
					cy: ty,
					r: '5',
					fill: 'none',
					stroke: '#22ee88',
					'stroke-width': '1.2',
					opacity: '0'
				},
				svg
			);
			ping.style.animation = 'scan-ping 0.65s ease-out forwards';
			setTimeout(() => ping.remove(), 800);
		});
	}

	after(700, () => {
		const txt = el(
			'text',
			{
				x: tx + 26,
				y: ty - 14,
				fill: '#22ee88',
				'font-size': '9',
				'font-family': 'Rajdhani,sans-serif',
				'font-weight': '700',
				opacity: '0'
			},
			svg
		);
		txt.textContent = 'DMG ---+35%';
		txt.style.animation = 'data-pop 1s ease-out forwards';
		setTimeout(() => txt.remove(), 1200);
		animFloatTextHtml(svg, tx, ty - 30, 'MARKED', '#22ee88', 200);
	});
}

// ─── Drone sweep (Carrier) ───────────────────────────────────────────────────

export function animDroneSweep(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string = '#22ee88',
	revealPoints: ScreenPos[] = [],
	hexRadius: number = 30
): void {
	const makeDroneSVG = (parent: SVGGElement) => {
		el(
			'rect',
			{ x: '-5', y: '-3', width: '10', height: '6', rx: '1', fill: color, opacity: '0.95' },
			parent
		);
		[
			[-1, -1],
			[1, -1],
			[-1, 1],
			[1, 1]
		].forEach(([dx, dy]) => {
			el(
				'line',
				{
					x1: dx * 4,
					y1: dy * 2,
					x2: dx * 11,
					y2: dy * 8,
					stroke: color,
					'stroke-width': '1.5',
					opacity: '0.8'
				},
				parent
			);
			el(
				'ellipse',
				{
					cx: dx * 11,
					cy: dy * 8,
					rx: '4',
					ry: '2',
					fill: 'none',
					stroke: color,
					'stroke-width': '1',
					opacity: '0.6'
				},
				parent
			);
			el('circle', { cx: dx * 11, cy: dy * 8, r: '1.5', fill: color, opacity: '0.9' }, parent);
		});
		el(
			'circle',
			{
				cx: '0',
				cy: '2',
				r: '2',
				fill: '#001a0a',
				stroke: color,
				'stroke-width': '0.8',
				opacity: '0.9'
			},
			parent
		);
		el('circle', { cx: '0', cy: '-3', r: '1.2', fill: '#ffffff', opacity: '0.9' }, parent);
	};

	const droneG = el('g', { transform: `translate(${sx},${sy - 18})` }, svg);
	const inner = el('g', {}, droneG);
	makeDroneSVG(inner);

	let droneStartTime: number | null = null;
	const flightDur = 1400;

	const animDroneFrame = (ts: number) => {
		if (droneStartTime === null) droneStartTime = ts;
		const t = Math.min((ts - droneStartTime) / flightDur, 1);
		const arcH = 40;
		const px = sx + (tx - sx) * t;
		const py = sy - 18 + (ty - (sy - 18)) * t - arcH * 4 * t * (1 - t);
		droneG.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)})`);
		const t2 = Math.min(t + 0.05, 1);
		const px2 = sx + (tx - sx) * t2;
		const py2 = sy - 18 + (ty - (sy - 18)) * t2 - arcH * 4 * t2 * (1 - t2);
		const tilt = ((Math.atan2(py2 - py, px2 - px) * 180) / Math.PI) * 0.4;
		inner.style.transform = `rotate(${tilt}deg)`;

		if (t < 0.9 && Math.random() < 0.2) {
			const tr = el(
				'circle',
				{ cx: px.toFixed(1), cy: py.toFixed(1), r: '2', fill: color, opacity: '0.35' },
				svg
			);
			tr.style.animation = 'shell-smoke 0.4s ease-out forwards';
			setTimeout(() => tr.remove(), 450);
		}

		if (t < 1) {
			requestAnimationFrame(animDroneFrame);
		} else {
			// Hover scan at arrival
			after(80, () => {
				const scanG = el('g', { transform: `translate(${tx},${ty})` }, svg);
				const scanLine = el(
					'line',
					{
						x1: '0',
						y1: '0',
						x2: '38',
						y2: '0',
						stroke: color,
						'stroke-width': '1.2',
						opacity: '0.7'
					},
					scanG
				);
				scanLine.style.transformOrigin = '0 0';
				scanLine.style.animation = 'scan-spin 0.85s linear 0s 2';
				const ping = el(
					'circle',
					{
						cx: '0',
						cy: '0',
						r: '4',
						fill: 'none',
						stroke: color,
						'stroke-width': '1.2',
						opacity: '0'
					},
					scanG
				);
				ping.style.animation = 'scan-ping 0.7s ease-out 0s 2';
				setTimeout(() => scanG.remove(), 2200);

				if (revealPoints.length > 0) {
					animCarrierReconHexZone(svg, revealPoints, tx, ty, color, hexRadius, 140);
				}
				animFloatTextHtml(svg, tx, ty - 30, 'RECON ACTIVE', color, 520);
			});
			setTimeout(() => droneG.remove(), 2200);
		}
	};
	requestAnimationFrame(animDroneFrame);
}

// ─── Flame burst (Flame Tank) ────────────────────────────────────────────────

export function animFlame(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	hexRadius: number = 30,
	adjacentTargets?: ScreenPos[]
): void {
	// Phase 0: Pressure vents
	for (let v = 0; v < 4; v++) {
		after(v * 55, () => {
			const ang = (v / 4) * Math.PI * 2;
			const vx = (cx + Math.cos(ang) * 10).toFixed(1);
			const vy = (cy + Math.sin(ang) * 6).toFixed(1);
			const puff = el('circle', { cx: vx, cy: vy, r: '3', fill: '#ff4400', opacity: '0' }, svg);
			puff.style.animation = 'missile-exhaust 0.3s ease-out forwards';
			setTimeout(() => puff.remove(), 400);
		});
	}

	// Phase 1: Central ignition flash
	after(120, () => {
		const flash = el('circle', { cx, cy, r: '6', fill: '#ffffff', opacity: '0' }, svg);
		flash.style.animation = 'muzzle-flash 0.18s ease-out forwards';
		setTimeout(() => flash.remove(), 220);

		const bloom = el('circle', { cx, cy, r: '12', fill: '#ff4400', opacity: '0' }, svg);
		bloom.style.animation = 'cannon-charge 0.38s ease-out forwards';
		setTimeout(() => bloom.remove(), 420);

		animShockwaveHtml(svg, cx, cy, '#ff7722', 30);
		animShockwaveHtml(svg, cx, cy, '#ffcc44', 60);
	});

	// Phase 2: 6-direction napalm jets
	const hexAngles = [0, 60, 120, 180, 240, 300];
	const jetColors = ['#ff7722', '#ff4400', '#ffcc44', '#ff2200', '#ff8833', '#ffaa00'];

	hexAngles.forEach((baseAngle, i) => {
		const jetDelay = 180 + i * 45;
		const col = jetColors[i % jetColors.length];
		const rad = (baseAngle * Math.PI) / 180;

		for (let step = 0; step < 5; step++) {
			after(jetDelay + step * 38, () => {
				const ex = cx + Math.cos(rad) * 48 * ((step + 1) / 5);
				const ey = cy + Math.sin(rad) * 40 * ((step + 1) / 5);
				const fBall = el(
					'circle',
					{
						cx: cx.toFixed(1),
						cy: cy.toFixed(1),
						r: (4 + step * 1.2).toFixed(1),
						fill: step < 2 ? '#ffcc44' : col,
						opacity: '0.92'
					},
					svg
				);
				const dur = 120 + step * 18;
				let st: number | null = null;
				const travel = (ts: number) => {
					if (st === null) st = ts;
					const t = Math.min((ts - st) / dur, 1);
					const ease = 1 - Math.pow(1 - t, 2);
					fBall.setAttribute('cx', (cx + (ex - cx) * ease).toFixed(1));
					fBall.setAttribute('cy', (cy + (ey - cy) * ease).toFixed(1));
					fBall.style.opacity = (0.92 * (1 - t * 0.6)).toFixed(2);
					if (t < 1) requestAnimationFrame(travel);
					else fBall.remove();
				};
				requestAnimationFrame(travel);
			});
		}

		// Sinuous flame tongue
		after(jetDelay + 80, () => {
			const ex = cx + Math.cos(rad) * 48;
			const ey = cy + Math.sin(rad) * 40;
			const perpRad = rad + Math.PI / 2;
			const waver = (Math.random() > 0.5 ? 1 : -1) * 10;
			const cpx = cx + Math.cos(rad) * 26 + Math.cos(perpRad) * waver;
			const cpy = cy + Math.sin(rad) * 22 + Math.sin(perpRad) * waver;
			const tongue = el(
				'path',
				{
					d: `M ${cx} ${cy} Q ${cpx.toFixed(1)} ${cpy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
					fill: 'none',
					stroke: col,
					'stroke-width': (4 + Math.random() * 3).toFixed(1),
					'stroke-linecap': 'round',
					'stroke-linejoin': 'round',
					opacity: '0'
				},
				svg
			);
			let st: number | null = null;
			const dur = 380;
			const tf = (ts: number) => {
				if (st === null) st = ts;
				const t = Math.min((ts - st) / dur, 1);
				const op = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
				tongue.style.opacity = (op * 0.88).toFixed(2);
				if (t < 1) requestAnimationFrame(tf);
				else tongue.remove();
			};
			requestAnimationFrame(tf);

			const tip = el(
				'circle',
				{ cx: ex.toFixed(1), cy: ey.toFixed(1), r: '7', fill: col, opacity: '0' },
				svg
			);
			tip.style.animation = 'muzzle-flash 0.5s ease-out forwards';
			setTimeout(() => tip.remove(), 600);
		});
	});

	// Phase 3: Napalm pools on adjacent hexes
	const pools = adjacentTargets ?? hexAdjacents(cx, cy, hexRadius);
	pools.forEach((pos, i) => {
		const poolDelay = 350 + i * 55;
		after(poolDelay, () => {
			const pool = el(
				'ellipse',
				{
					cx: pos.x,
					cy: pos.y,
					rx: '4',
					ry: '2',
					fill: '#ff4400',
					opacity: '0'
				},
				svg
			);
			pool.style.animation = `napalm-pool 0.8s ease-out ${i * 0.04}s forwards`;
			setTimeout(() => pool.remove(), 1200);

			const burn = el(
				'ellipse',
				{ cx: pos.x, cy: pos.y, rx: '18', ry: '10', fill: 'rgba(255,60,0,0.15)', opacity: '0' },
				svg
			);
			after(80, () => {
				burn.style.transition = 'opacity 0.3s ease-out';
				burn.style.opacity = '1';
			});
			after(900, () => {
				burn.style.transition = 'opacity 0.6s ease-in';
				burn.style.opacity = '0';
				after(600, () => burn.remove());
			});

			// Flicker flames on the pool
			for (let f = 0; f < 3; f++) {
				after(f * 120, () => {
					const flameH = 8 + Math.random() * 12;
					const fx = pos.x + (Math.random() - 0.5) * 12;
					const flame = el(
						'line',
						{
							x1: fx.toFixed(1),
							y1: pos.y,
							x2: fx.toFixed(1),
							y2: (pos.y - flameH).toFixed(1),
							stroke: f % 2 === 0 ? '#ff7722' : '#ffcc44',
							'stroke-width': (2 + Math.random() * 2).toFixed(1),
							'stroke-linecap': 'round',
							opacity: '0'
						},
						svg
					);
					let fs: number | null = null;
					const fd = 350 + Math.random() * 200;
					const flicker = (ts: number) => {
						if (fs === null) fs = ts;
						const t = Math.min((ts - fs) / fd, 1);
						const flickerOp = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
						flame.style.opacity = (flickerOp * (0.7 + Math.sin(ts * 0.02) * 0.3)).toFixed(2);
						if (t < 1) requestAnimationFrame(flicker);
						else flame.remove();
					};
					requestAnimationFrame(flicker);
				});
			}

			// Char mark
			after(200, () => {
				const char = el(
					'circle',
					{ cx: pos.x, cy: pos.y, r: '10', fill: 'rgba(20,8,0,0.45)', opacity: '0' },
					svg
				);
				char.style.animation = 'char-mark 1.2s ease-out forwards';
				setTimeout(() => char.remove(), 1400);
			});

			if (i % 2 === 0) {
				animFloatTextHtml(svg, pos.x, pos.y - 14, '-50', '#ff3355', poolDelay + 200);
			}
		});
	});

	// Phase 4: Heat shimmer
	after(250, () => {
		const shimmer = el(
			'ellipse',
			{ cx, cy, rx: '55', ry: '40', fill: 'rgba(255,120,0,0.07)', opacity: '0' },
			svg
		);
		shimmer.style.animation = 'heat-shimmer 0.8s ease-in-out 3';
		setTimeout(() => shimmer.remove(), 2500);
	});

	// Phase 5: Rising smoke
	after(500, () => {
		for (let s = 0; s < 8; s++) {
			after(s * 70, () => {
				const sx2 = (cx + (Math.random() - 0.5) * 70).toFixed(1);
				const smoke = el(
					'circle',
					{ cx: sx2, cy, r: '4', fill: '#443322', opacity: '0' },
					svg
				);
				smoke.style.animation = `smoke-billow ${0.7 + Math.random() * 0.4}s ease-out forwards`;
				let ss: number | null = null;
				const sd = 900 + Math.random() * 400;
				const rise = (ts: number) => {
					if (ss === null) ss = ts;
					const t = Math.min((ts - ss) / sd, 1);
					smoke.setAttribute('cy', (cy - t * (30 + Math.random() * 20)).toFixed(1));
					if (t < 1) requestAnimationFrame(rise);
				};
				requestAnimationFrame(rise);
				setTimeout(() => smoke.remove(), 1500);
			});
		}
	});

	// Phase 6: Ember shower
	after(200, () => {
		for (let e = 0; e < 28; e++) {
			after(e * 28, () => {
				const ang = Math.random() * Math.PI * 2;
				const dist = 8 + Math.random() * 62;
				const driftX = (Math.cos(ang) * dist + (Math.random() - 0.5) * 20).toFixed(1);
				const driftY = (Math.sin(ang) * dist - Math.random() * 20).toFixed(1);
				const ember = el(
					'circle',
					{
						cx,
						cy,
						r: (1 + Math.random() * 2.5).toFixed(1),
						fill: Math.random() > 0.4 ? '#ffcc44' : Math.random() > 0.5 ? '#ff7722' : '#ff4400',
						opacity: '0.95'
					},
					svg
				);
				ember.style.setProperty('--ex', driftX + 'px');
				ember.style.setProperty('--ey', driftY + 'px');
				ember.style.animation = `ember-drift ${0.4 + Math.random() * 0.5}s ease-out forwards`;
				setTimeout(() => ember.remove(), 1100);
			});
		}
	});

	// Phase 7: Secondary shockwaves
	[320, 480, 640].forEach((delay, i) => {
		after(delay, () => {
			const ring = el(
				'circle',
				{
					cx,
					cy,
					r: '8',
					fill: 'none',
					stroke: i === 0 ? '#ff7722' : i === 1 ? '#ff4400' : '#ffcc44',
					'stroke-width': (2 - i * 0.4).toFixed(1),
					opacity: '0'
				},
				svg
			);
			ring.style.animation = 'aoe-ring 0.7s ease-out forwards';
			setTimeout(() => ring.remove(), 900);
		});
	});

	// Phase 8: NAPALM! / BURN! text
	animFloatTextHtml(svg, cx, cy - 8, 'NAPALM!', '#ff7722', 180);
	animFloatTextHtml(svg, cx, cy - 22, 'BURN!', '#ffcc44', 700);
}

/** Compute the 6 hex-adjacent positions around (cx, cy) for a given hex radius. */
function hexAdjacents(cx: number, cy: number, hexRadius: number): ScreenPos[] {
	const SQRT3 = Math.sqrt(3);
	const offsets: Array<[number, number]> = [
		[SQRT3, 0],
		[SQRT3 / 2, 1.5],
		[-SQRT3 / 2, 1.5],
		[-SQRT3, 0],
		[-SQRT3 / 2, -1.5],
		[SQRT3 / 2, -1.5]
	];
	return offsets.map(([dx, dy]) => ({ x: cx + dx * hexRadius, y: cy + dy * hexRadius }));
}

// ─── AA Lock (Anti-Air) ──────────────────────────────────────────────────────

export function animAaLock(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number
): void {
	// Radar pulses
	for (let i = 0; i < 3; i++) {
		after(i * 150, () => {
			const wave = el(
				'circle',
				{
					cx: sx,
					cy: sy,
					r: '6',
					fill: 'none',
					stroke: '#ffcc44',
					'stroke-width': '1.5',
					opacity: '0'
				},
				svg
			);
			wave.style.animation = 'emp-wave 0.55s ease-out forwards';
			setTimeout(() => wave.remove(), 650);
		});
	}

	// Lock reticle
	after(340, () => {
		const lockR = el(
			'circle',
			{
				cx: tx,
				cy: ty,
				r: '22',
				fill: 'none',
				stroke: '#ffcc44',
				'stroke-width': '1.5',
				'stroke-dasharray': '0 200',
				opacity: '0.9'
			},
			svg
		);
		lockR.style.animation = 'lock-dash 0.7s ease-in forwards';
		setTimeout(() => lockR.remove(), 1800);
		[
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		].forEach(([sx2, sy2]) => {
			after(200, () => {
				const bkt = el('g', {}, svg);
				const bx = tx + sx2 * 22;
				const by = ty + sy2 * 22;
				el(
					'line',
					{
						x1: bx,
						y1: by,
						x2: bx - sx2 * 7,
						y2: by,
						stroke: '#ffcc44',
						'stroke-width': '1.5',
						opacity: '0.9'
					},
					bkt
				);
				el(
					'line',
					{
						x1: bx,
						y1: by,
						x2: bx,
						y2: by - sy2 * 7,
						stroke: '#ffcc44',
						'stroke-width': '1.5',
						opacity: '0.9'
					},
					bkt
				);
				bkt.style.animation = 'reveal-flash 0.4s ease-out forwards';
				setTimeout(() => bkt.remove(), 1600);
			});
		});
	});

	// AA missile fired up-arc to target with land explosion at impact
	after(750, () => {
		const dist = Math.hypot(tx - sx, ty - sy);
		const dur = 320 + dist * 0.65;
		const arcH = Math.min(dist * 0.5, 85);
		const mg = el('g', {}, svg);
		el('polygon', { points: '12,0 2,-3.5 -5,0 2,3.5', fill: '#ffcc44', opacity: '0.95' }, mg);
		el('circle', { cx: '12', cy: '0', r: '2', fill: '#ffffff', opacity: '0.9' }, mg);
		el('polygon', { points: '-5,-4 -5,0 -10,-2', fill: '#ffcc44', opacity: '0.7' }, mg);
		el('polygon', { points: '-5,4 -5,0 -10,2', fill: '#ffcc44', opacity: '0.7' }, mg);
		const flash = el('circle', { cx: sx, cy: sy, r: '6', fill: '#ffcc44', opacity: '0' }, svg);
		flash.style.animation = 'muzzle-flash 0.2s ease-out forwards';
		setTimeout(() => flash.remove(), 260);

		let startTime: number | null = null;
		const step = (ts: number) => {
			if (startTime === null) startTime = ts;
			const t = Math.min((ts - startTime) / dur, 1);
			const px = sx + (tx - sx) * t;
			const py = sy + (ty - sy) * t - arcH * 4 * t * (1 - t);
			const t2 = Math.min(t + 0.025, 1);
			const px2 = sx + (tx - sx) * t2;
			const py2 = sy + (ty - sy) * t2 - arcH * 4 * t2 * (1 - t2);
			const angle = (Math.atan2(py2 - py, px2 - px) * 180) / Math.PI;
			mg.setAttribute(
				'transform',
				`translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${angle.toFixed(1)})`
			);
			if (Math.random() < 0.25 && t < 0.85) {
				const sm = el(
					'circle',
					{
						cx: px.toFixed(1),
						cy: py.toFixed(1),
						r: (1.5 + Math.random() * 2).toFixed(1),
						fill: '#aaaaaa',
						opacity: '0.4'
					},
					svg
				);
				sm.style.animation = 'missile-exhaust 0.45s ease-out forwards';
				setTimeout(() => sm.remove(), 500);
			}
			if (t < 1) {
				requestAnimationFrame(step);
			} else {
				mg.remove();
				animExplosion(svg, tx, ty, '#ffcc44', 0.75);
				animFloatTextHtml(svg, tx, ty, 'SHOT DOWN!', '#ffcc44', 100);
			}
		};
		requestAnimationFrame(step);
	});
}

// ─── Place enemy token ───────────────────────────────────────────────────────

/**
 * Create a generic enemy marker `<g>` at (cx, cy). Returns the group so
 * providers can apply animations (`unit-shake`, push transforms) to it.
 *
 * The token uses an inline glow filter so it works regardless of whether the
 * host SVG defines an `#enemy-glow` filter.
 */
export function placeEnemyToken(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	label: string = 'E'
): SVGGElement {
	let defs = svg.querySelector('defs');
	if (!defs) {
		defs = el('defs', {}, svg);
		svg.insertBefore(defs, svg.firstChild);
	}
	const fid = 'ef' + Math.random().toString(36).slice(2);
	const filt = el('filter', { id: fid, x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
	el('feGaussianBlur', { in: 'SourceAlpha', stdDeviation: '2.5', result: 'blur' }, filt);
	el(
		'feFlood',
		{ 'flood-color': '#ff3322', 'flood-opacity': '0.85', result: 'color' },
		filt
	);
	el('feComposite', { in: 'color', in2: 'blur', operator: 'in', result: 'glow' }, filt);
	const fm = el('feMerge', {}, filt);
	el('feMergeNode', { in: 'glow' }, fm);
	el('feMergeNode', { in: 'SourceGraphic' }, fm);

	const g = el('g', { filter: `url(#${fid})` }, svg);
	el(
		'circle',
		{
			cx,
			cy,
			r: '18',
			fill: 'rgba(255,51,85,0.15)',
			stroke: '#ff3355',
			'stroke-width': '1.2'
		},
		g
	);
	el('circle', { cx, cy, r: '10', fill: '#ff3355', opacity: '0.85' }, g);
	const t = el(
		'text',
		{
			x: cx,
			y: cy + 4,
			'text-anchor': 'middle',
			fill: '#1a0000',
			'font-size': '8',
			'font-weight': '700',
			'font-family': 'Rajdhani,sans-serif'
		},
		g
	);
	t.textContent = label;
	g.dataset.enemyG = '1';
	return g;
}
