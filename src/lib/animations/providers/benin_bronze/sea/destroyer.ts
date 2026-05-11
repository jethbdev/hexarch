/**
 * Benin Bronze — Destroyer (Oba's Prow). Sonar reskinned as brass clangour + bronze bolts.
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
	const { svg, unit, aoeHexes = [] } = ctx;
	const hr = ctx.hexRadius ?? 30;
	animAbilityHexStrikeZone(ctx);

	after(0, () => {
		for (let i = 0; i < 2; i++) {
			after(i * 160, () => {
				const prep = el(
					'circle',
					{
						cx: unit.x.toFixed(1),
						cy: unit.y.toFixed(1),
						r: '8',
						fill: 'none',
						stroke: '#C87A2A',
						'stroke-width': '2',
						opacity: '0'
					},
					svg
				);
				prep.style.animation = 'bb-emp-wave 0.45s ease-out forwards';
				setTimeout(() => prep.remove(), 500);
			});
		}
	});

	for (let i = 0; i < 5; i++) {
		bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#C87A2A', 8, 70 + i * 10, 900, 250 + i * 200);
		after(280 + i * 200, () => {
			const vr = el(
				'circle',
				{
					cx: unit.x.toFixed(1),
					cy: unit.y.toFixed(1),
					r: '4',
					fill: 'none',
					stroke: '#5A9A70',
					'stroke-width': '1',
					'stroke-dasharray': '4 4',
					opacity: '0'
				},
				svg
			);
			vr.style.animation = 'bb-bronze-ring 0.8s ease-out forwards';
			setTimeout(() => vr.remove(), 900);
		});
	}

	after(300, () => {
		const sweepG = el('g', { transform: `translate(${unit.x},${unit.y})` }, svg);
		el(
			'line',
			{ x1: '0', y1: '0', x2: '65', y2: '0', stroke: '#E8A850', 'stroke-width': '1.4', opacity: '0.7' },
			sweepG
		);
		el('circle', { cx: '65', cy: '0', r: '4', fill: '#E8A850', opacity: '0.9' }, sweepG);
		el(
			'polygon',
			{
				points: '65,-5 68,-2 65,5 62,-2',
				fill: 'none',
				stroke: '#F0C060',
				'stroke-width': '0.7',
				opacity: '0.8'
			},
			sweepG
		);
		sweepG.style.transformOrigin = '0px 0px';
		sweepG.style.animation = 'bb-scan-spin 1.6s linear forwards';
		after(1650, () => sweepG.remove());
	});

	const revealPts =
		aoeHexes.length > 0
			? aoeHexes.slice(0, 6)
			: [
					{ x: unit.x + hr * 2.6, y: unit.y },
					{ x: unit.x + hr * 3.9, y: unit.y },
					{ x: unit.x + hr * 2.6, y: unit.y - hr * 1.5 },
					{ x: unit.x + hr * 3.9, y: unit.y - hr * 1.5 }
				];

	revealPts.forEach((p, i) => {
		const hx = p.x;
		const hy = p.y;
		after(600 + i * 100, () => {
			const glow = el(
				'polygon',
				{
					points: bbHexPolygonPoints(hx, hy, hr),
					fill: 'rgba(200,122,42,0.2)',
					stroke: '#C87A2A',
					'stroke-width': '1.2',
					opacity: '0'
				},
				svg
			);
			glow.style.animation = 'bb-reveal-flash 0.65s ease-out forwards';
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
						x1: (hx + x1).toFixed(1),
						y1: (hy + y1).toFixed(1),
						x2: (hx + x2).toFixed(1),
						y2: (hy + y2).toFixed(1),
						stroke: '#E8A850',
						'stroke-width': '1.5',
						opacity: '0'
					},
					svg
				);
				ln.style.animation = 'bb-reveal-flash 0.5s ease-out forwards';
				setTimeout(() => ln.remove(), 700);
			}

			after(100, () => {
				const uliG = el('g', { transform: `translate(${hx},${hy})` }, svg);
				const poly = el(
					'polygon',
					{
						points: '0,-6 4,-2 0,6 -4,-2',
						fill: 'none',
						stroke: '#E8A850',
						'stroke-width': '0.7',
						opacity: '0'
					},
					uliG
				);
				poly.style.animation = 'bb-reveal-flash 0.7s ease-out forwards';
				setTimeout(() => uliG.remove(), 900);
			});

			if (i === 0) bbAnimFloatText(svg, hx, hy, 'DETECTED', '#C87A2A', 200);
		});
	});

	after(1400, () => {
		bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#E8A850', 12, 80, 1200);
		bbAnimFloatText(svg, unit.x, unit.y, 'CLANGED!', '#E8A850', 200);
	});
}

function attack(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;
	after(0, () => {
		const charge = el(
			'circle',
			{ cx: unit.x.toFixed(1), cy: unit.y.toFixed(1), r: '5', fill: '#E8A850', opacity: '0' },
			svg
		);
		charge.style.animation = 'bb-cannon-charge 0.4s ease-out forwards';
		setTimeout(() => charge.remove(), 450);
		const shimmer = el(
			'line',
			{
				x1: (unit.x - 20).toFixed(1),
				y1: unit.y.toFixed(1),
				x2: (unit.x + 20).toFixed(1),
				y2: unit.y.toFixed(1),
				stroke: '#D4880A',
				'stroke-width': '3',
				opacity: '0'
			},
			svg
		);
		shimmer.style.animation = 'bb-reveal-flash 0.3s ease-out forwards';
		setTimeout(() => shimmer.remove(), 400);
	});
	after(350, () => {
		bbFireBronzeBolt(svg, unit.x, unit.y, target.x, target.y, 0, () => {
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#C87A2A', 5, 40, 500);
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#E8A850', 3, 24, 400, 80);
			bbAnimSparks(svg, target.x, target.y, '#E8A850', 10, 0);
			bbAnimSparks(svg, target.x, target.y, '#5A9A70', 6, 60);
			after(100, () => {
				const uliG = el('g', { transform: `translate(${target.x},${target.y})` }, svg);
				const poly = el(
					'polygon',
					{
						points: '0,-12 6,-4 0,12 -6,-4',
						fill: 'none',
						stroke: '#F0C060',
						'stroke-width': '1.4',
						opacity: '0'
					},
					uliG
				);
				poly.style.animation = 'bb-reveal-flash 0.9s ease-out forwards';
				setTimeout(() => uliG.remove(), 1000);
			});
			bbAnimFloatText(svg, target.x, target.y, 'BRANDED!', '#E8A850', 150);
		});
	});
}

function defend(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;

	let shieldG: SVGGElement | null = null;
	const dismissShield = () => {
		const g = shieldG;
		if (!g) return;
		shieldG = null;
		g.style.transition = 'opacity 0.4s ease-out';
		g.style.opacity = '0';
		setTimeout(() => g.remove(), 420);
	};

	after(0, () => {
		shieldG = el('g', { transform: `translate(${unit.x},${unit.y})` }, svg);
		const c0 = el(
			'circle',
			{
				cx: '0',
				cy: '0',
				r: '26',
				fill: 'rgba(200,122,42,0.08)',
				stroke: '#C87A2A',
				'stroke-width': '2',
				opacity: '0'
			},
			shieldG
		);
		const poly = el(
			'polygon',
			{
				points: '0,-24 6,-10 20,-10 10,-2 14,12 0,4 -14,12 -10,-2 -20,-10 -6,-10',
				fill: 'rgba(200,122,42,0.12)',
				stroke: '#E8A850',
				'stroke-width': '1.3',
				opacity: '0'
			},
			shieldG
		);
		const core = el('circle', { cx: '0', cy: '0', r: '5', fill: '#5A9A70', opacity: '0' }, shieldG);
		requestAnimationFrame(() => {
			c0.style.transition = 'opacity 0.45s ease-out';
			poly.style.transition = 'opacity 0.5s ease-out 0.08s';
			core.style.transition = 'opacity 0.35s ease-out 0.12s';
			c0.style.opacity = '0.95';
			poly.style.opacity = '1';
			core.style.opacity = '0.6';
		});
	});

	after(500, () => {
		bbFireBronzeBolt(svg, target.x, target.y, unit.x, unit.y, 0, () => {
			dismissShield();
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#E8A850', 6, 44, 450);
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#C87A2A', 4, 32, 380, 80);
			bbAnimSparks(svg, unit.x, unit.y, '#E8A850', 12, 0);
			bbAnimSparks(svg, unit.x, unit.y, '#5A9A70', 6, 60);
			after(60, () => {
				const crackFlash = el(
					'circle',
					{
						cx: unit.x.toFixed(1),
						cy: unit.y.toFixed(1),
						r: '28',
						fill: 'none',
						stroke: '#F0C060',
						'stroke-width': '2.5',
						opacity: '0'
					},
					svg
				);
				crackFlash.style.animation = 'bb-reveal-flash 0.4s ease-out forwards';
				setTimeout(() => crackFlash.remove(), 450);
			});
			bbAnimFloatText(svg, unit.x, unit.y, 'DEFLECTED!', '#E8A850', 100);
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
		const alertFlash = el(
			'circle',
			{
				cx: unitCx.toFixed(1),
				cy: unitCy.toFixed(1),
				r: '16',
				fill: 'none',
				stroke: '#E8A850',
				'stroke-width': '2.5',
				opacity: '0'
			},
			svg
		);
		alertFlash.style.animation = 'bb-reveal-flash 0.35s ease-out forwards';
		setTimeout(() => alertFlash.remove(), 400);
		const alertFlash2 = el(
			'circle',
			{
				cx: unitCx.toFixed(1),
				cy: unitCy.toFixed(1),
				r: '24',
				fill: 'none',
				stroke: '#C87A2A',
				'stroke-width': '1.5',
				opacity: '0'
			},
			svg
		);
		alertFlash2.style.animation = 'bb-reveal-flash 0.35s ease-out 0.05s forwards';
		setTimeout(() => alertFlash2.remove(), 400);
		const angle = Math.atan2(triggerCy - unitCy, triggerCx - unitCx);
		const ix = unitCx + Math.cos(angle) * 30;
		const iy = unitCy + Math.sin(angle) * 30;
		const alert = el(
			'line',
			{
				x1: unitCx.toFixed(1),
				y1: unitCy.toFixed(1),
				x2: ix.toFixed(1),
				y2: iy.toFixed(1),
				stroke: '#D4880A',
				'stroke-width': '2',
				'stroke-dasharray': '4 3',
				opacity: '0'
			},
			svg
		);
		alert.style.animation = 'bb-reveal-flash 0.5s ease-out forwards';
		setTimeout(() => alert.remove(), 550);
	});

	after(REACTION_ENEMY_GLIDE_DONE_MS, () => {
		const dist = Math.hypot(triggerCx - unitCx, triggerCy - unitCy);
		const dur = 180 + dist * 0.55;
		const angDeg = (Math.atan2(triggerCy - unitCy, triggerCx - unitCx) * 180) / Math.PI;
		const mg = el('g', {}, svg);
		el('polygon', { points: '9,0 0,-3 -5,0 0,3', fill: '#F0C060', opacity: '0.95' }, mg);
		el('circle', { cx: '9', cy: '0', r: '2', fill: '#ffffff', opacity: '0.9' }, mg);
		el('ellipse', { cx: '-5', cy: '0', rx: '6', ry: '1.8', fill: '#D4880A', opacity: '0.6' }, mg);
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
				bbAnimBronzeRingRaf(svg, triggerCx, triggerCy, '#E8A850', 4, 32, 380);
				bbAnimSparks(svg, triggerCx, triggerCy, '#C87A2A', 8, 0);
				after(80, () => {
					const uliG = el('g', { transform: `translate(${triggerCx},${triggerCy})` }, svg);
					const p = el(
						'polygon',
						{
							points: '0,-10 4,-3 0,10 -4,-3',
							fill: 'none',
							stroke: '#F0C060',
							'stroke-width': '1.2',
							opacity: '0'
						},
						uliG
					);
					p.style.animation = 'bb-reveal-flash 0.7s ease-out forwards';
					setTimeout(() => uliG.remove(), 800);
				});
				bbAnimFloatText(svg, triggerCx, triggerCy, 'REACTION!', '#E8A850', 60);
			}
		}
		requestAnimationFrame(step);
	});
}

export const beninBronzeDestroyerProvider: AnimationProvider = {
	ability,
	attack,
	defend,
	reaction
};
