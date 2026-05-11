/**
 * animations/engine/htmlProjectiles.ts
 *
 * Projectile and barrage primitives faithfully ported from the HTML
 * reference prototype (`skill-animations_6_.html`). Provides:
 *   - fireTorpedo / fireDroneMissile / fireNavalMissile / fireMissileBasic
 *   - animMuzzleFlashAngle (directional flash + smoke)
 *   - animArcShell (parabolic shell with smoke trail + impact)
 *   - animShellBarrage (sequenced arc shells with float-text labels)
 *   - animCannonCharge (Dreadnought charge + spread naval missiles)
 *
 * All helpers take screen coordinates (SVG user units) and call back into
 * higher-level explosion helpers (`animExplosion`, `animSeaExplosion`) at
 * impact, so providers can compose them without re-implementing burst logic.
 */

import type { AnimationSVG, ScreenPos } from '../types';
import { el } from './svgUtils';
import { after } from '../AnimationScheduler';
import { animExplosion, animSeaExplosion } from './htmlExplosions';

// ─── Muzzle flash at angle ───────────────────────────────────────────────────

/**
 * Draw a directional muzzle flash + smoke ring at the tip of a barrel angled
 * `angleDeg` (0 = right, 90 = down) from (sx, sy). The flash bloom is 18 px
 * along the barrel axis.
 */
export function animMuzzleFlashAngle(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	angleDeg: number,
	color: string = '#ffcc44'
): void {
	const rad = (angleDeg * Math.PI) / 180;
	const bx = sx + Math.cos(rad) * 18;
	const by = sy + Math.sin(rad) * 18;

	const flash = el('circle', { cx: bx, cy: by, r: '5', fill: color, opacity: '0' }, svg);
	flash.style.animation = 'muzzle-flash 0.22s ease-out forwards';
	setTimeout(() => flash.remove(), 280);

	const smoke = el(
		'circle',
		{
			cx: bx,
			cy: by,
			r: '3',
			fill: 'none',
			stroke: color,
			'stroke-width': '1.5',
			opacity: '0.7'
		},
		svg
	);
	smoke.style.animation = 'shell-smoke 0.35s ease-out forwards';
	setTimeout(() => smoke.remove(), 400);
}

// ─── Torpedo ─────────────────────────────────────────────────────────────────

/**
 * Underwater torpedo — fat blunt-nose body with bubble trail.
 * Travels in a straight line from (sx, sy) to (tx, ty).
 */
export function fireTorpedo(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string = '#60a5fa'
): { mg: SVGGElement; dur: number } {
	const dx = tx - sx;
	const dy = ty - sy;
	const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
	const dist = Math.hypot(dx, dy);
	const dur = 350 + dist * 1.1;

	const mg = el('g', { transform: `translate(${sx},${sy}) rotate(${angle})` }, svg);
	el('ellipse', { cx: '6', cy: '0', rx: '10', ry: '4', fill: color, opacity: '0.9' }, mg);
	el('ellipse', { cx: '14', cy: '0', rx: '3', ry: '3', fill: '#ffffff', opacity: '0.6' }, mg);
	el('polygon', { points: '-4,-4 -4,0 -8,0', fill: color, opacity: '0.7' }, mg);
	el('polygon', { points: '-4,4 -4,0 -8,0', fill: color, opacity: '0.7' }, mg);
	for (let i = 0; i < 4; i++) {
		el(
			'circle',
			{
				cx: -8 - i * 6,
				cy: (Math.random() - 0.5) * 4,
				r: '2',
				fill: '#a0d0ff',
				opacity: '0.5'
			},
			mg
		);
	}

	after(30, () => {
		mg.style.transition = `transform ${dur}ms cubic-bezier(0.4,0.6,0.9,1)`;
		mg.style.transform = `translate(${dx}px, ${dy}px) rotate(0deg)`;
	});
	after(dur, () => mg.remove());
	return { mg, dur };
}

// ─── Drone missile ───────────────────────────────────────────────────────────

/**
 * Small fast angular missile fired by drones.
 */
