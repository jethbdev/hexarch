/**
 * animations/engine/htmlExplosions.ts
 *
 * Detailed JS-driven explosion primitives faithfully ported from the
 * `skill-animations_6_.html` reference prototype. These produce the rich,
 * multi-stage bursts (flash → fireball → shockwave rings → smoke → debris)
 * that providers compose for unit-specific abilities.
 *
 * All helpers take screen coordinates (in the preview SVG's viewBox units)
 * so they can be called from any provider without knowing the hex grid.
 *
 * Keyframes used (define in the host component's style, e.g. PreviewMiniMap):
 *   spark-fly, debris-fly, float-text, sea-foam-spread, deep-flash,
 *   missile-exhaust, shell-smoke, muzzle-flash.
 */

import type { AnimationSVG } from '../types';
import { el } from './svgUtils';
import { after } from '../AnimationScheduler';

// ─── Land / generic explosion ────────────────────────────────────────────────

/**
 * Full classic explosion at impact point — white flash core, orange fireball,
 * yellow hot core, two shockwave rings, smoke billow, flying debris chunks,
 * ember sparks, and a ground scorch mark.
 *
 * Use for land/air impacts (Tank, Artillery, Combat Drone, Anti-Air missile,
 * Dreadnought, etc.).
 */
export function animExplosion(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string = '#ff7722',
	scale: number = 1
): void {
	const s = scale;

	// 1. Instant white-orange flash core
	const core = el('circle', { cx, cy, r: (8 * s).toFixed(1), fill: '#ffffff', opacity: '0.95' }, svg);
	let cst: number | null = null;
	const fadeCore = (ts: number) => {
		if (cst === null) cst = ts;
		const t = Math.min((ts - cst) / 120, 1);
		core.style.opacity = (0.95 * (1 - t)).toFixed(2);
		core.setAttribute('r', ((8 + 10 * t) * s).toFixed(1));
		if (t < 1) requestAnimationFrame(fadeCore);
		else core.remove();
	};
	requestAnimationFrame(fadeCore);

	// 2. Main fireball
	const fireball = el(
		'circle',
		{ cx, cy, r: (4 * s).toFixed(1), fill: color, opacity: '0.9' },
		svg
	);
	let fbst: number | null = null;
	const growFire = (ts: number) => {
		if (fbst === null) fbst = ts;
		const t = Math.min((ts - fbst) / 420, 1);
		const ease = 1 - Math.pow(1 - t, 3);
		fireball.setAttribute('r', ((4 + 22 * ease) * s).toFixed(1));
		fireball.style.opacity = (t < 0.4 ? 0.9 : 0.9 * (1 - (t - 0.4) / 0.6)).toFixed(2);
		fireball.style.fill = t < 0.3 ? '#ffcc44' : t < 0.6 ? color : '#cc3300';
		if (t < 1) requestAnimationFrame(growFire);
		else fireball.remove();
	};
	requestAnimationFrame(growFire);

	// 3. Inner hot core
	after(30, () => {
		const hot = el(
			'circle',
			{ cx, cy, r: (6 * s).toFixed(1), fill: '#ffee88', opacity: '0.85' },
			svg
		);
		let hst: number | null = null;
		const fadeHot = (ts: number) => {
			if (hst === null) hst = ts;
			const t = Math.min((ts - hst) / 280, 1);
			hot.style.opacity = (0.85 * (1 - t)).toFixed(2);
			hot.setAttribute('r', ((6 + 6 * t) * s).toFixed(1));
			if (t < 1) requestAnimationFrame(fadeHot);
			else hot.remove();
		};
		requestAnimationFrame(fadeHot);
	});

	// 4. Primary white shockwave ring
	after(20, () => {
		const ring = el(
			'circle',
			{
				cx,
				cy,
				r: (6 * s).toFixed(1),
				fill: 'none',
				stroke: '#ffffff',
				'stroke-width': (2.5 * s).toFixed(1),
				opacity: '0.85'
			},
			svg
		);
		let rst: number | null = null;
		const expandRing = (ts: number) => {
			if (rst === null) rst = ts;
			const t = Math.min((ts - rst) / 500, 1);
			ring.setAttribute('r', ((6 + 55 * t) * s).toFixed(1));
			ring.style.opacity = (0.85 * (1 - t)).toFixed(2);
			ring.style.strokeWidth = ((2.5 - 2 * t) * s).toFixed(2);
			if (t < 1) requestAnimationFrame(expandRing);
			else ring.remove();
		};
		requestAnimationFrame(expandRing);
	});

	// 5. Secondary colored shockwave (wider, slower)
	after(80, () => {
		const ring2 = el(
			'circle',
			{
				cx,
				cy,
				r: (8 * s).toFixed(1),
				fill: 'none',
				stroke: color,
				'stroke-width': (1.5 * s).toFixed(1),
				opacity: '0.6'
			},
			svg
		);
		let r2st: number | null = null;
		const expandRing2 = (ts: number) => {
			if (r2st === null) r2st = ts;
			const t = Math.min((ts - r2st) / 600, 1);
			ring2.setAttribute('r', ((8 + 65 * t) * s).toFixed(1));
			ring2.style.opacity = (0.6 * (1 - t)).toFixed(2);
			if (t < 1) requestAnimationFrame(expandRing2);
			else ring2.remove();
		};
		requestAnimationFrame(expandRing2);
	});

	// 6. Smoke cloud — dark circles drifting upward
	for (let sm = 0; sm < 6; sm++) {
		after(sm * 55, () => {
			const ox = (Math.random() - 0.5) * 16 * s;
			const smk = el(
				'circle',
				{
					cx: (cx + ox).toFixed(1),
					cy: cy,
					r: ((5 + Math.random() * 6) * s).toFixed(1),
					fill: sm < 3 ? '#553322' : '#332211',
					opacity: '0.7'
				},
				svg
			);
			let sst: number | null = null;
			const dy = -(18 + Math.random() * 14) * s;
			const dr = (8 + Math.random() * 8) * s;
			const startR = parseFloat(smk.getAttribute('r') ?? '0');
			const driftSmoke = (ts: number) => {
				if (sst === null) sst = ts;
				const t = Math.min((ts - sst) / 700, 1);
				smk.setAttribute('cy', (cy + dy * t).toFixed(1));
				smk.setAttribute('r', (startR + dr * t).toFixed(1));
				smk.style.opacity = (0.7 * (1 - t * t)).toFixed(2);
				if (t < 1) requestAnimationFrame(driftSmoke);
				else smk.remove();
			};
			requestAnimationFrame(driftSmoke);
		});
	}

	// 7. Flying debris chunks — rects shot outward via CSS keyframe `debris-fly`
	for (let d = 0; d < 12; d++) {
		const ang = ((Math.PI * 2) / 12) * d + (Math.random() - 0.5) * 0.5;
		const spd = (30 + Math.random() * 40) * s;
		const ex = cx + Math.cos(ang) * spd;
		const ey = cy + Math.sin(ang) * spd;
		const deb = el(
			'rect',
			{
				x: (cx - 2).toFixed(1),
				y: (cy - 1.5).toFixed(1),
				width: (3 + Math.random() * 3).toFixed(1),
				height: (2 + Math.random() * 2).toFixed(1),
				fill: d % 3 === 0 ? '#ffcc44' : d % 3 === 1 ? color : '#884422',
				opacity: '0.95',
				rx: '0.5'
			},
			svg
		);
		deb.style.setProperty('--dx', (ex - cx).toFixed(1) + 'px');
		deb.style.setProperty('--dy', (ey - cy).toFixed(1) + 'px');
		deb.style.animation = `debris-fly ${0.35 + Math.random() * 0.3}s ease-out ${d * 15}ms forwards`;
		setTimeout(() => deb.remove(), 900);
	}

	// 8. Ember sparks — small dots flying outward
	for (let e = 0; e < 16; e++) {
		after(e * 18, () => {
			const ang = Math.random() * Math.PI * 2;
			const spd = (20 + Math.random() * 55) * s;
			const ember = el(
				'circle',
				{
					cx,
					cy,
					r: (1 + Math.random() * 1.5).toFixed(1),
					fill: Math.random() > 0.5 ? '#ffcc44' : '#ff7722',
					opacity: '0.95'
				},
				svg
			);
			ember.style.setProperty('--sx', (Math.cos(ang) * spd).toFixed(1) + 'px');
			ember.style.setProperty('--sy', (Math.sin(ang) * spd).toFixed(1) + 'px');
			ember.style.animation = `spark-fly ${0.5 + Math.random() * 0.4}s ease-out forwards`;
			setTimeout(() => ember.remove(), 1100);
		});
	}

	// 9. Ground scorch mark — fades in then out
	after(100, () => {
		const scorch = el(
			'ellipse',
			{
				cx,
				cy: (cy + 4).toFixed(1),
				rx: (18 * s).toFixed(1),
				ry: (6 * s).toFixed(1),
				fill: 'rgba(30,10,5,0.55)',
				opacity: '0'
			},
			svg
		);
		scorch.style.transition = 'opacity 0.25s ease-out';
		after(20, () => {
			scorch.style.opacity = '1';
		});
		after(900, () => {
			scorch.style.transition = 'opacity 0.6s ease-in';
			scorch.style.opacity = '0';
			after(600, () => scorch.remove());
		});
	});
}

