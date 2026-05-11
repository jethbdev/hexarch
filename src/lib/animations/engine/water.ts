import type { AnimationSVG } from '../types';
import { el, removeAfter, circle, animateRaf } from './svgUtils';
import { after } from '../AnimationScheduler';

/** Water splash column (on torpedo hit or submarine surface) */
export function animSplash(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const dropCount = 6 + Math.floor(Math.random() * 3); // 6-8
		const DROP_DURATION = 450;
		const STAGGER = 25;

		// Central column of water drops going up then falling
		for (let i = 0; i < dropCount; i++) {
			const offsetX = (Math.random() - 0.5) * 14;
			const peakH = 18 + Math.random() * 28; // how high the drop goes
			const dropR = 1.2 + Math.random() * 1.6;
			const dropX = cx + offsetX;

			const drop = circle(svg, dropX, cy, dropR, {
				fill: color,
				opacity: 0.85
			});

			// Stagger each drop slightly for a natural column effect
			const stagger = i * STAGGER;
			after(stagger, () => {
				animateRaf(DROP_DURATION, (progress) => {
					// Parabolic arc: height peaks at t=0.5
					const height = peakH * 4 * progress * (1 - progress);
					drop.setAttribute('cy', String(cy - height));

					// Fade out in the last 30%
					if (progress > 0.7) {
						drop.setAttribute('opacity', String(0.85 * (1 - (progress - 0.7) / 0.3)));
					}
				});
			});
			removeAfter(drop, stagger + DROP_DURATION + 80);
		}

		// Base ripple at water surface
		const ripple = circle(svg, cx, cy, 4, {
			fill: 'none',
			stroke: color,
			'stroke-width': 1.5,
			opacity: 0.7
		});
		ripple.style.transformOrigin = `${cx}px ${cy}px`;
		ripple.style.animation = 'anim-water-ripple 600ms ease-out forwards';
		removeAfter(ripple, 650);

		// Brief central bright splash spot
		const splash = circle(svg, cx, cy, 2, {
			fill: '#ffffff',
			opacity: 0.9
		});
		splash.style.transformOrigin = `${cx}px ${cy}px`;
		animateRaf(300, (progress) => {
			splash.setAttribute('r', String(2 + 5 * progress));
			splash.setAttribute('opacity', String(0.9 * (1 - progress)));
		}, () => splash.remove());
	});
}

/** Horizontal expanding water ellipse (surface disturbance) */
export function animRipple(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const RIPPLE_DURATION = 700;

		// Primary ripple ellipse — wider than tall to suggest water surface
		const ripple = el(
			'ellipse',
			{
				cx,
				cy,
				rx: 6,
				ry: 3,
				fill: 'none',
				stroke: color,
				'stroke-width': 1.5,
				opacity: 0.8
			},
			svg
		);
		ripple.style.transformOrigin = `${cx}px ${cy}px`;
		ripple.style.animation = `anim-water-ripple ${RIPPLE_DURATION}ms ease-out forwards`;
		removeAfter(ripple, RIPPLE_DURATION + 50);

		// Secondary fainter ripple for depth
		const ripple2 = el(
			'ellipse',
			{
				cx,
				cy,
				rx: 4,
				ry: 2,
				fill: 'none',
				stroke: color,
				'stroke-width': 0.8,
				opacity: 0.4
			},
			svg
		);
		ripple2.style.transformOrigin = `${cx}px ${cy}px`;
		ripple2.style.animation = `anim-water-ripple ${RIPPLE_DURATION}ms ease-out 150ms forwards`;
		removeAfter(ripple2, RIPPLE_DURATION + 200);
	});
}