export function fireDroneMissile(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string = '#22ee88'
): { mg: SVGGElement; dur: number } {
	const dx = tx - sx;
	const dy = ty - sy;
	const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
	const dist = Math.hypot(dx, dy);
	const dur = 160 + dist * 0.7;

	const mg = el('g', { transform: `translate(${sx},${sy}) rotate(${angle})` }, svg);
	el('polygon', { points: '8,0 -2,-2 -5,0 -2,2', fill: color, opacity: '0.95' }, mg);
	el(
		'line',
		{
			x1: '-5',
			y1: '0',
			x2: '-14',
			y2: '0',
			stroke: color,
			'stroke-width': '1.5',
			opacity: '0.5'
		},
		mg
	);

	after(20, () => {
		mg.style.transition = `transform ${dur}ms linear`;
		mg.style.transform = `translate(${dx}px, ${dy}px) rotate(0deg)`;
	});
	after(dur, () => mg.remove());
	return { mg, dur };
}

// ─── Naval missile (arc travel with sea-impact) ──────────────────────────────

/**
 * Naval missile — pointed body with exhaust flame and steam trail, travels
 * along a parabolic arc and triggers a sea explosion at the target.
 *
 * @param onImpact Optional callback fired at impact (after `animSeaExplosion`).
 */
