/**
 * Benin Bronze — Recon (Caster's Eye). Mark target reskinned per benin-bronze.html.
 */
import type { AnimationContext, AnimationProvider } from '$lib/animations/types';
import { animAbilityHexStrikeZone } from '$lib/animations/engine/htmlEffects';
import {
	REACTION_ENEMY_GLIDE_DONE_MS,
	runReactionEnemyApproachGlide
} from '$lib/animations/engine/tabAnimations';
import { el } from '$lib/animations/engine/svgUtils';
import { after } from '$lib/animations/AnimationScheduler';
import {
	bbAnimBronzeRingRaf,
	bbAnimFloatText,
	bbAnimSparks,
	bbFireBronzeBolt,
	bbHexPolygonPoints
} from '../beninBronzeAnimUtils';

function ability(ctx: AnimationContext): void {
	const { svg, unit, target, hexRadius = 30 } = ctx;
	const hr = hexRadius;
	animAbilityHexStrikeZone(ctx);
	if (!target) return;

	const tx = target.x;
	const ty = target.y;
	const ux = unit.x;
	const uy = unit.y;

	after(0, () => {
		const eyePulse = el(
			'circle',
			{ cx: ux.toFixed(1), cy: uy.toFixed(1), r: '6', fill: '#F0C060', opacity: '0' },
			svg
		);
		eyePulse.style.animation = 'bb-cannon-charge 0.5s ease-out forwards';
		setTimeout(() => eyePulse.remove(), 550);
		bbAnimBronzeRingRaf(svg, ux, uy, '#E8A850', 8, 28, 700);
		bbAnimBronzeRingRaf(svg, ux, uy, '#C87A2A', 5, 20, 600, 100);
	});

	after(380, () => {
		const dist = Math.hypot(tx - ux, ty - uy);
		const beam = el(
			'line',
			{
				x1: ux.toFixed(1),
				y1: uy.toFixed(1),
				x2: tx.toFixed(1),
				y2: ty.toFixed(1),
				stroke: '#E8A850',
				'stroke-width': '1.8',
				'stroke-dasharray': `${dist} ${dist}`,
				'stroke-dashoffset': String(dist),
				opacity: '0.9'
			},
			svg
		);
		after(20, () => {
			beam.style.transition = 'stroke-dashoffset 0.5s ease-in';
			beam.style.strokeDashoffset = '0';
		});

		const beamGlow = el(
			'line',
			{
				x1: ux.toFixed(1),
				y1: uy.toFixed(1),
				x2: tx.toFixed(1),
				y2: ty.toFixed(1),
				stroke: '#D4880A',
				'stroke-width': '5',
				'stroke-dasharray': `${dist} ${dist}`,
				'stroke-dashoffset': String(dist),
				opacity: '0.12'
			},
			svg
		);
		after(20, () => {
			beamGlow.style.transition = 'stroke-dashoffset 0.5s ease-in';
			beamGlow.style.strokeDashoffset = '0';
		});

		after(80, () => {
			const pulseG = el('g', {}, svg);
			const dot = el(
				'circle',
				{ cx: ux.toFixed(1), cy: uy.toFixed(1), r: '4', fill: '#F0C060', opacity: '0.95' },
				pulseG
			);
			let pst: number | null = null;
			const pdur = 450;
			function pf(ts: number) {
				if (pst === null) pst = ts;
				const t = Math.min((ts - pst) / pdur, 1);
				dot.setAttribute('cx', (ux + (tx - ux) * t).toFixed(1));
				dot.setAttribute('cy', (uy + (ty - uy) * t).toFixed(1));
				if (t < 1) requestAnimationFrame(pf);
				else pulseG.remove();
			}
			requestAnimationFrame(pf);
		});

		after(700, () => {
			beam.style.transition = 'opacity 0.5s';
			beam.style.opacity = '0';
			beamGlow.style.transition = 'opacity 0.5s';
			beamGlow.style.opacity = '0';
			after(500, () => {
				beam.remove();
				beamGlow.remove();
			});
		});
	});

	after(900, () => {
		const glow = el(
			'polygon',
			{
				points: bbHexPolygonPoints(tx, ty, hr),
				fill: 'rgba(200,122,42,0.22)',
				stroke: '#C87A2A',
				'stroke-width': '1.5',
				opacity: '0'
			},
			svg
		);
		glow.style.animation = 'bb-reveal-flash 0.7s ease-out forwards';
		setTimeout(() => glow.remove(), 800);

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
			const ln = el(
				'line',
				{
					x1: (tx + x1).toFixed(1),
					y1: (ty + y1).toFixed(1),
					x2: (tx + x2).toFixed(1),
					y2: (ty + y2).toFixed(1),
					stroke: '#E8A850',
					'stroke-width': '1.6',
					opacity: '0'
				},
				svg
			);
			ln.style.animation = 'bb-reveal-flash 0.5s ease-out forwards';
			setTimeout(() => ln.remove(), 600);
		}

		after(150, () => {
			const brandG = el('g', { transform: `translate(${tx},${ty})` }, svg);
			const poly = el(
				'polygon',
				{
					points: '0,-14 6,-5 0,14 -6,-5',
					fill: 'rgba(200,122,42,0.15)',
					stroke: '#F0C060',
					'stroke-width': '1.5',
					opacity: '0'
				},
				brandG
			);
			poly.style.animation = 'bb-reveal-flash 1.0s ease-out forwards';
			const core = el('circle', { cx: '0', cy: '0', r: '5', fill: '#F0C060', opacity: '0.6' }, brandG);
			core.style.animation = 'bb-bronze-pulse 0.8s ease-in-out 3 forwards';
			const outer = el(
				'polygon',
				{
					points: '0,-20 6,-8 20,-8 10,0 14,14 0,6 -14,14 -10,0 -20,-8 -6,-8',
					fill: 'none',
					stroke: '#E8A850',
					'stroke-width': '1',
					opacity: '0'
				},
				brandG
			);
			outer.style.animation = 'bb-reveal-flash 0.8s ease-out 0.2s forwards';
			after(2000, () => brandG.remove());
		});

		bbAnimFloatText(svg, tx, ty, 'MARKED!', '#E8A850', 250);
	});

	after(1400, () => {
		bbAnimBronzeRingRaf(svg, tx, ty, '#E8A850', 4, 30, 600);
		bbAnimBronzeRingRaf(svg, tx, ty, '#F0C060', 3, 18, 500, 100);
		bbAnimFloatText(svg, tx, ty, 'SIGHTED!', '#F0C060', 200);
	});
}

