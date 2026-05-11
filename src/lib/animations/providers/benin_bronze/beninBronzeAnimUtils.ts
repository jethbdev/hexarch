/**
 * Shared SVG helpers for Benin Bronze animation pack (ported from benin-bronze.html).
 */
import type { AnimationSVG } from '$lib/animations/types';
import { el } from '$lib/animations/engine/svgUtils';
import { after } from '$lib/animations/AnimationScheduler';
import { cornersToString, hexCorners } from '$lib/engine/map/HexMath';

export function bbHexPolygonPoints(cx: number, cy: number, hexR: number): string {
	return cornersToString(hexCorners(cx, cy, hexR - 1));
}

export function bbAnimFloatText(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	text: string,
	color = '#C87A2A',
	delay = 0
): void {
	after(delay, () => {
		const g = el('g', { transform: `translate(${cx.toFixed(1)},${cy.toFixed(1)})` }, svg);
		const t = el(
			'text',
			{
				x: '0',
				y: '-10',
				'text-anchor': 'middle',
				fill: color,
				'font-size': '10',
				'font-family': 'Rajdhani,sans-serif',
				'font-weight': '700',
				opacity: '0'
			},
			g
		);
		t.textContent = text;
		t.style.animation = 'bb-float-text 1.2s ease-out forwards';
		setTimeout(() => g.remove(), 1300);
	});
}

export function bbAnimShockwave(svg: AnimationSVG, cx: number, cy: number, color = '#ffffff', delay = 0): void {
	after(delay, () => {
		const ring = el(
			'circle',
			{
				cx: cx.toFixed(1),
				cy: cy.toFixed(1),
				r: '5',
				fill: 'none',
				stroke: color,
				'stroke-width': '2.5',
				opacity: '0.8'
			},
			svg
		);
		ring.style.animation = 'bb-shockwave 0.55s ease-out forwards';
		setTimeout(() => ring.remove(), 650);
	});
}

export function bbAnimSparks(svg: AnimationSVG, cx: number, cy: number, color = '#ffcc44', count = 10, delay = 0): void {
	after(delay, () => {
		for (let i = 0; i < count; i++) {
			const ang = ((Math.PI * 2) / count) * i + (Math.random() - 0.5) * 0.6;
			const dist = 20 + Math.random() * 40;
			const dx = Math.cos(ang) * dist;
			const dy = Math.sin(ang) * dist;
			const spark = el(
				'circle',
				{
					cx: cx.toFixed(1),
					cy: cy.toFixed(1),
					r: (1.5 + Math.random() * 1.5).toFixed(1),
					fill: color,
					opacity: '0.9'
				},
				svg
			);
			spark.style.setProperty('--sx', `${dx}px`);
			spark.style.setProperty('--sy', `${dy}px`);
			spark.style.animation = `bb-spark-fly ${0.3 + Math.random() * 0.3}s ease-out ${Math.random() * 0.1}s forwards`;
			setTimeout(() => spark.remove(), 800);
		}
	});
}

export function bbAnimBronzeRingRaf(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	startR: number,
	endR: number,
	dur: number,
	delay = 0
): void {
	after(delay, () => {
		const ring = el(
			'circle',
			{
				cx: cx.toFixed(1),
				cy: cy.toFixed(1),
				r: String(startR),
				fill: 'none',
				stroke: color,
				'stroke-width': '2',
				opacity: '0.9'
			},
			svg
		);
		let start: number | null = null;
		function step(ts: number) {
			if (start === null) start = ts;
			const t = Math.min((ts - start) / dur, 1);
			const eased = 1 - Math.pow(1 - t, 3);
			ring.setAttribute('r', (startR + eased * (endR - startR)).toFixed(1));
			ring.setAttribute('opacity', ((1 - t) * 0.9).toFixed(3));
			ring.setAttribute('stroke-width', (2 - eased * 1.5).toFixed(2));
			if (t < 1) requestAnimationFrame(step);
			else ring.remove();
		}
		requestAnimationFrame(step);
	});
}

export function bbFireBronzeBolt(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	delay = 0,
	onImpact?: () => void
): void {
	const dist = Math.hypot(tx - sx, ty - sy);
	const dur = 220 + dist * 0.75;
	after(delay, () => {
		const flash = el(
			'circle',
			{ cx: sx.toFixed(1), cy: sy.toFixed(1), r: '5', fill: '#E8A850', opacity: '0' },
			svg
		);
		flash.style.animation = 'bb-muzzle-flash 0.2s ease-out forwards';
		setTimeout(() => flash.remove(), 250);

		const mg = el('g', {}, svg);
		const angle = (Math.atan2(ty - sy, tx - sx) * 180) / Math.PI;
		el('polygon', { points: '9,0 0,-3.5 -5,0 0,3.5', fill: '#E8A850', opacity: '0.95' }, mg);
		el('circle', { cx: '9', cy: '0', r: '2.5', fill: '#F0C060', opacity: '0.9' }, mg);
		el('ellipse', { cx: '-6', cy: '0', rx: '7', ry: '2', fill: '#5A9A70', opacity: '0.5' }, mg);

		let st: number | null = null;
		function boltStep(ts: number) {
			if (st === null) st = ts;
			const t = Math.min((ts - st) / dur, 1);
			const px = sx + (tx - sx) * t;
			const py = sy + (ty - sy) * t;
			mg.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${angle.toFixed(1)})`);
			if (Math.random() < 0.25 && t < 0.9) {
				const tr = el(
					'circle',
					{ cx: px.toFixed(1), cy: py.toFixed(1), r: '1.5', fill: '#C87A2A', opacity: '0.45' },
					svg
				);
				tr.style.animation = 'bb-shell-smoke 0.35s ease-out forwards';
				setTimeout(() => tr.remove(), 400);
			}
			if (t < 1) requestAnimationFrame(boltStep);
			else {
				mg.remove();
				bbAnimBronzeRingRaf(svg, tx, ty, '#E8A850', 4, 36, 400);
				bbAnimSparks(svg, tx, ty, '#C87A2A', 8, 0);
				onImpact?.();
			}
		}
		requestAnimationFrame(boltStep);
	});
}
