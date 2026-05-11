/**
 * Submarine — Dive
 * Straight-down sink, fade out, and surface water ripples / surges.
 * Needs `ctx.unitEl` (ally skin `<g>`); PreviewMiniMap waits for `unitG` before `runPreview`.
 */
import type { AnimationProvider } from '../../../types';
import { el } from '../../../engine/svgUtils';
import { after } from '../../../AnimationScheduler';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

const WATER = '#60a5fa';
const WATER_SOFT = 'rgba(96,165,250,0.35)';
/** Must match `UNIT_SKIN_SIZE` in `PreviewMiniMap.svelte` (foreignObject around ally skin). */
const ALLY_SKIN = 60;

export const submarineProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, unitEl, hexRadius = 30 } = ctx;
		const cx = unit.x;
		const cy = unit.y;
		/** Approximate waterline (just below hull center on the preview). */
		const surfaceY = cy + hexRadius * 0.42;
		// Cap sink so the translated skin stays above the hex bottom (pointy-top: cy + hexRadius).
		const hullBottom = cy + ALLY_SKIN * 0.35;
		const hexBottom = cy + hexRadius;
		const marginPx = 5;
		const maxDive = Math.max(0, hexBottom - marginPx - hullBottom);
		const diveDepth = Math.min(maxDive, hexRadius * 0.5);
		const diveMs = 1150;

		// Light surface line — reads as “water” before the hull sinks and fades
		after(40, () => {
			const seam = el(
				'line',
				{
					x1: cx - hexRadius * 1.8,
					y1: surfaceY,
					x2: cx + hexRadius * 1.8,
					y2: surfaceY,
					stroke: WATER,
					'stroke-width': '1.4',
					opacity: '0.35'
				},
				svg
			);
			seam.style.transition = `opacity ${diveMs * 0.9}ms ease-out`;
			requestAnimationFrame(() => {
				seam.style.opacity = '0.12';
			});
			setTimeout(() => seam.remove(), diveMs + 400);
		});

		// Horizontal ripples on the surface while / after the hull drops
		for (let i = 0; i < 6; i++) {
			after(220 + i * 95, () => {
				const jitter = (i % 3) * 5 - 5;
				const ripple = el(
					'ellipse',
					{
						cx: cx + jitter,
						cy: surfaceY,
						rx: '5',
						ry: '2.2',
						fill: 'none',
						stroke: i % 2 === 0 ? WATER : '#7dd3fc',
						'stroke-width': i < 2 ? '1.8' : '1.2',
						opacity: '0'
					},
					svg
				);
				ripple.style.animation = 'water-ripple-h 0.95s ease-out forwards';
				setTimeout(() => ripple.remove(), 1050);
			});
		}

		// Soft “wake” pulses on the surface mid-dive
		for (let j = 0; j < 3; j++) {
			after(420 + j * 140, () => {
				const surge = el(
					'ellipse',
					{
						cx,
						cy: surfaceY,
						rx: '12',
						ry: '3',
						fill: WATER_SOFT,
						stroke: WATER,
						'stroke-width': '1',
						opacity: '0'
					},
					svg
				);
				surge.style.animation = 'water-surge 0.78s ease-out forwards';
				setTimeout(() => surge.remove(), 850);
			});
		}

		// Hull: straight down + vanish (no scale — avoids SVG origin quirks)
		after(280, () => {
			if (!unitEl) return;
			unitEl.style.transformBox = '';
			unitEl.style.transformOrigin = '';
			unitEl.style.transition = `transform ${diveMs}ms cubic-bezier(0.45, 0, 0.85, 1), opacity ${diveMs}ms ease-in`;
			unitEl.style.transform = `translate(0px, ${diveDepth}px)`;
			unitEl.style.opacity = '0';
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