function attack(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;
	after(0, () => {
		const focus = el(
			'circle',
			{
				cx: unit.x.toFixed(1),
				cy: unit.y.toFixed(1),
				r: '10',
				fill: 'none',
				stroke: '#E8A850',
				'stroke-width': '1.5',
				opacity: '0'
			},
			svg
		);
		focus.style.animation = 'bb-reveal-flash 0.3s ease-out forwards';
		setTimeout(() => focus.remove(), 350);
		const core = el(
			'circle',
			{ cx: unit.x.toFixed(1), cy: unit.y.toFixed(1), r: '5', fill: '#F0C060', opacity: '0' },
			svg
		);
		core.style.animation = 'bb-cannon-charge 0.35s ease-out forwards';
		setTimeout(() => core.remove(), 400);
	});
	after(320, () => {
		bbFireBronzeBolt(svg, unit.x, unit.y, target.x, target.y, 0, () => {
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#E8A850', 4, 36, 480);
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#F0C060', 3, 20, 380, 60);
			bbAnimSparks(svg, target.x, target.y, '#E8A850', 10, 0);
			bbAnimSparks(svg, target.x, target.y, '#5A9A70', 5, 50);
			after(90, () => {
				const uliG = el('g', { transform: `translate(${target.x},${target.y})` }, svg);
				const uli = el(
					'polygon',
					{
						points: '0,-11 5,-3 0,11 -5,-3',
						fill: 'none',
						stroke: '#F0C060',
						'stroke-width': '1.2',
						opacity: '0'
					},
					uliG
				);
				uli.style.animation = 'bb-reveal-flash 0.7s ease-out forwards';
				setTimeout(() => uliG.remove(), 800);
			});
			bbAnimFloatText(svg, target.x, target.y, 'SEARED!', '#F0C060', 120);
		});
	});
}

function defend(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;

	let shG: SVGGElement | null = null;
	const dismissShield = () => {
		const g = shG;
		if (!g) return;
		shG = null;
		g.style.transition = 'opacity 0.4s ease-out';
		g.style.opacity = '0';
		setTimeout(() => g.remove(), 420);
	};

	after(0, () => {
		shG = el('g', { transform: `translate(${unit.x},${unit.y})` }, svg);
		const e0 = el(
			'ellipse',
			{
				cx: '0',
				cy: '0',
				rx: '30',
				ry: '24',
				fill: 'rgba(200,122,42,0.06)',
				stroke: '#C87A2A',
				'stroke-width': '2',
				opacity: '0'
			},
			shG
		);
		const e1 = el(
			'ellipse',
			{
				cx: '0',
				cy: '0',
				rx: '20',
				ry: '16',
				fill: 'none',
				stroke: '#E8A850',
				'stroke-width': '1.2',
				opacity: '0'
			},
			shG
		);
		const eye = el('circle', { cx: '0', cy: '0', r: '6', fill: '#F0C060', opacity: '0' }, shG);
		requestAnimationFrame(() => {
			e0.style.transition = 'opacity 0.45s ease-out';
			e1.style.transition = 'opacity 0.5s ease-out 0.08s';
			eye.style.transition = 'opacity 0.35s ease-out 0.12s';
			e0.style.opacity = '1';
			e1.style.opacity = '1';
			eye.style.opacity = '0.4';
			eye.style.animation = 'bb-bell-glow 0.8s ease-in-out 3 forwards';
		});
	});

	after(550, () => {
		bbFireBronzeBolt(svg, target.x, target.y, unit.x, unit.y, 0, () => {
			dismissShield();
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#E8A850', 5, 38, 500);
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#5A9A70', 4, 26, 420, 60);
			bbAnimSparks(svg, unit.x, unit.y, '#E8A850', 12, 0);
			bbAnimSparks(svg, unit.x, unit.y, '#5A9A70', 6, 50);
			bbAnimFloatText(svg, unit.x, unit.y, 'REFRACTED!', '#5A9A70', 80);
		});
	});
}