// ─── Sea / water impact ──────────────────────────────────────────────────────

/**
 * Sea-specific impact — deep flash, white impact ring, central water column,
 * three perspective wake rings, secondary wake, spray droplets, foam, residual
 * bubbles, surface disturbance, and a SPLASH! float text.
 *
 * Use for naval missile impacts and any water-borne explosion.
 */
export function animSeaExplosion(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string = '#3b82f6',
	scale: number = 1
): void {
	const s = scale;

	// 1. Deep underwater flash
	const deepFlash = el(
		'ellipse',
		{
			cx,
			cy,
			rx: (4 * s).toFixed(1),
			ry: (2 * s).toFixed(1),
			fill: '#a0e8ff',
			opacity: '0'
		},
		svg
	);
	deepFlash.style.animation = 'deep-flash 0.28s ease-out forwards';
	setTimeout(() => deepFlash.remove(), 350);

	// 2. Instant white impact ring
	after(10, () => {
		const ring = el(
			'circle',
			{
				cx,
				cy,
				r: (3 * s).toFixed(1),
				fill: 'none',
				stroke: '#ffffff',
				'stroke-width': (2.5 * s).toFixed(1),
				opacity: '0.9'
			},
			svg
		);
		let irst: number | null = null;
		const expandImpact = (ts: number) => {
			if (irst === null) irst = ts;
			const t = Math.min((ts - irst) / 200, 1);
			ring.setAttribute('r', ((3 + 10 * t) * s).toFixed(1));
			ring.style.opacity = (0.9 * (1 - t)).toFixed(2);
			if (t < 1) requestAnimationFrame(expandImpact);
			else ring.remove();
		};
		requestAnimationFrame(expandImpact);
	});

	// 3. Central water column — shoots up then collapses
	after(20, () => {
		const col = el(
			'ellipse',
			{
				cx: cx.toFixed(1),
				cy: cy.toFixed(1),
				rx: (3 * s).toFixed(1),
				ry: (2 * s).toFixed(1),
				fill: '#60c8ff',
				opacity: '0'
			},
			svg
		);
		let cst: number | null = null;
		const colDur = 650;
		const animCol = (ts: number) => {
			if (cst === null) cst = ts;
			const t = Math.min((ts - cst) / colDur, 1);
			const rise = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
			const peakH = 26 * s;
			const colH = 2 * s + peakH * rise;
			const colW = (3 + 2 * (1 - rise)) * s;
			const colCy = cy - (colH / 2) * rise;
			col.setAttribute('ry', colH.toFixed(1));
			col.setAttribute('rx', colW.toFixed(1));
			col.setAttribute('cy', colCy.toFixed(1));
			col.style.opacity = (
				t < 0.12 ? t / 0.12 : t < 0.65 ? 0.9 : 0.9 * (1 - (t - 0.65) / 0.35)
			).toFixed(2);
			col.style.fill = t < 0.35 ? '#b0e0ff' : '#4090c8';
			if (t < 1) requestAnimationFrame(animCol);
			else col.remove();
		};
		requestAnimationFrame(animCol);
	});

	// 4. Three perspective wake rings (white → blue → deep blue)
	const ringDefs = [
		{ delay: 0, dur: 600, maxRx: 38, peakRy: 8, color: '#ffffff', sw: 2.0, opacity: 0.95 },
		{ delay: 70, dur: 720, maxRx: 50, peakRy: 6, color: '#60a5fa', sw: 1.5, opacity: 0.75 },
		{ delay: 180, dur: 840, maxRx: 60, peakRy: 4.5, color: '#3b82f6', sw: 1.0, opacity: 0.55 }
	];
	ringDefs.forEach(({ delay, dur, maxRx, peakRy, color: ringColor, sw, opacity }) => {
		after(delay, () => {
			const ring = el(
				'ellipse',
				{
					cx: cx.toFixed(1),
					cy: cy.toFixed(1),
					rx: '3',
					ry: '1.5',
					fill: 'none',
					stroke: ringColor,
					'stroke-width': sw.toFixed(1),
					opacity: '0'
				},
				svg
			);
			let rst: number | null = null;
			const expandRing = (ts: number) => {
				if (rst === null) rst = ts;
				const t = Math.min((ts - rst) / dur, 1);
				const ease = 1 - Math.pow(1 - t, 2.2);
				const rx = 3 + (maxRx - 3) * ease;
				const crest = Math.sin(Math.PI * Math.min(t / 0.55, 1));
				const ry = 1.5 + (peakRy - 1.5) * crest * (1 - t * 0.5);
				const strokeW = sw * (1 - t * 0.75);
				const alpha = opacity * (1 - Math.pow(t, 1.6));
				ring.setAttribute('rx', rx.toFixed(1));
				ring.setAttribute('ry', ry.toFixed(1));
				ring.style.strokeWidth = strokeW.toFixed(2);
				ring.style.opacity = alpha.toFixed(3);
				if (t < 1) requestAnimationFrame(expandRing);
				else ring.remove();
			};
			requestAnimationFrame(expandRing);
		});
	});

	// 4b. Secondary distant wake rings
	[280, 420].forEach((delay, i) => {
		after(delay, () => {
			const wake = el(
				'ellipse',
				{
					cx: cx.toFixed(1),
					cy: cy.toFixed(1),
					rx: '5',
					ry: '2',
					fill: 'none',
					stroke: '#2060a0',
					'stroke-width': '0.6',
					opacity: '0'
				},
				svg
			);
			let wst: number | null = null;
			const wdur = 750 + i * 180;
			const expandWake = (ts: number) => {
				if (wst === null) wst = ts;
				const t = Math.min((ts - wst) / wdur, 1);
				const rx = 5 + 48 * (1 - Math.pow(1 - t, 1.8));
				const ry = 2 + 3.5 * Math.sin(Math.PI * Math.min(t / 0.5, 1)) * (1 - t * 0.6);
				wake.setAttribute('rx', rx.toFixed(1));
				wake.setAttribute('ry', ry.toFixed(1));
				wake.style.opacity = (0.35 * (1 - Math.pow(t, 1.4))).toFixed(3);
				if (t < 1) requestAnimationFrame(expandWake);
				else wake.remove();
			};
			requestAnimationFrame(expandWake);
		});
	});

	// 5. Spray droplets fly outward
	for (let d = 0; d < 16; d++) {
		after(d * 12 + 10, () => {
			const baseAng = ((Math.PI * 2) / 16) * d + (Math.random() - 0.5) * 0.4;
			const spd = (10 + Math.random() * 18) * s;
			const destX = cx + Math.cos(baseAng) * spd;
			const destY = cy + Math.sin(baseAng) * spd * 0.5 - (6 + Math.random() * 12) * s;
			const r = (0.8 + Math.random() * 1.4).toFixed(1);
			const drop = el(
				'circle',
				{
					cx: cx.toFixed(1),
					cy: cy.toFixed(1),
					r,
					fill: d % 4 === 0 ? '#e0f4ff' : '#60b8e8',
					opacity: '0.92'
				},
				svg
			);
			const dur = 320 + Math.random() * 200;
			let dst: number | null = null;
			const flyDrop = (ts: number) => {
				if (dst === null) dst = ts;
				const t = Math.min((ts - dst) / dur, 1);
				const ease = 1 - Math.pow(1 - t, 2);
				drop.setAttribute('cx', (cx + (destX - cx) * ease).toFixed(1));
				drop.setAttribute('cy', (cy + (destY - cy) * ease).toFixed(1));
				drop.style.opacity = (0.92 * (1 - t * t)).toFixed(2);
				if (t < 1) requestAnimationFrame(flyDrop);
				else drop.remove();
			};
			requestAnimationFrame(flyDrop);
		});
	}

	// 6. Foam spread
	for (let f = 0; f < 3; f++) {
		after(60 + f * 70, () => {
			const ox = (Math.random() - 0.5) * 8 * s;
			const foam = el(
				'ellipse',
				{
					cx: (cx + ox).toFixed(1),
					cy,
					rx: (2 * s).toFixed(1),
					ry: (1 * s).toFixed(1),
					fill: 'rgba(180,230,255,0.35)',
					stroke: '#9ad4f8',
					'stroke-width': '0.6',
					opacity: '0'
				},
				svg
			);
			foam.style.animation = `sea-foam-spread ${0.65 + f * 0.1}s ease-out forwards`;
			setTimeout(() => foam.remove(), 1000);
		});
	}

	// 7. Residual bubbles
	for (let b = 0; b < 6; b++) {
		after(150 + b * 50, () => {
			const bx = (cx + (Math.random() - 0.5) * 16 * s).toFixed(1);
			const bub = el(
				'circle',
				{
					cx: bx,
					cy: (cy - 1).toFixed(1),
					r: (0.8 + Math.random() * 1.6).toFixed(1),
					fill: 'rgba(160,220,255,0.6)',
					opacity: '0'
				},
				svg
			);
			let bst: number | null = null;
			const bdur = 300 + Math.random() * 180;
			const byOff = -(7 + Math.random() * 12) * s;
			const startCy = cy - 1;
			const floatBub = (ts: number) => {
				if (bst === null) bst = ts;
				const t = Math.min((ts - bst) / bdur, 1);
				bub.setAttribute('cy', (startCy + byOff * t).toFixed(1));
				bub.style.opacity = (t < 0.2 ? (t / 0.2) * 0.7 : 0.7 * (1 - (t - 0.2) / 0.8)).toFixed(2);
				if (t < 1) requestAnimationFrame(floatBub);
				else bub.remove();
			};
			requestAnimationFrame(floatBub);
		});
	}

	// 8. Surface disturbance — small lingering ellipse
	after(100, () => {
		const surf = el(
			'ellipse',
			{
				cx,
				cy,
				rx: (12 * s).toFixed(1),
				ry: (4 * s).toFixed(1),
				fill: 'rgba(60,130,200,0.15)',
				stroke: '#60a5fa',
				'stroke-width': '0.6',
				opacity: '0'
			},
			svg
		);
		surf.style.transition = 'opacity 0.2s ease-out';
		after(30, () => {
			surf.style.opacity = '0.6';
		});
		after(800, () => {
			surf.style.transition = 'opacity 0.5s ease-in';
			surf.style.opacity = '0';
			after(500, () => surf.remove());
		});
	});

	// 9. SPLASH! float text
	after(80, () => {
		const txt = el(
			'text',
			{
				x: cx,
				y: cy - 12,
				'text-anchor': 'middle',
				fill: '#a0e4ff',
				'font-size': '10',
				'font-family': 'Rajdhani,sans-serif',
				'font-weight': '700',
				'letter-spacing': '2',
				opacity: '0'
			},
			svg
		);
		txt.textContent = 'SPLASH!';
		txt.style.animation = 'float-text 1.1s ease-out forwards';
		setTimeout(() => txt.remove(), 1200);
	});
}
