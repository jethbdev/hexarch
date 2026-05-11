/**
 * animations/engine/impacts.ts
 * Impact animation helpers — shockwaves, explosions, sparks, hit-shake.
 * Pure TypeScript. All SVG creation uses el() from svgUtils.
 * All motion uses requestAnimationFrame (via animateRaf) or CSS keyframe animations.
 * Elements are removed after their animation completes.
 */

import type { AnimationSVG } from '../types';
import { removeAfter, circle, animateRaf, makeGlowFilter } from './svgUtils';
import { after } from '../AnimationScheduler';

// ─── Shockwave ────────────────────────────────────────────────────────────────

/** Expanding ring + sparks at impact point. */
export function animShockwave(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	const run = () => {
		// Main expanding ring with CSS animation
		const ring = circle(svg, cx, cy, 4, {
			fill: 'none',
			stroke: color,
			'stroke-width': 2,
			opacity: 1,
			style: 'pointer-events:none; transform-origin: center;'
		});
		ring.style.animation = 'anim-shockwave 0.6s ease-out forwards';
		removeAfter(ring, 650);

		// Inner flash pop
		const flash = circle(svg, cx, cy, 6, {
			fill: color,
			opacity: 0.9,
			style: 'pointer-events:none'
		});
		flash.style.animation = 'anim-impact-pop 0.3s ease-out forwards';
		removeAfter(flash, 350);

		// A few small spark dots
		const sparkCount = 5;
		for (let i = 0; i < sparkCount; i++) {
			const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.4;
			const dist = 12 + Math.random() * 10;
			const dx = Math.cos(angle) * dist;
			const dy = Math.sin(angle) * dist;
			const spark = circle(svg, cx, cy, 1.5, {
				fill: color,
				opacity: 1,
				style: `pointer-events:none; --dx: ${dx}px; --dy: ${dy}px;`
			});
			spark.style.animation = 'anim-spark-fly 0.4s ease-out forwards';
			removeAfter(spark, 450);
		}
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Naval Explosion ──────────────────────────────────────────────────────────

/** Multi-ring naval explosion — 3 concentric rings + debris particles. */
export function animNavalExplosion(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	const run = () => {
		const totalDuration = 800;

		// Central bright flash
		const flash = circle(svg, cx, cy, 10, {
			fill: '#ffffff',
			opacity: 0.9,
			style: 'pointer-events:none'
		});
		flash.style.animation = 'anim-impact-pop 0.35s ease-out forwards';
		removeAfter(flash, 400);

		// Glow filter for rings
		const filterId = `naval-expl-${Date.now()}`;
		makeGlowFilter(svg, filterId, 4);

		// 3 concentric expanding rings at staggered delays
		const ringDelays = [0, 80, 160];
		const ringStartRadii = [4, 3, 2];
		const ringStrokeWidths = [2.5, 2, 1.5];
		for (let i = 0; i < 3; i++) {
			const ringDelay = ringDelays[i];
			after(ringDelay, () => {
				const ring = circle(svg, cx, cy, ringStartRadii[i], {
					fill: 'none',
					stroke: color,
					'stroke-width': ringStrokeWidths[i],
					opacity: 0.9,
					filter: `url(#${filterId})`,
					style: 'pointer-events:none'
				});
				// Animate expansion with rAF
				const ringDuration = 600;
				animateRaf(ringDuration, (progress: number) => {
					const r = lerp(ringStartRadii[i], 30 + i * 8, progress);
					ring.setAttribute('r', String(r));
					ring.setAttribute('opacity', String(0.9 * (1 - progress)));
					ring.setAttribute('stroke-width', String(ringStrokeWidths[i] * (1 - progress * 0.6)));
				});
				removeAfter(ring, ringDuration + 50);
			});
		}

		// 8-12 debris particles that fly outward and fade
		const debrisCount = 8 + Math.floor(Math.random() * 5);
		const debris: { el: SVGCircleElement; angle: number; speed: number; size: number }[] = [];
		for (let i = 0; i < debrisCount; i++) {
			const angle = (Math.PI * 2 * i) / debrisCount + (Math.random() - 0.5) * 0.5;
			const speed = 40 + Math.random() * 50;
			const size = 1 + Math.random() * 2;
			const d = circle(svg, cx, cy, size, {
				fill: color,
				opacity: 0.8,
				style: 'pointer-events:none'
			});
			debris.push({ el: d, angle, speed, size });
		}

		// Animate debris with rAF
		animateRaf(totalDuration - 100, (progress: number) => {
			for (const d of debris) {
				const dist = d.speed * progress;
				const dx = cx + Math.cos(d.angle) * dist;
				const dy = cy + Math.sin(d.angle) * dist;
				d.el.setAttribute('cx', String(dx));
				d.el.setAttribute('cy', String(dy));
				d.el.setAttribute('opacity', String(0.8 * (1 - progress)));
			}
		});
		// Remove debris after animation
		setTimeout(() => {
			for (const d of debris) d.el.remove();
		}, totalDuration);

		// Secondary orange/yellow flash slightly delayed
		after(50, () => {
			const innerFlash = circle(svg, cx, cy, 5, {
				fill: '#ffcc44',
				opacity: 0.7,
				style: 'pointer-events:none'
			});
			innerFlash.style.animation = 'anim-impact-pop 0.25s ease-out forwards';
			removeAfter(innerFlash, 300);
		});
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Land Explosion ──────────────────────────────────────────────────────────

/** Land explosion — debris arcs outward, dust cloud. */
export function animLandExplosion(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	const run = () => {
		const totalDuration = 700;

		// Central flash
		const flash = circle(svg, cx, cy, 8, {
			fill: '#ffffff',
			opacity: 0.85,
			style: 'pointer-events:none'
		});
		flash.style.animation = 'anim-impact-pop 0.25s ease-out forwards';
		removeAfter(flash, 300);

		// Debris particles that arc outward and fall (simulated gravity)
		const debrisCount = 10;
		const debris: {
			el: SVGCircleElement;
			vx: number;
			vy: number;
			gravity: number;
		}[] = [];
		for (let i = 0; i < debrisCount; i++) {
			const angle = (Math.PI * 2 * i) / debrisCount + (Math.random() - 0.5) * 0.6;
			const speed = 30 + Math.random() * 40;
			const vx = Math.cos(angle) * speed;
			// Initial upward bias, then gravity pulls down
			const vy = Math.sin(angle) * speed - 20 - Math.random() * 15;
			const size = 1.5 + Math.random() * 1.5;
			const d = circle(svg, cx, cy, size, {
				fill: color,
				opacity: 0.9,
				style: 'pointer-events:none'
			});
			debris.push({ el: d, vx, vy, gravity: 80 + Math.random() * 40 });
		}

		// Animate debris with rAF — parabolic arc with gravity
		animateRaf(totalDuration - 100, (progress: number) => {
			const t = (progress * (totalDuration - 100)) / 1000; // convert to seconds
			for (const d of debris) {
				const dx = cx + d.vx * t;
				const dy = cy + d.vy * t + 0.5 * d.gravity * t * t; // gravity pulls down
				d.el.setAttribute('cx', String(dx));
				d.el.setAttribute('cy', String(dy));
				d.el.setAttribute('opacity', String(Math.max(0, 0.9 * (1 - progress))));
			}
		});
		setTimeout(() => {
			for (const d of debris) d.el.remove();
		}, totalDuration);

		// Dust cloud — large fading circle that expands
		const dust = circle(svg, cx, cy, 5, {
			fill: color,
			opacity: 0.25,
			style: 'pointer-events:none'
		});
		animateRaf(500, (progress: number) => {
			const r = lerp(5, 40, progress);
			dust.setAttribute('r', String(r));
			dust.setAttribute('opacity', String(0.25 * (1 - progress)));
		});
		removeAfter(dust, 550);

		// Expanding shockwave ring (thinner than naval)
		const ring = circle(svg, cx, cy, 3, {
			fill: 'none',
			stroke: color,
			'stroke-width': 1.5,
			opacity: 0.7,
			style: 'pointer-events:none'
		});
		ring.style.animation = 'anim-shockwave 0.5s ease-out forwards';
		removeAfter(ring, 550);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Sparks ───────────────────────────────────────────────────────────────────

/** Short spark burst (used on hits, ability contacts). */
export function animSparks(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	count: number,
	delayMs: number
): void {
	const run = () => {
		for (let i = 0; i < count; i++) {
			const angle = Math.random() * Math.PI * 2;
			const dist = 8 + Math.random() * 16;
			const dx = Math.cos(angle) * dist;
			const dy = Math.sin(angle) * dist;

			const spark = circle(svg, cx, cy, 1 + Math.random() * 1, {
				fill: color,
				opacity: 1,
				style: `pointer-events:none; --dx: ${dx}px; --dy: ${dy}px;`
			});
			spark.style.animation = 'anim-spark-fly 0.4s ease-out forwards';
			removeAfter(spark, 450);
		}
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Hit Shake ────────────────────────────────────────────────────────────────

/** Impact flash + shake effect on a target SVG <g> element. */
export function animHitShake(targetG: SVGGElement, baseTranslateX: number): void {
	// Preserve the base translate and add the shake animation class
	targetG.style.animation = 'anim-unit-shake 0.4s ease-out';
	// Ensure the base translation is preserved via a CSS variable so the
	// keyframe animation can reference it if needed
	targetG.style.setProperty('--base-tx', `${baseTranslateX}px`);

	// Remove the animation after it completes so it doesn't block future animations
	setTimeout(() => {
		targetG.style.animation = '';
		targetG.style.removeProperty('--base-tx');
	}, 420);
}

// ─── Utility re-export for lerp (used in debris math) ─────────────────────────

function lerp(a: number, b: number, t: number): number {
	return a + (b - a) * t;
}
