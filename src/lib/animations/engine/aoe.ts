import type { AnimationSVG, ScreenPos } from '../types';
import { el, removeAfter, circle } from './svgUtils';
import { after } from '../AnimationScheduler';
import { fireMissile, fireShell } from './projectiles';

/** Expanding AoE ring that fades at its edges */
export function animAoERing(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	radius: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const ring = circle(svg, cx, cy, radius, {
			fill: 'none',
			stroke: color,
			'stroke-width': 2
		});
		ring.style.transformOrigin = `${cx}px ${cy}px`;
		ring.style.animation = 'anim-aoe-ring 800ms ease-out forwards';
		removeAfter(ring, 850);
	});
}

/** Battleship barrage — fire multiple missiles to AoE hex positions */
export function animNavalBarrage(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	targets: ScreenPos[],
	color: string,
	intervalMs: number
): void {
	targets.forEach((target, i) => {
		after(i * intervalMs, () => {
			fireMissile(svg, sx, sy, target.x, target.y, color, 0, () => {
				// Impact explosion at target — expanding ring
				const impact = circle(svg, target.x, target.y, 6, {
					fill: color,
					opacity: 0.8
				});
				impact.style.transformOrigin = `${target.x}px ${target.y}px`;
				impact.style.animation = 'anim-aoe-ring 600ms ease-out forwards';
				removeAfter(impact, 650);
			});
		});
	});
}

/** Flame Tank napalm — spreading fire pools that linger */
export function animNapalm(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	radius: number,
	delayMs: number
): void {
	after(delayMs, () => {
		const poolCount = 5 + Math.floor(Math.random() * 4); // 5-8
		const poolColors = ['#ff7722', '#ff4400', '#ff5500', '#ff8833'];
		const POOL_DURATION = 1500;

		for (let i = 0; i < poolCount; i++) {
			// Spread pools around center with slight random offsets
			const angle = (Math.PI * 2 * i) / poolCount + (Math.random() - 0.5) * 0.6;
			const dist = radius * 0.25 + Math.random() * radius * 0.45;
			const px = cx + Math.cos(angle) * dist;
			const py = cy + Math.sin(angle) * dist;
			const poolR = radius * 0.12 + Math.random() * radius * 0.1;
			const poolColor = poolColors[Math.floor(Math.random() * poolColors.length)];
			const stagger = i * 60;

			const pool = circle(svg, px, py, poolR, {
				fill: poolColor,
				opacity: 0.85
			});
			pool.style.transformOrigin = `${px}px ${py}px`;
			pool.style.animation = `anim-napalm-pool ${POOL_DURATION}ms ease-out ${stagger}ms forwards`;
			removeAfter(pool, POOL_DURATION + stagger + 50);
		}

		// Central bright glow
		const glow = circle(svg, cx, cy, radius * 0.18, {
			fill: '#ffcc00',
			opacity: 0.9
		});
		glow.style.transformOrigin = `${cx}px ${cy}px`;
		glow.style.animation = `anim-napalm-pool ${POOL_DURATION}ms ease-out forwards`;
		removeAfter(glow, POOL_DURATION + 50);

		// Secondary warm glow ring
		const warmRing = circle(svg, cx, cy, radius * 0.45, {
			fill: 'none',
			stroke: '#ff6600',
			'stroke-width': 1.5,
			opacity: 0.6
		});
		warmRing.style.transformOrigin = `${cx}px ${cy}px`;
		warmRing.style.animation = `anim-napalm-pool ${POOL_DURATION}ms ease-out 100ms forwards`;
		removeAfter(warmRing, POOL_DURATION + 150);
	});
}

/** Cluster strike — artillery shells fan out across multiple hexes */
export function animClusterStrike(
	svg: AnimationSVG,
	sx: number,
	sy: number,
	targets: ScreenPos[],
	delayMs: number
): void {
	targets.forEach((target, i) => {
		after(delayMs + i * 150, () => {
			fireShell(svg, sx, sy, target.x, target.y, '#aaaaaa', '#666666', 0, () => {
				// Shell impact explosion — small AoE burst
				const impact = circle(svg, target.x, target.y, 5, {
					fill: '#ff8800',
					opacity: 0.85
				});
				impact.style.transformOrigin = `${target.x}px ${target.y}px`;
				impact.style.animation = 'anim-aoe-ring 500ms ease-out forwards';
				removeAfter(impact, 550);
			});
		});
	});
}

/** EMP ripple wave — electric ring that pulses outward */
export function animEMPWave(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const ringCount = 2 + Math.floor(Math.random() * 2); // 2-3
		const RING_DURATION = 800;

		// Expanding concentric rings
		for (let i = 0; i < ringCount; i++) {
			const stagger = i * 120;
			const baseR = 15 + i * 12;
			const ring = circle(svg, cx, cy, baseR, {
				fill: 'none',
				stroke: color,
				'stroke-width': 2 - i * 0.4,
				opacity: 0.85
			});
			ring.style.transformOrigin = `${cx}px ${cy}px`;
			ring.style.animation = `anim-emp-wave ${RING_DURATION}ms ease-out ${stagger}ms forwards`;
			removeAfter(ring, RING_DURATION + stagger + 50);
		}

		// Small "zap" lines radiating outward
		const zapCount = 4 + Math.floor(Math.random() * 4); // 4-7
		for (let i = 0; i < zapCount; i++) {
			const angle = Math.random() * Math.PI * 2;
			const len = 8 + Math.random() * 18;
			const dist = 12 + Math.random() * 22;
			const jitter = (Math.random() - 0.5) * 0.7;

			const x1 = cx + Math.cos(angle) * dist;
			const y1 = cy + Math.sin(angle) * dist;
			const x2 = x1 + Math.cos(angle + jitter) * len;
			const y2 = y1 + Math.sin(angle + jitter) * len;
			const stagger = i * 40;

			const zap = el(
				'line',
				{
					x1,
					y1,
					x2,
					y2,
					stroke: color,
					'stroke-width': 1.5,
					opacity: 0.9
				},
				svg
			);
			zap.style.animation = `anim-emp-zap 400ms ease-out ${stagger}ms forwards`;
			removeAfter(zap, 400 + stagger + 50);
		}

		// Brief central flash
		const flash = circle(svg, cx, cy, 3, {
			fill: color,
			opacity: 0.95
		});
		flash.style.transformOrigin = `${cx}px ${cy}px`;
		flash.style.animation = `anim-emp-zap 300ms ease-out forwards`;
		removeAfter(flash, 350);
	});
}