/** Foam blobs lingering on water surface */
export function animFoam(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	count: number,
	delayMs: number
): void {
	after(delayMs, () => {
		const FOAM_DURATION = 1000;

		for (let i = 0; i < count; i++) {
			// Scatter blobs around center with slight offsets
			const angle = Math.random() * Math.PI * 2;
			const dist = Math.random() * 12;
			const fx = cx + Math.cos(angle) * dist;
			const fy = cy + Math.sin(angle) * dist;
			const foamR = 1.5 + Math.random() * 2;
			const stagger = i * 80;

			const blob = circle(svg, fx, fy, foamR, {
				fill: '#e0e8f0',
				opacity: 0.75
			});
			blob.style.transformOrigin = `${fx}px ${fy}px`;
			blob.style.animation = `anim-foam-blob ${FOAM_DURATION}ms ease-out ${stagger}ms forwards`;
			removeAfter(blob, FOAM_DURATION + stagger + 50);
		}

		// Central foam patch (slightly larger, brighter)
		const centerFoam = circle(svg, cx, cy, 3, {
			fill: '#f0f4f8',
			opacity: 0.85
		});
		centerFoam.style.transformOrigin = `${cx}px ${cy}px`;
		centerFoam.style.animation = `anim-foam-blob ${FOAM_DURATION}ms ease-out forwards`;
		removeAfter(centerFoam, FOAM_DURATION + 50);
	});
}

/** Water surge (upward ellipse pulse) */
export function animWaterSurge(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	delayMs: number
): void {
	after(delayMs, () => {
		const SURGE_DURATION = 600;

		// Main expanding ellipse pulse — light blue fill
		const surge = el(
			'ellipse',
			{
				cx,
				cy,
				rx: 8,
				ry: 5,
				fill: 'rgba(100,180,255,0.5)',
				stroke: 'none',
				opacity: 0.8
			},
			svg
		);
		surge.style.transformOrigin = `${cx}px ${cy}px`;
		surge.style.animation = `anim-water-surge ${SURGE_DURATION}ms ease-out forwards`;
		removeAfter(surge, SURGE_DURATION + 50);

		// Secondary outline ring
		const ring = el(
			'ellipse',
			{
				cx,
				cy,
				rx: 5,
				ry: 3,
				fill: 'none',
				stroke: 'rgba(100,180,255,0.7)',
				'stroke-width': 1.5,
				opacity: 0.6
			},
			svg
		);
		ring.style.transformOrigin = `${cx}px ${cy}px`;
		ring.style.animation = `anim-water-surge ${SURGE_DURATION}ms ease-out 80ms forwards`;
		removeAfter(ring, SURGE_DURATION + 130);
	});
}

/** Water droplets spraying up and falling back */
export function animDroplets(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	count: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const UP_DURATION = 350;
		const FALL_DURATION = 350;
		const TOTAL_PER_DROP = UP_DURATION + FALL_DURATION;
		const STAGGER = 40;

		for (let i = 0; i < count; i++) {
			// Random direction via CSS custom properties --dx and --dy
			const dx = ((Math.random() - 0.5) * 20).toFixed(1);
			const dy = (-(15 + Math.random() * 25)).toFixed(1); // upward bias
			const dropR = 1 + Math.random() * 1.5;
			const stagger = i * STAGGER;

			const drop = circle(svg, cx, cy, dropR, {
				fill: color,
				opacity: 0.85
			});

			// Set CSS custom properties that the keyframe animations read
			drop.style.setProperty('--dx', `${dx}px`);
			drop.style.setProperty('--dy', `${dy}px`);
			drop.style.animation = `anim-droplet-up ${UP_DURATION}ms ease-out ${stagger}ms forwards, anim-droplet-fall ${FALL_DURATION}ms ease-in ${stagger + UP_DURATION}ms forwards`;

			removeAfter(drop, stagger + TOTAL_PER_DROP + 100);
		}

		// Small impact ring at origin
		const impactRing = circle(svg, cx, cy, 2, {
			fill: 'none',
			stroke: color,
			'stroke-width': 1,
			opacity: 0.6
		});
		impactRing.style.transformOrigin = `${cx}px ${cy}px`;
		impactRing.style.animation = 'anim-water-ripple 500ms ease-out forwards';
		removeAfter(impactRing, 550);
	});
}
