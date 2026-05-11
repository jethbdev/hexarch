/**
 * animations/engine/projectiles.ts
 * Projectile animation helpers — missiles, torpedoes, shells, drones, siege bolts.
 * Pure TypeScript. All SVG creation uses el() from svgUtils.
 * All motion uses requestAnimationFrame (via animateRaf).
 * Elements are removed after their animation completes.
 */

import type { AnimationSVG } from '../types';
import {
	el,
	removeAfter,
	lerp,
	distance,
	animateRaf,
	makeGlowFilter,
	screenFlash
} from './svgUtils';
import { after } from '../AnimationScheduler';

// ─── Muzzle Flash ──────────────────────────────────────────────────────────────

/** Muzzle flash burst at attacker position. */
export function animMuzzleFlash(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	const run = () => {
		// Central bright circle — expands and fades via CSS animation
		const flash = el(
			'circle',
			{
				cx,
				cy,
				r: 4,
				fill: color,
				opacity: 1,
				style: 'pointer-events:none'
			},
			svg
		);
		flash.style.animation = 'anim-muzzle-flash 0.3s ease-out forwards';
		removeAfter(flash, 350);

		// Inner white-hot core
		const core = el(
			'circle',
			{
				cx,
				cy,
				r: 2,
				fill: '#ffffff',
				opacity: 0.9,
				style: 'pointer-events:none'
			},
			svg
		);
		core.style.animation = 'anim-muzzle-flash 0.2s ease-out forwards';
		removeAfter(core, 250);

		// 3 spark lines radiating outward
		const angles = [-0.6, 0, 0.7]; // radians offset from direction
		for (let i = 0; i < 3; i++) {
			const angle = angles[i];
			const len = 8 + i * 3;
			const x2 = cx + Math.cos(angle) * len;
			const y2 = cy + Math.sin(angle) * len;
			const spark = el(
				'line',
				{
					x1: cx,
					y1: cy,
					x2,
					y2,
					stroke: color,
					'stroke-width': 1.5,
					'stroke-linecap': 'round',
					opacity: 1,
					style: 'pointer-events:none'
				},
				svg
			);
			spark.style.animation = 'anim-muzzle-flash 0.25s ease-out forwards';
			removeAfter(spark, 300);
		}
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Sea Missile ───────────────────────────────────────────────────────────────

/** Sea missile arc — elongated diamond body, tail exhaust glow. */
export function fireMissile(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	delayMs: number,
	onImpact: () => void
): void {
	const run = () => {
		const travelMs = 400;
		const dist = distance(sx, sy, tx, ty);
		const filterId = `missile-glow-${Date.now()}`;

		// Glow filter for the missile body
		makeGlowFilter(svg, filterId, 3);

		// Missile body — small diamond polygon
		const missile = el(
			'polygon',
			{
				points: '0,-5 3,0 0,5 -3,0',
				fill: color,
				stroke: '#ffffff',
				'stroke-width': 0.5,
				filter: `url(#${filterId})`,
				style: 'pointer-events:none'
			},
			svg
		);

		// Trail line that follows the missile
		const trail = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: color,
				'stroke-width': 2,
				'stroke-linecap': 'round',
				opacity: 0.6,
				style: 'pointer-events:none'
			},
			svg
		);

		// Exhaust glow at the tail
		const exhaust = el(
			'circle',
			{
				cx: sx,
				cy: sy,
				r: 3,
				fill: color,
				opacity: 0.8,
				style: 'pointer-events:none'
			},
			svg
		);

		const ang = Math.atan2(ty - sy, tx - sx);
		// Rotate missile to face travel direction
		missile.setAttribute('transform', `translate(${sx},${sy}) rotate(${(ang * 180) / Math.PI})`);

		// Track recent positions for trail length
		let trailX = sx;
		let trailY = sy;

		animateRaf(
			travelMs,
			(progress: number) => {
				const cx = lerp(sx, tx, progress);
				const cy = lerp(sy, ty, progress);

				// Update missile position and rotation
				missile.setAttribute(
					'transform',
					`translate(${cx},${cy}) rotate(${(ang * 180) / Math.PI})`
				);

				// Exhaust glow follows
				exhaust.setAttribute('cx', String(cx));
				exhaust.setAttribute('cy', String(cy));
				exhaust.setAttribute('opacity', String(0.8 * (1 - progress)));

				// Trail line from recent position to current
				// Trail starts short and grows, then stays a fixed short length
				const trailLen = Math.min(progress * dist, dist * 0.15);
				trailX = cx - Math.cos(ang) * trailLen;
				trailY = cy - Math.sin(ang) * trailLen;
				trail.setAttribute('x1', String(trailX));
				trail.setAttribute('y1', String(trailY));
				trail.setAttribute('x2', String(cx));
				trail.setAttribute('y2', String(cy));
				trail.setAttribute('opacity', String(0.6 * (1 - progress * 0.5)));
			},
			() => {
				missile.remove();
				trail.remove();
				exhaust.remove();
				onImpact();
			}
		);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Torpedo ────────────────────────────────────────────────────────────────────

/** Torpedo — fat oval, bubble trail, slower travel (~550ms). */
export function fireTorpedo(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	delayMs: number,
	onImpact: () => void
): void {
	const run = () => {
		const travelMs = 550;
		const ang = Math.atan2(ty - sy, tx - sx);

		// Torpedo body — fat ellipse
		const torpedo = el(
			'ellipse',
			{
				cx: sx,
				cy: sy,
				rx: 5,
				ry: 3,
				fill: color,
				stroke: '#ffffff',
				'stroke-width': 0.5,
				style: 'pointer-events:none'
			},
			svg
		);
		// Rotate ellipse to face travel direction
		torpedo.setAttribute('transform', `rotate(${(ang * 180) / Math.PI}, ${sx}, ${sy})`);

		// Small propeller wake glow at tail
		const wake = el(
			'circle',
			{
				cx: sx,
				cy: sy,
				r: 2,
				fill: color,
				opacity: 0.5,
				style: 'pointer-events:none'
			},
			svg
		);

		// Bubble trail storage
		const bubbles: SVGCircleElement[] = [];
		let lastBubbleProgress = 0;
		const bubbleInterval = 0.06; // spawn a bubble every 6% of travel

		animateRaf(
			travelMs,
			(progress: number) => {
				const cx = lerp(sx, tx, progress);
				const cy = lerp(sy, ty, progress);

				// Move torpedo body
				torpedo.setAttribute('cx', String(cx));
				torpedo.setAttribute('cy', String(cy));
				torpedo.setAttribute('transform', `rotate(${(ang * 180) / Math.PI}, ${cx}, ${cy})`);

				// Wake follows behind
				const wakeOffset = 6;
				const wx = cx - Math.cos(ang) * wakeOffset;
				const wy = cy - Math.sin(ang) * wakeOffset;
				wake.setAttribute('cx', String(wx));
				wake.setAttribute('cy', String(wy));
				wake.setAttribute('opacity', String(0.5 * (1 - progress)));

				// Spawn bubbles along the path
				if (progress - lastBubbleProgress >= bubbleInterval) {
					lastBubbleProgress = progress;
					const bx = cx - Math.cos(ang) * 8 + (Math.random() - 0.5) * 4;
					const by = cy - Math.sin(ang) * 8 + (Math.random() - 0.5) * 4;
					const b = el(
						'circle',
						{
							cx: bx,
							cy: by,
							r: 1 + Math.random() * 1.5,
							fill: 'none',
							stroke: color,
							'stroke-width': 0.8,
							opacity: 0.7,
							style: 'pointer-events:none'
						},
						svg
					);
					bubbles.push(b);
					// Fade and remove bubble after a short time
					b.style.animation = 'anim-impact-pop 0.5s ease-out forwards';
					removeAfter(b, 550);
				}
			},
			() => {
				torpedo.remove();
				wake.remove();
				onImpact();
			}
		);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Artillery Shell ────────────────────────────────────────────────────────────

/** Arcing land shell — parabolic path drawn as animated polyline. */
export function fireShell(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	trailColor: string,
	delayMs: number,
	onImpact: () => void
): void {
	const run = () => {
		const travelMs = 500;
		const dist = distance(sx, sy, tx, ty);
		// Arc height proportional to distance, clamped
		const arcHeight = Math.max(dist * 0.3, 30);

		// Shell body — small circle
		const shell = el(
			'circle',
			{
				cx: sx,
				cy: sy,
				r: 3,
				fill: color,
				stroke: '#ffffff',
				'stroke-width': 0.5,
				style: 'pointer-events:none'
			},
			svg
		);

		// Trail polyline — accumulates points as the shell travels
		const trail = el(
			'polyline',
			{
				fill: 'none',
				stroke: trailColor,
				'stroke-width': 1.5,
				'stroke-linecap': 'round',
				opacity: 0.7,
				style: 'pointer-events:none'
			},
			svg
		);
		const trailPoints: string[] = [];

		/** Compute position on parabolic arc at progress t */
		function arcPos(t: number): { x: number; y: number } {
			const x = lerp(sx, tx, t);
			// Parabolic offset: peaks at t=0.5, zero at t=0 and t=1
			const yOffset = -arcHeight * 4 * t * (1 - t);
			const y = lerp(sy, ty, t) + yOffset;
			return { x, y };
		}

		animateRaf(
			travelMs,
			(progress: number) => {
				const pos = arcPos(progress);
				shell.setAttribute('cx', String(pos.x));
				shell.setAttribute('cy', String(pos.y));

				// Append to trail
				trailPoints.push(`${pos.x},${pos.y}`);
				trail.setAttribute('points', trailPoints.join(' '));

				// Fade trail as it gets longer — older segments already drawn stay put
				trail.setAttribute('opacity', String(0.7 * (1 - progress * 0.6)));
			},
			() => {
				shell.remove();
				// Let the trail linger briefly then fade
				trail.style.transition = 'opacity 0.3s ease-out';
				trail.setAttribute('opacity', '0');
				removeAfter(trail, 350);
				onImpact();
			}
		);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Drone Missile ──────────────────────────────────────────────────────────────

/** Small fast drone missile — angular, sharp, green trace. */
export function fireDroneMissile(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	delayMs: number,
	onImpact: () => void
): void {
	const run = () => {
		const travelMs = 300;
		const ang = Math.atan2(ty - sy, tx - sx);
		const angDeg = (ang * 180) / Math.PI;

		// Angular drone shape — chevron/arrowhead
		const drone = el(
			'polygon',
			{
				points: '0,-4 5,0 -2,2 -2,-2 5,0',
				fill: color,
				stroke: '#ffffff',
				'stroke-width': 0.3,
				style: 'pointer-events:none'
			},
			svg
		);
		drone.setAttribute('transform', `translate(${sx},${sy}) rotate(${angDeg})`);

		// Sharp thin trail
		const trail = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: color,
				'stroke-width': 1.5,
				'stroke-linecap': 'round',
				opacity: 0.8,
				style: 'pointer-events:none'
			},
			svg
		);

		const dist = distance(sx, sy, tx, ty);

		animateRaf(
			travelMs,
			(progress: number) => {
				const cx = lerp(sx, tx, progress);
				const cy = lerp(sy, ty, progress);

				drone.setAttribute('transform', `translate(${cx},${cy}) rotate(${angDeg})`);

				// Short sharp trail
				const trailLen = Math.min(progress * dist, dist * 0.1);
				const tx1 = cx - Math.cos(ang) * trailLen;
				const ty1 = cy - Math.sin(ang) * trailLen;
				trail.setAttribute('x1', String(tx1));
				trail.setAttribute('y1', String(ty1));
				trail.setAttribute('x2', String(cx));
				trail.setAttribute('y2', String(cy));
			},
			() => {
				drone.remove();
				trail.remove();
				onImpact();
			}
		);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}

// ─── Siege Bolt ──────────────────────────────────────────────────────────────────

/** Dreadnought apocalypse cannon — massive slow-moving bolt. */
export function fireSiegeBolt(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	delayMs: number,
	onImpact: () => void
): void {
	const run = () => {
		const travelMs = 700;
		const dist = distance(sx, sy, tx, ty);
		const filterId = `siege-glow-${Date.now()}`;

		// Large glow filter for the bolt
		makeGlowFilter(svg, filterId, 6);

		// Siege bolt — large circle with glow
		const bolt = el(
			'circle',
			{
				cx: sx,
				cy: sy,
				r: 8,
				fill: color,
				filter: `url(#${filterId})`,
				style: 'pointer-events:none'
			},
			svg
		);

		// Inner bright core
		const core = el(
			'circle',
			{
				cx: sx,
				cy: sy,
				r: 4,
				fill: '#ffffff',
				opacity: 0.8,
				style: 'pointer-events:none'
			},
			svg
		);

		// Thick glowing trail line
		const trail = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: color,
				'stroke-width': 4,
				'stroke-linecap': 'round',
				opacity: 0.6,
				filter: `url(#${filterId})`,
				style: 'pointer-events:none'
			},
			svg
		);

		// Pulsing intensity on the bolt
		let pulseTime = 0;

		animateRaf(
			travelMs,
			(progress: number) => {
				const cx = lerp(sx, tx, progress);
				const cy = lerp(sy, ty, progress);

				bolt.setAttribute('cx', String(cx));
				bolt.setAttribute('cy', String(cy));

				core.setAttribute('cx', String(cx));
				core.setAttribute('cy', String(cy));

				// Pulsing radius on the bolt
				pulseTime = progress;
				const pulse = 1 + 0.15 * Math.sin(pulseTime * Math.PI * 6);
				bolt.setAttribute('r', String(8 * pulse));

				// Trail grows from start to current position, with a max visible length
				const trailLen = Math.min(progress * dist, dist * 0.3);
				const ang = Math.atan2(ty - sy, tx - sx);
				const trailStartX = cx - Math.cos(ang) * trailLen;
				const trailStartY = cy - Math.sin(ang) * trailLen;
				trail.setAttribute('x1', String(trailStartX));
				trail.setAttribute('y1', String(trailStartY));
				trail.setAttribute('x2', String(cx));
				trail.setAttribute('y2', String(cy));
			},
			() => {
				bolt.remove();
				core.remove();
				trail.remove();
				// Screen flash on impact
				screenFlash(svg, color, 0.15);
				onImpact();
			}
		);
	};

	if (delayMs > 0) {
		after(delayMs, run);
	} else {
		run();
	}
}
