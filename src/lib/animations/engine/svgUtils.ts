/**
 * animations/engine/svgUtils.ts
 * Low-level SVG DOM helpers. All animation functions use these — never
 * call document.createElementNS directly in provider files.
 */

import type { AnimationSVG } from '../types';
import { hexToScreen } from '$lib/engine/map/HexMath';

/** Create an SVG element with attributes and optionally append to parent. */
export function el<K extends keyof SVGElementTagNameMap>(
	tag: K,
	attrs: Record<string, string | number>,
	parent?: SVGElement | AnimationSVG
): SVGElementTagNameMap[K] {
	const e = document.createElementNS('http://www.w3.org/2000/svg', tag) as SVGElementTagNameMap[K];
	for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
	parent?.appendChild(e);
	return e;
}

/**
 * Returns screen-space [cx, cy] of a hex, mapped to the SVG coordinate space.
 * The hexRadius must match what the game map uses (state.map.hexRadius).
 */
export function hexCenter(q: number, r: number, hexRadius: number): [number, number] {
	const { x, y } = hexToScreen(q, r, hexRadius);
	return [x, y];
}

/**
 * Create a persistent <defs> glow filter with the given id and color.
 * Safe to call multiple times — reuses existing filter if id already exists.
 */
export function makeGlowFilter(svg: AnimationSVG, id: string, stdDev = 2): SVGFilterElement {
	const existing = svg.querySelector(`#${id}`);
	if (existing) return existing as SVGFilterElement;

	let defs = svg.querySelector('defs');
	if (!defs) {
		defs = el('defs', {});
		svg.prepend(defs);
	}

	const filter = el('filter', { id, x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
	el('feGaussianBlur', { stdDeviation: stdDev, result: 'coloredBlur' }, filter);
	const merge = el('feMerge', {}, filter);
	el('feMergeNode', { in: 'coloredBlur' }, merge);
	el('feMergeNode', { in: 'SourceGraphic' }, merge);
	return filter;
}

/** Flash the entire map SVG with a color for a brief moment. */
export function screenFlash(svg: AnimationSVG, color = '#ffffff', opacity = 0.12): void {
	const flash = el(
		'rect',
		{
			x: '0',
			y: '0',
			width: '100%',
			height: '100%',
			fill: color,
			opacity: '0',
			style: 'pointer-events:none'
		},
		svg
	);
	flash.style.animation = 'none';
	// Force reflow then animate
	void flash.getBoundingClientRect();
	flash.style.opacity = String(opacity);
	flash.style.transition = 'opacity 0.4s ease-out';
	setTimeout(() => {
		flash.style.opacity = '0';
		setTimeout(() => flash.remove(), 450);
	}, 60);
}

/** Animate a number/text popping up and fading (damage numbers, status labels). */
export function floatText(
	svg: AnimationSVG,
	x: number,
	y: number,
	text: string,
	color: string,
	delayMs = 0
): void {
	const t = el(
		'text',
		{
			x,
			y,
			'text-anchor': 'middle',
			fill: color,
			'font-size': '10',
			'font-family': 'Rajdhani,sans-serif',
			'font-weight': '700',
			opacity: '0',
			style: 'pointer-events:none'
		},
		svg
	);
	t.textContent = text;
	setTimeout(() => {
		t.style.animation = 'anim-float-text 1.1s ease-out forwards';
	}, delayMs);
	setTimeout(() => t.remove(), delayMs + 1200);
}

/**
 * Remove an SVG element after a given delay.
 * Utility used by all animation engine helpers for cleanup.
 */
export function removeAfter(el: SVGElement, ms: number): void {
	setTimeout(() => el.remove(), ms);
}

/**
 * Create a circle element at (cx, cy) with the given radius and optional class.
 * Common helper for shockwaves, sonar rings, explosions.
 */
export function circle(
	svg: AnimationSVG | SVGElement,
	cx: number,
	cy: number,
	r: number,
	attrs: Record<string, string | number> = {}
): SVGCircleElement {
	return el('circle', { cx, cy, r, ...attrs }, svg as SVGElement);
}

/**
 * Create a line element from (x1, y1) to (x2, y2).
 * Common helper for beams, laser lines, scan beams.
 */
export function line(
	svg: AnimationSVG | SVGElement,
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	attrs: Record<string, string | number> = {}
): SVGLineElement {
	return el('line', { x1, y1, x2, y2, ...attrs }, svg as SVGElement);
}

/**
 * Create a polygon element from a points string.
 * Common helper for shield hexes, AoE shapes.
 */
export function polygon(
	svg: AnimationSVG | SVGElement,
	points: string,
	attrs: Record<string, string | number> = {}
): SVGPolygonElement {
	return el('polygon', { points, ...attrs }, svg as SVGElement);
}

/**
 * Create a group (<g>) element with optional transform.
 * Useful for grouping animation elements that share a transform.
 */
export function group(
	svg: AnimationSVG | SVGElement,
	attrs: Record<string, string | number> = {}
): SVGGElement {
	return el('g', attrs, svg as SVGElement);
}

/**
 * Linearly interpolate between two values.
 * Used for projectile movement calculations.
 */
export function lerp(a: number, b: number, t: number): number {
	return a + (b - a) * t;
}

/**
 * Compute the distance between two screen positions.
 */
export function distance(ax: number, ay: number, bx: number, by: number): number {
	const dx = bx - ax;
	const dy = by - ay;
	return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Compute the angle in radians from (sx, sy) to (tx, ty).
 */
export function angleBetween(sx: number, sy: number, tx: number, ty: number): number {
	return Math.atan2(ty - sy, tx - sx);
}

/**
 * Animate a numeric SVG attribute using requestAnimationFrame.
 * Calls onFrame(rafTime) each frame; onFrame should update element attrs.
 * Returns a cancel handle.
 */
export function animateRaf(
	durationMs: number,
	onFrame: (progress: number, elapsed: number) => void,
	onDone?: () => void
): { cancel: () => void } {
	const start = performance.now();
	let rafId: number;

	function tick(now: number) {
		const elapsed = now - start;
		const progress = Math.min(elapsed / durationMs, 1);
		onFrame(progress, elapsed);
		if (progress < 1) {
			rafId = requestAnimationFrame(tick);
		} else {
			onDone?.();
		}
	}

	rafId = requestAnimationFrame(tick);
	return {
		cancel() {
			cancelAnimationFrame(rafId);
		}
	};
}
