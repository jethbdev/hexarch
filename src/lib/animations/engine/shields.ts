import type { AnimationSVG } from '../types';
import { el, removeAfter, circle, floatText } from './svgUtils';
import { after } from '../AnimationScheduler';
import { hexCorners, cornersToString } from '$lib/engine/map/HexMath';

/**
 * Shield ring materializing around a unit.
 * Returns references to the polygon and circle so animShieldAbsorb can animate them.
 */
export function animShieldRing(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): { shieldPoly: SVGPolygonElement; shieldCircle: SVGCircleElement } {
	// Compute hex polygon corners
	const corners = hexCorners(cx, cy, 24);
	const pointsStr = cornersToString(corners);

	// Hex-shaped shield polygon
	const shieldPoly = el(
		'polygon',
		{
			points: pointsStr,
			fill: 'none',
			stroke: color,
			'stroke-width': 2,
			opacity: 0,
			style: 'pointer-events:none; transition: opacity 0.4s ease-out, stroke-width 0.15s ease-out;'
		},
		svg
	);

	// Inner protective circle
	const shieldCircle = circle(svg, cx, cy, 20, {
		fill: 'none',
		stroke: color,
		'stroke-width': 1.5,
		opacity: 0,
		style: 'pointer-events:none; transition: opacity 0.4s ease-out, stroke-width 0.15s ease-out;'
	});

	// Fade in after the specified delay
	after(delayMs, () => {
		shieldPoly.style.opacity = '0.85';
		shieldCircle.style.opacity = '0.55';
	});

	// Float "SHIELD!" label above the unit
	floatText(svg, cx, cy - 36, 'SHIELD!', color, delayMs + 150);

	// Safety-net removal — animShieldAbsorb will handle early removal if it fires
	removeAfter(shieldPoly, delayMs + 2200);
	removeAfter(shieldCircle, delayMs + 2200);

	return { shieldPoly, shieldCircle };
}

/** Incoming shot absorbed by shield — ripple + reduced damage text */
export function animShieldAbsorb(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	shieldPoly: SVGPolygonElement,
	shieldCircle: SVGCircleElement,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		// ── Flash the shield ring brighter ──────────────────────────────
		shieldPoly.setAttribute('stroke-width', '4.5');
		shieldPoly.style.opacity = '1';
		shieldCircle.setAttribute('stroke-width', '3');
		shieldCircle.style.opacity = '0.85';

		// Revert stroke-width after brief flash
		after(140, () => {
			shieldPoly.setAttribute('stroke-width', '2');
			shieldCircle.setAttribute('stroke-width', '1.5');
		});

		// ── Shockwave circle expanding outward ─────────────────────────
		const shockwave = circle(svg, cx, cy, 8, {
			fill: 'none',
			stroke: color,
			'stroke-width': 2,
			opacity: '0.8',
			style: 'pointer-events:none; animation: anim-shield-absorb 0.5s ease-out forwards;'
		});
		removeAfter(shockwave, 600);

		// ── Secondary ripple ring ───────────────────────────────────────
		const ripple = circle(svg, cx, cy, 4, {
			fill: 'none',
			stroke: color,
			'stroke-width': 1,
			opacity: '0.5',
			style: 'pointer-events:none; animation: anim-shield-absorb 0.6s 0.1s ease-out forwards;'
		});
		removeAfter(ripple, 700);

		// ── Float "REDUCED!" damage text ───────────────────────────────
		floatText(svg, cx, cy - 44, 'REDUCED!', '#ffcc44', 80);

		// ── Fade out shield elements ───────────────────────────────────
		after(300, () => {
			shieldPoly.style.opacity = '0';
			shieldCircle.style.opacity = '0';
		});

		// ── Remove shield elements after fade completes ────────────────
		removeAfter(shieldPoly, 600);
		removeAfter(shieldCircle, 600);
	});
}
