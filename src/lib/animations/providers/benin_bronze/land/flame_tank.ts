/**
 * Benin Bronze — Flame Tank (Cauldron Walker). Napalm burst reskinned per benin-bronze.html.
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
	bbAnimShockwave,
	bbAnimSparks,
	bbFireBronzeBolt
} from '../beninBronzeAnimUtils';

const ADJ_OFFSETS: [number, number][] = [
	[Math.sqrt(3), 0],
	[Math.sqrt(3) / 2, 1.5],
	[-Math.sqrt(3) / 2, 1.5],
	[-Math.sqrt(3), 0],
	[-Math.sqrt(3) / 2, -1.5],
	[Math.sqrt(3) / 2, -1.5]
];

function ability(ctx: AnimationContext): void {
	const { svg, unit, aoeHexes = [], hexRadius = 30 } = ctx;
	const hr = hexRadius;
	const splash = aoeHexes.length > 0 ? aoeHexes : undefined;
	animAbilityHexStrikeZone(ctx, { strikeCells: splash ? [unit, ...splash] : [unit] });

	const ux = unit.x;
	const uy = unit.y;

	for (let i = 0; i < 4; i++) {
		after(i * 70, () => {
			const wave = el(
				'circle',
				{
					cx: ux.toFixed(1),
					cy: uy.toFixed(1),
					r: '7',
					fill: 'none',
					stroke: '#C87A2A',
					'stroke-width': '1.8',
					opacity: '0'
				},
				svg
			);
			wave.style.animation = 'bb-emp-wave 0.5s ease-out forwards';
			setTimeout(() => wave.remove(), 550);
		});
	}

	after(180, () => {
		const flash = el(
			'circle',
			{ cx: ux.toFixed(1), cy: uy.toFixed(1), r: '5', fill: '#ffffff', opacity: '0' },
			svg
		);
		flash.style.animation = 'bb-muzzle-flash 0.2s ease-out forwards';
		setTimeout(() => flash.remove(), 250);
		const bloom = el(
			'circle',
			{ cx: ux.toFixed(1), cy: uy.toFixed(1), r: '10', fill: '#D4880A', opacity: '0' },
			svg
		);
		bloom.style.animation = 'bb-cannon-charge 0.4s ease-out forwards';
		setTimeout(() => bloom.remove(), 450);
		bbAnimShockwave(svg, ux, uy, '#C87A2A', 0);
		bbAnimShockwave(svg, ux, uy, '#E8A850', 80);
	});

	const hexAngles = [0, 60, 120, 180, 240, 300];
	const streamColors = ['#D4880A', '#C87A2A', '#E8A850', '#D4880A', '#C87A2A', '#E8A850'];

	hexAngles.forEach((baseAngle, i) => {
		const streamDelay = 220 + i * 50;
		const col = streamColors[i];
		const rad = (baseAngle * Math.PI) / 180;
		for (let step = 0; step < 5; step++) {
			after(streamDelay + step * 40, () => {
				const progress = (step + 1) / 5;
				const ex = ux + Math.cos(rad) * 46 * progress;
				const ey = uy + Math.sin(rad) * 40 * progress;
				const blob = el(
					'circle',
					{
						cx: ux.toFixed(1),
						cy: uy.toFixed(1),
						r: (4 + step * 1.2).toFixed(1),
						fill: step < 2 ? '#E8A850' : col,
						opacity: '0.9'
					},
					svg
				);
				let st: number | null = null;
				const dur = 130 + step * 18;
				function travel(ts: number) {
					if (st === null) st = ts;
					const t = Math.min((ts - st) / dur, 1);
					const ease = 1 - Math.pow(1 - t, 2);
					blob.setAttribute('cx', (ux + (ex - ux) * ease).toFixed(1));
					blob.setAttribute('cy', (uy + (ey - uy) * ease).toFixed(1));
					blob.style.opacity = (0.9 * (1 - t * 0.6)).toFixed(2);
					if (t < 1) requestAnimationFrame(travel);
					else blob.remove();
				}
				requestAnimationFrame(travel);
			});
		}
		after(streamDelay + 80, () => {
			const ex = ux + Math.cos(rad) * 46;
			const ey = uy + Math.sin(rad) * 40;
			const tongue = el(
				'path',
				{
					d: `M ${ux} ${uy} L ${ex.toFixed(1)} ${ey.toFixed(1)}`,
					fill: 'none',
					stroke: col,
					'stroke-width': (4 + Math.random() * 2).toFixed(1),
					'stroke-linecap': 'round',
					opacity: '0'
				},
				svg
			);
			let st2: number | null = null;
			const dur2 = 380;
			function tf(ts: number) {
				if (st2 === null) st2 = ts;
				const t = Math.min((ts - st2) / dur2, 1);
				tongue.style.opacity = (t < 0.25 ? t / 0.25 : 1 - ((t - 0.25) / 0.75) * 0.88).toFixed(2);
				if (t < 1) requestAnimationFrame(tf);
				else tongue.remove();
			}
			requestAnimationFrame(tf);
		});
	});

	const poolCenters =
		splash && splash.length > 0
			? splash.map((h) => ({ x: h.x, y: h.y }))
			: ADJ_OFFSETS.map(([dx, dy]) => ({
					x: ux + dx * hr,
					y: uy + dy * hr * 0.577
				}));

	poolCenters.forEach((p, i) => {
		const px = p.x;
		const py = p.y;
		const poolDelay = 380 + i * 60;
		after(poolDelay, () => {
			const pool = el(
				'ellipse',
				{ cx: px.toFixed(1), cy: py.toFixed(1), rx: '4', ry: '2', fill: '#D4880A', opacity: '0' },
				svg
			);
			pool.style.animation = `bb-napalm-pool 0.85s ease-out ${i * 0.05}s forwards`;
			setTimeout(() => pool.remove(), 1100);

			const scorch = el(
				'ellipse',
				{
					cx: px.toFixed(1),
					cy: py.toFixed(1),
					rx: '18',
					ry: '10',
					fill: 'rgba(200,122,42,0.18)',
					opacity: '0'
				},
				svg
			);
			after(80, () => {
				scorch.style.transition = 'opacity 0.3s';
				scorch.style.opacity = '1';
			});
			after(1100, () => {
				scorch.style.transition = 'opacity 0.6s';
				scorch.style.opacity = '0';
				after(600, () => scorch.remove());
			});

			after(120, () => {
				const uliG = el('g', { transform: `translate(${px.toFixed(1)},${py.toFixed(1)})` }, svg);
				const uliPoly = el(
					'polygon',
					{
						points: '0,-8 4,-2 0,8 -4,-2',
						fill: 'none',
						stroke: '#E8A850',
						'stroke-width': '0.8',
						opacity: '0'
					},
					uliG
				);
				uliPoly.style.animation = 'bb-reveal-flash 0.8s ease-out forwards';
				setTimeout(() => uliG.remove(), 900);
			});

			for (let f = 0; f < 3; f++) {
				after(f * 100, () => {
					const flameH = 8 + Math.random() * 10;
					const fx = px + (Math.random() - 0.5) * 10;
					const flame = el(
						'line',
						{
							x1: fx.toFixed(1),
							y1: py.toFixed(1),
							x2: fx.toFixed(1),
							y2: (py - flameH).toFixed(1),
							stroke: f % 2 === 0 ? '#D4880A' : '#E8A850',
							'stroke-width': (2 + Math.random() * 2).toFixed(1),
							'stroke-linecap': 'round',
							opacity: '0'
						},
						svg
					);
					let fs: number | null = null;
					const fd = 360 + Math.random() * 200;
					function flicker(ts: number) {
						if (fs === null) fs = ts;
						const t = Math.min((ts - fs) / fd, 1);
						flame.style.opacity = (
							(t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8) *
							(0.7 + Math.sin(ts * 0.02) * 0.3)
						).toFixed(2);
						if (t < 1) requestAnimationFrame(flicker);
						else flame.remove();
					}
					requestAnimationFrame(flicker);
				});
			}

			if (i % 2 === 0) bbAnimFloatText(svg, px, py - 14, '-55', '#ff3355', 150);
		});
	});

	after(250, () => {
		for (let e = 0; e < 12; e++) {
			after(e * 40, () => {
				const ang = Math.random() * Math.PI * 2;
				const dist = 10 + Math.random() * 50;
				const driftX = `${(Math.cos(ang) * dist).toFixed(1)}px`;
				const driftY = `${(Math.sin(ang) * dist - Math.random() * 20).toFixed(1)}px`;
				const ember = el(
					'circle',
					{
						cx: ux.toFixed(1),
						cy: uy.toFixed(1),
						r: (1.2 + Math.random() * 2.2).toFixed(1),
						fill: Math.random() > 0.4 ? '#E8A850' : '#D4880A',
						opacity: '0.95'
					},
					svg
				);
				ember.style.setProperty('--sx', driftX);
				ember.style.setProperty('--sy', driftY);
				ember.style.animation = `bb-spark-fly ${0.4 + Math.random() * 0.5}s ease-out forwards`;
				setTimeout(() => ember.remove(), 900);
			});
		}
	});

	after(200, () => bbAnimFloatText(svg, ux, uy, 'MOLTEN!', '#D4880A', 0));
	after(800, () => bbAnimFloatText(svg, ux, uy, 'SCORCH!', '#E8A850', 0));
}

function attack(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;
	after(0, () => {
		const ch = el(
			'circle',
			{ cx: unit.x.toFixed(1), cy: unit.y.toFixed(1), r: '8', fill: '#D4880A', opacity: '0' },
			svg
		);
		ch.style.animation = 'bb-cannon-charge 0.45s ease-out forwards';
		setTimeout(() => ch.remove(), 500);
		const ch2 = el(
			'circle',
			{ cx: unit.x.toFixed(1), cy: unit.y.toFixed(1), r: '5', fill: '#ffffff', opacity: '0' },
			svg
		);
		ch2.style.animation = 'bb-muzzle-flash 0.25s ease-out 0.1s forwards';
		setTimeout(() => ch2.remove(), 400);
	});
	after(400, () => {
		bbFireBronzeBolt(svg, unit.x, unit.y, target.x, target.y, 0, () => {
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#D4880A', 5, 38, 500);
			bbAnimBronzeRingRaf(svg, target.x, target.y, '#E8A850', 3, 22, 400, 70);
			bbAnimSparks(svg, target.x, target.y, '#D4880A', 10, 0);
			bbAnimSparks(svg, target.x, target.y, '#E8A850', 6, 50);
			after(100, () => {
				const pool = el(
					'ellipse',
					{
						cx: target.x.toFixed(1),
						cy: target.y.toFixed(1),
						rx: '4',
						ry: '2',
						fill: '#D4880A',
						opacity: '0'
					},
					svg
				);
				pool.style.animation = 'bb-napalm-pool 0.7s ease-out forwards';
				after(500, () => {
					pool.style.transition = 'opacity 0.4s';
					pool.style.opacity = '0';
					after(400, () => pool.remove());
				});
			});
			bbAnimFloatText(svg, target.x, target.y, 'SCALDED!', '#D4880A', 100);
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
		const c0 = el(
			'circle',
			{
				cx: '0',
				cy: '0',
				r: '24',
				fill: 'rgba(200,122,42,0.06)',
				stroke: '#C87A2A',
				'stroke-width': '2.5',
				opacity: '0'
			},
			shG
		);
		const c1 = el(
			'circle',
			{
				cx: '0',
				cy: '0',
				r: '18',
				fill: 'rgba(200,122,42,0.05)',
				stroke: '#D4880A',
				'stroke-width': '1.5',
				opacity: '0'
			},
			shG
		);
		const c2 = el(
			'circle',
			{
				cx: '0',
				cy: '0',
				r: '10',
				fill: 'rgba(200,122,42,0.08)',
				stroke: '#E8A850',
				'stroke-width': '1',
				opacity: '0'
			},
			shG
		);
		requestAnimationFrame(() => {
			[c0, c1, c2].forEach((c, j) => {
				c.style.transition = `opacity 0.45s ease-out ${j * 70}ms`;
				c.style.opacity = '1';
			});
		});
	});

	after(600, () => {
		bbFireBronzeBolt(svg, target.x, target.y, unit.x, unit.y, 0, () => {
			dismissShield();
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#E8A850', 6, 42, 500);
			bbAnimBronzeRingRaf(svg, unit.x, unit.y, '#5A9A70', 4, 28, 400, 60);
			bbAnimSparks(svg, unit.x, unit.y, '#E8A850', 14, 0);
			bbAnimSparks(svg, unit.x, unit.y, '#C87A2A', 8, 40);
			for (let s = 0; s < 4; s++) {
				after(s * 50, () => {
					const shard = el(
						'line',
						{
							x1: unit.x.toFixed(1),
							y1: unit.y.toFixed(1),
							x2: (unit.x + (Math.random() - 0.5) * 40).toFixed(1),
							y2: (unit.y + (Math.random() - 0.5) * 40).toFixed(1),
							stroke: '#E8A850',
							'stroke-width': '1.2',
							opacity: '0'
						},
						svg
					);
					shard.style.animation = 'bb-reveal-flash 0.4s ease-out forwards';
					setTimeout(() => shard.remove(), 450);
				});
			}
			bbAnimFloatText(svg, unit.x, unit.y, 'HELD!', '#E8A850', 80);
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

	for (let i = 0; i < 3; i++) {
		after(250 + i * 80, () => {
			const pulse = el(
				'circle',
				{
					cx: unitCx.toFixed(1),
					cy: unitCy.toFixed(1),
					r: '10',
					fill: 'none',
					stroke: '#D4880A',
					'stroke-width': '2',
					opacity: '0'
				},
				svg
			);
			pulse.style.animation = 'bb-emp-wave 0.35s ease-out forwards';
			setTimeout(() => pulse.remove(), 400);
		});
	}

	after(REACTION_ENEMY_GLIDE_DONE_MS, () => {
		const dist = Math.hypot(triggerCx - unitCx, triggerCy - unitCy);
		const dur = 160 + dist * 0.5;
		const angle = (Math.atan2(triggerCy - unitCy, triggerCx - unitCx) * 180) / Math.PI;
		const mg = el('g', {}, svg);
		el('polygon', { points: '9,0 0,-3 -5,0 0,3', fill: '#D4880A', opacity: '0.95' }, mg);
		el('circle', { cx: '9', cy: '0', r: '2.5', fill: '#F0C060', opacity: '0.9' }, mg);
		el('ellipse', { cx: '-5', cy: '0', rx: '6', ry: '2', fill: '#E8A850', opacity: '0.5' }, mg);
		let st: number | null = null;
		function step(ts: number) {
			if (st === null) st = ts;
			const t = Math.min((ts - st) / dur, 1);
			const px = unitCx + (triggerCx - unitCx) * t;
			const py = unitCy + (triggerCy - unitCy) * t;
			mg.setAttribute(
				'transform',
				`translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${angle.toFixed(1)})`
			);
			if (t < 1) requestAnimationFrame(step);
			else {
				mg.remove();
				bbAnimBronzeRingRaf(svg, triggerCx, triggerCy, '#D4880A', 4, 30, 380);
				bbAnimSparks(svg, triggerCx, triggerCy, '#E8A850', 8, 0);
				after(60, () => {
					const pool = el(
						'ellipse',
						{
							cx: triggerCx.toFixed(1),
							cy: triggerCy.toFixed(1),
							rx: '3',
							ry: '2',
							fill: '#D4880A',
							opacity: '0'
						},
						svg
					);
					pool.style.animation = 'bb-napalm-pool 0.5s ease-out forwards';
					after(400, () => {
						pool.style.opacity = '0';
						after(200, () => pool.remove());
					});
				});
				bbAnimFloatText(svg, triggerCx, triggerCy, 'SCORCHED!', '#D4880A', 50);
			}
		}
		requestAnimationFrame(step);
	});
}

export const beninBronzeFlameTankProvider: AnimationProvider = {
	ability,
	attack,
	defend,
	reaction
};