function reaction(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;
	runReactionEnemyApproachGlide(ctx);
	const triggerCx = target.x;
	const triggerCy = target.y;
	const unitCx = unit.x;
	const unitCy = unit.y;

	after(0, () => {
		const eyeFlash = el(
			'circle',
			{ cx: unitCx.toFixed(1), cy: unitCy.toFixed(1), r: '12', fill: '#F0C060', opacity: '0' },
			svg
		);
		eyeFlash.style.animation = 'bb-muzzle-flash 0.25s ease-out forwards';
		setTimeout(() => eyeFlash.remove(), 300);
		const eyeRing = el(
			'circle',
			{
				cx: unitCx.toFixed(1),
				cy: unitCy.toFixed(1),
				r: '22',
				fill: 'none',
				stroke: '#E8A850',
				'stroke-width': '2',
				opacity: '0'
			},
			svg
		);
		eyeRing.style.animation = 'bb-reveal-flash 0.3s ease-out forwards';
		setTimeout(() => eyeRing.remove(), 350);
		const angle = Math.atan2(triggerCy - unitCy, triggerCx - unitCx);
		const sx2 = unitCx + Math.cos(angle) * 26;
		const sy2 = unitCy + Math.sin(angle) * 26;
		const sbeam = el(
			'line',
			{
				x1: unitCx.toFixed(1),
				y1: unitCy.toFixed(1),
				x2: sx2.toFixed(1),
				y2: sy2.toFixed(1),
				stroke: '#F0C060',
				'stroke-width': '2',
				'stroke-dasharray': '4 3',
				opacity: '0'
			},
			svg
		);
		sbeam.style.animation = 'bb-reveal-flash 0.45s ease-out forwards';
		setTimeout(() => sbeam.remove(), 500);
	});

	after(REACTION_ENEMY_GLIDE_DONE_MS, () => {
		const dist = Math.hypot(triggerCx - unitCx, triggerCy - unitCy);
		const dur = 160 + dist * 0.5;
		const angDeg = (Math.atan2(triggerCy - unitCy, triggerCx - unitCx) * 180) / Math.PI;
		const mg = el('g', {}, svg);
		el('polygon', { points: '9,0 0,-3 -5,0 0,3', fill: '#F0C060', opacity: '0.95' }, mg);
		el('circle', { cx: '9', cy: '0', r: '2', fill: '#ffffff', opacity: '0.85' }, mg);
		el('ellipse', { cx: '-5', cy: '0', rx: '6', ry: '1.8', fill: '#E8A850', opacity: '0.5' }, mg);
		let st: number | null = null;
		function step(ts: number) {
			if (st === null) st = ts;
			const t = Math.min((ts - st) / dur, 1);
			const px = unitCx + (triggerCx - unitCx) * t;
			const py = unitCy + (triggerCy - unitCy) * t;
			mg.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${angDeg.toFixed(1)})`);
			if (t < 1) requestAnimationFrame(step);
			else {
				mg.remove();
				bbAnimBronzeRingRaf(svg, triggerCx, triggerCy, '#F0C060', 4, 30, 380);
				bbAnimSparks(svg, triggerCx, triggerCy, '#E8A850', 8, 0);
				after(70, () => {
					const brandG = el('g', { transform: `translate(${triggerCx},${triggerCy})` }, svg);
					const b = el(
						'polygon',
						{
							points: '0,-10 5,-2 0,10 -5,-2',
							fill: 'none',
							stroke: '#F0C060',
							'stroke-width': '1',
							opacity: '0'
						},
						brandG
					);
					b.style.animation = 'bb-reveal-flash 0.7s ease-out forwards';
					setTimeout(() => brandG.remove(), 750);
				});
				bbAnimFloatText(svg, triggerCx, triggerCy, 'LOCKED!', '#F0C060', 50);
			}
		}
		requestAnimationFrame(step);
	});
}

export const beninBronzeReconProvider: AnimationProvider = {
	ability,
	attack,
	defend,
	reaction
};
