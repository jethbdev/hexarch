import type { AnimationSVG } from '../types';
import { el, removeAfter, circle, floatText, animateRaf } from './svgUtils';
import { after } from '../AnimationScheduler';
import { animRipple, animSplash } from './water';

/**
 * Submarine dive — unit sinks with JS rAF translate, water effects.
 * NOTE: unitG is the SVG <g> element of the unit from UnitLayer.
 * For now, since we can't directly access the unit's DOM element from
 * the animation layer, we simulate the dive visually by:
 * 1. Creating water effects at the unit's position
 * 2. Showing a shrinking circle that represents the submerging unit
 * 3. Floating "SUBMERGED" text
 */
export function animDive(
	svg: AnimationSVG,
	unitG: SVGGElement | null,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		// ── Shrinking circle representing the submerging unit ──────────
		const diveCircle = circle(svg, cx, cy, 16, {
			fill: color,
			opacity: '0.9',
			style: 'pointer-events:none;'
		});
		removeAfter(diveCircle, 1500);

		// Animate shrink + fade using requestAnimationFrame
		animateRaf(500, (progress) => {
			const radius = 16 - 12 * progress; // 16 → 4
			const opacity = 0.9 - 0.8 * progress; // 0.9 → 0.1
			diveCircle.setAttribute('r', String(radius));
			diveCircle.setAttribute('opacity', String(opacity));
		});

		// ── Water effects ──────────────────────────────────────────────
		animRipple(svg, cx, cy, color, 0);
		animSplash(svg, cx, cy, color, 0);

		// ── Scatter "?" question marks around the dive point ──────────
		const questionOffsets = [
			{ dx: -14, dy: -18 },
			{ dx: 12, dy: -22 },
			{ dx: -8, dy: -30 },
			{ dx: 16, dy: -10 }
		];
		questionOffsets.forEach(({ dx, dy }, i) => {
			floatText(svg, cx + dx, cy + dy, '?', color, 100 + i * 80);
		});

		// ── Float "SUBMERGED" label ───────────────────────────────────
		floatText(svg, cx, cy - 38, 'SUBMERGED', color, 300);

		// ── Secondary ripple burst after initial dive ─────────────────
		animRipple(svg, cx, cy, color, 250);
	});
}

/** Submarine surface — reverse of dive, unit rises from below */
export function animSurface(
	svg: AnimationSVG,
	unitG: SVGGElement | null,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		// ── Growing circle representing the surfacing unit ────────────
		const surfaceCircle = circle(svg, cx, cy, 4, {
			fill: color,
			opacity: '0.1',
			style: 'pointer-events:none;'
		});
		removeAfter(surfaceCircle, 1200);

		// Animate grow + fade-in using requestAnimationFrame
		animateRaf(400, (progress) => {
			const radius = 4 + 12 * progress; // 4 → 16
			const opacity = 0.1 + 0.8 * progress; // 0.1 → 0.9
			surfaceCircle.setAttribute('r', String(radius));
			surfaceCircle.setAttribute('opacity', String(opacity));
		});

		// ── Water effects ──────────────────────────────────────────────
		animSplash(svg, cx, cy, color, 0);
		animRipple(svg, cx, cy, color, 0);

		// ── Float "SURFACED!" label ───────────────────────────────────
		floatText(svg, cx, cy - 38, 'SURFACED!', color, 150);

		// ── Brief flash at the surface point ───────────────────────────
		const flash = circle(svg, cx, cy, 6, {
			fill: '#ffffff',
			opacity: '0.7',
			style: 'pointer-events:none;'
		});
		flash.style.transition = 'opacity 0.3s ease-out, r 0.3s ease-out';
		removeAfter(flash, 400);

		after(50, () => {
			flash.setAttribute('opacity', '0');
			flash.setAttribute('r', '22');
		});

		// ── Secondary ripple after surfacing completes ────────────────
		animRipple(svg, cx, cy, color, 350);
	});
}

/** Stealth ripple ring (used for stealthed movement) */
export function animStealthRipple(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const stealthColor = color || '#9b59b6'; // purple-ish default

		// Create 3 subtle expanding ellipses with very low opacity
		const rippleCount = 3;
		for (let i = 0; i < rippleCount; i++) {
			const staggerMs = i * 120;
			const ellipse = el(
				'ellipse',
				{
					cx,
					cy,
					rx: 4,
					ry: 3,
					fill: 'none',
					stroke: stealthColor,
					'stroke-width': 1.2 - i * 0.3,
					'stroke-dasharray': '3 3',
					opacity: '0',
					style: `pointer-events:none; animation: anim-water-ripple ${0.6 + i * 0.1}s ${staggerMs}ms ease-out forwards;`
				},
				svg
			);
			removeAfter(ellipse, 800 + staggerMs);
		}
	});
}