export function fireNavalMissile(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string = '#ff3355',
	delay: number = 0,
	onImpact?: () => void
): void {
	const dist = Math.hypot(tx - sx, ty - sy);
	const dur = 320 + dist * 0.65;
	const arcH = Math.min(dist * 0.5, 85);

	after(delay, () => {
		const flash = el('circle', { cx: sx, cy: sy, r: '6', fill: color, opacity: '0' }, svg);
		flash.style.animation = 'muzzle-flash 0.2s ease-out forwards';
		setTimeout(() => flash.remove(), 260);

		const mg = el('g', {}, svg);
		el('polygon', { points: '12,0 2,-3.5 -5,0 2,3.5', fill: color, opacity: '0.95' }, mg);
		el('circle', { cx: '12', cy: '0', r: '2', fill: '#ffffff', opacity: '0.9' }, mg);
		el('polygon', { points: '-5,-4 -5,0 -10,-2', fill: color, opacity: '0.7' }, mg);
		el('polygon', { points: '-5,4 -5,0 -10,2', fill: color, opacity: '0.7' }, mg);
		el('ellipse', { cx: '-8', cy: '0', rx: '7', ry: '2.5', fill: '#ff7722', opacity: '0.8' }, mg);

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

			// Exhaust steam trail
			if (Math.random() < 0.3 && t < 0.85) {
				const sm = el(
					'circle',
					{
						cx: px.toFixed(1),
						cy: py.toFixed(1),
						r: (1.5 + Math.random() * 2).toFixed(1),
						fill: t < 0.4 ? '#ffffff' : '#a0c8e8',
						opacity: '0.45'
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
				animSeaExplosion(svg, tx, ty, color, 1.0);
				onImpact?.();
			}
		};
		requestAnimationFrame(step);
	});
}

// ─── Arc shell (land artillery) ──────────────────────────────────────────────

/**
 * Animate a shell traveling a parabolic arc from (sx, sy) to (tx, ty),
 * leaving a faint dotted reference path and a smoke trail, ending in a
 * full land explosion at the impact point.
 */
export function animArcShell(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	shellColor: string = '#ffcc44',
	burstColor: string = '#ff7722',
	delay: number = 0,
	onImpact?: () => void
): void {
	const dist = Math.hypot(tx - sx, ty - sy);
	const dur = 280 + dist * 0.55;
	const steps = 32;
	const arcHeight = Math.min(dist * 0.55, 90);

	after(delay, () => {
		// Dotted reference arc
		let pathD = `M ${sx} ${sy}`;
		for (let st = 1; st <= steps; st++) {
			const t = st / steps;
			const px = sx + (tx - sx) * t;
			const py = sy + (ty - sy) * t - arcHeight * 4 * t * (1 - t);
			pathD += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
		}
		const arcPath = el(
			'path',
			{
				d: pathD,
				fill: 'none',
				stroke: shellColor,
				'stroke-width': '0.7',
				'stroke-dasharray': '3 5',
				opacity: '0.3'
			},
			svg
		);
		after(dur + 200, () => arcPath.remove());

		// Shell body
		const shellG = el('g', {}, svg);
		el(
			'ellipse',
			{ cx: '0', cy: '0', rx: '7', ry: '3', fill: shellColor, opacity: '0.95' },
			shellG
		);
		el('polygon', { points: '7,0 13,-2 13,2', fill: '#ffffff', opacity: '0.8' }, shellG);
		el('ellipse', { cx: '-9', cy: '0', rx: '6', ry: '2', fill: burstColor, opacity: '0.6' }, shellG);

		let startTime: number | null = null;
		const stepShell = (ts: number) => {
			if (startTime === null) startTime = ts;
			const elapsed = ts - startTime;
			const t = Math.min(elapsed / dur, 1);
			const px = sx + (tx - sx) * t;
			const py = sy + (ty - sy) * t - arcHeight * 4 * t * (1 - t);
			const dt = Math.min(t + 0.02, 1);
			const px2 = sx + (tx - sx) * dt;
			const py2 = sy + (ty - sy) * dt - arcHeight * 4 * dt * (1 - dt);
			const angle = (Math.atan2(py2 - py, px2 - px) * 180) / Math.PI;
			shellG.setAttribute(
				'transform',
				`translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${angle.toFixed(1)})`
			);

			// Smoke trail
			if (Math.random() < 0.25 && t < 0.9) {
				const sm = el(
					'circle',
					{ cx: px, cy: py, r: '2.5', fill: '#887744', opacity: '0.5' },
					svg
				);
				sm.style.animation = 'shell-smoke 0.4s ease-out forwards';
				setTimeout(() => sm.remove(), 450);
			}

			if (t < 1) {
				requestAnimationFrame(stepShell);
			} else {
				shellG.remove();
				arcPath.remove();
				animExplosion(svg, tx, ty, burstColor, 1.0);
				onImpact?.();
			}
		};
		requestAnimationFrame(stepShell);
	});
}

// ─── Shell barrage (sequenced arc shells) ────────────────────────────────────

/**
 * Fire a sequenced barrage of arc shells from (sx, sy) at each of the given
 * target positions, with muzzle flash per shot and damage / CLUSTER! float
 * text on the first / last impact.
 *
 * Used by Artillery's Cluster Strike ability.
 */
export function animShellBarrage(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	targets: ScreenPos[],
	shellColor: string = '#ffcc44',
	burstColor: string = '#ff7722'
): void {
	targets.forEach((target, i) => {
		const fireDelay = i * 160;
		const angle = (Math.atan2(target.y - sy, target.x - sx) * 180) / Math.PI;
		after(fireDelay, () => animMuzzleFlashAngle(svg, sx, sy, angle, shellColor));
		animArcShell(svg, sx, sy, target.x, target.y, shellColor, burstColor, fireDelay + 30, () => {
			if (i === 0) {
				floatTextLocal(
					svg,
					target.x,
					target.y - 14,
					'-' + Math.floor(30 + Math.random() * 20),
					'#ff3355',
					80
				);
			} else if (i === targets.length - 1) {
				floatTextLocal(svg, target.x, target.y - 14, 'CLUSTER!', burstColor, 80);
			}
		});
	});
}

// ─── Cannon charge (Dreadnought) ─────────────────────────────────────────────

/**
 * Dreadnought Apocalypse Cannon: charge buildup at (cx, cy), then unleash
 * a salvo of naval missiles to each target with staggered delays.
 */
export function animCannonCharge(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	targets: ScreenPos[]
): void {
	after(100, () => {
		const charge = el('circle', { cx, cy, r: '5', fill: '#ffcc44', opacity: '0' }, svg);
		charge.style.animation = 'cannon-charge 0.9s ease-in forwards';
		setTimeout(() => charge.remove(), 950);
	});
	after(900, () => {
		targets.forEach((target, i) => {
			fireNavalMissile(svg, cx, cy, target.x, target.y, '#ffcc44', i * 130, () => {
				if (i === 0) {
					floatTextLocal(
						svg,
						target.x,
						target.y - 14,
						'-' + Math.floor(55 + Math.random() * 15),
						'#ff3355',
						80
					);
				}
				if (i === targets.length - 1) {
					floatTextLocal(svg, target.x, target.y - 14, 'APOCALYPSE!', '#ff3355', 100);
				}
			});
		});
	});
}

// ─── Internal float text (no anim- prefix; matches HTML keyframes) ───────────
// Kept here to avoid a circular import between projectile and effect helpers.

function floatTextLocal(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	text: string,
	color: string,
	delay = 0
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
