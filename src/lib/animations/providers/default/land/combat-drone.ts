import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireDroneMissile } from '../../../engine/projectiles';
import { animShockwave, animSparks } from '../../../engine/impacts';
import {
	floatText,
	screenFlash,
	el,
	circle,
	animateRaf,
	removeAfter
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

const ACCENT = '#22ee88';

export const combatDroneProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy);
		// Normalize direction for leap
		const nx = dist > 0 ? dx / dist : 1;
		const ny = dist > 0 ? dy / dist : 0;
		const leapDist = Math.min(dist * 0.7, 60);

		// ── Drone body silhouette that leaps toward target ──────────────────
		const droneBody = el(
			'polygon',
			{
				points: `${unit.x},${unit.y - 8} ${unit.x + 6},${unit.y + 4} ${unit.x - 6},${unit.y + 4}`,
				fill: ACCENT,
				opacity: 0.8,
				style: 'pointer-events:none'
			},
			svg
		);

		// ── Ghost afterimage at original position ──────────────────────────
		const ghost = el(
			'polygon',
			{
				points: `${unit.x},${unit.y - 8} ${unit.x + 6},${unit.y + 4} ${unit.x - 6},${unit.y + 4}`,
				fill: ACCENT,
				opacity: 0.5,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			// ── Phase 1: Leap forward ───────────────────────────────────────
			.at(0, () => {
				screenFlash(svg, ACCENT, 0.06);

				// Speed trail lines behind the leap
				const trailOffsets = [
					{ ox: -nx * 10, oy: -ny * 10 + 5 },
					{ ox: -nx * 10, oy: -ny * 10 - 5 },
					{ ox: -nx * 15, oy: -ny * 15 }
				];
				for (const { ox, oy } of trailOffsets) {
					const trail = el(
						'line',
						{
							x1: unit.x + ox,
							y1: unit.y + oy,
							x2: unit.x + ox - nx * 12,
							y2: unit.y + oy - ny * 12,
							stroke: ACCENT,
							'stroke-width': 1.5,
							'stroke-linecap': 'round',
							opacity: 0.6,
							style: 'pointer-events:none'
						},
						svg
					);
					animateRaf(
						300,
						(p) => {
							trail.setAttribute('opacity', String(0.6 * (1 - p)));
						},
						() => trail.remove()
					);
				}

				// Animate drone body leaping forward
				animateRaf(300, (progress) => {
					const easeOut = 1 - Math.pow(1 - progress, 3);
					const tx = nx * leapDist * easeOut;
					const ty = ny * leapDist * easeOut;
					droneBody.setAttribute('transform', `translate(${tx}, ${ty})`);
				});

				// Ghost fades at origin
				animateRaf(
					200,
					(p) => {
						ghost.setAttribute('opacity', String(0.5 * (1 - p)));
					},
					() => ghost.remove()
				);
			})

			// ── Phase 2: Impact at target ────────────────────────────────────
			.at(300, () => {
				// Shockwave burst at target on arrival
				animShockwave(svg, target.x, target.y, colors.impact, 0);
				animSparks(svg, target.x, target.y, ACCENT, 10, 0);
			})

			// ── Phase 3: Leap back ───────────────────────────────────────────
			.at(600, () => {
				animateRaf(250, (progress) => {
					const easeIn = 1 - Math.pow(1 - progress, 2);
					const tx = nx * leapDist * (1 - easeIn);
					const ty = ny * leapDist * (1 - easeIn);
					droneBody.setAttribute('transform', `translate(${tx}, ${ty})`);
				});

				// Return trail lines
				const returnTrail = [
					{ ox: nx * 8, oy: ny * 8 + 4 },
					{ ox: nx * 8, oy: ny * 8 - 4 }
				];
				for (const { ox, oy } of returnTrail) {
					const trail = el(
						'line',
						{
							x1: target.x + ox,
							y1: target.y + oy,
							x2: target.x + ox + nx * 10,
							y2: target.y + oy + ny * 10,
							stroke: ACCENT,
							'stroke-width': 1.5,
							'stroke-linecap': 'round',
							opacity: 0.5,
							style: 'pointer-events:none'
						},
						svg
					);
					animateRaf(
						250,
						(p) => {
							trail.setAttribute('opacity', String(0.5 * (1 - p)));
						},
						() => trail.remove()
					);
				}
			})

			// ── Float text ───────────────────────────────────────────────────
			.at(700, () => floatText(svg, unit.x, unit.y - 38, 'QUICK STRIKE!', ACCENT, 0))
			.start();

		// Cleanup drone body
		removeAfter(droneBody, 1200);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Slight position shift before firing ─────────────────────────────
		const shiftDist = 6;
		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy);
		const nx = dist > 0 ? dx / dist : 1;
		const ny = dist > 0 ? dy / dist : 0;

		// Shift indicator — brief ghost showing movement
		const shiftGhost = circle(svg, unit.x + nx * shiftDist, unit.y + ny * shiftDist, 6, {
			fill: ACCENT,
			opacity: 0,
			style: 'pointer-events:none;'
		});

		timeline()
			// ── Brief forward shift ──────────────────────────────────────────
			.at(0, () => {
				animateRaf(
					120,
					(p) => {
						shiftGhost.setAttribute('opacity', String(0.4 * Math.sin(p * Math.PI)));
						shiftGhost.setAttribute('r', String(6 + 4 * p));
					},
					() => shiftGhost.remove()
				);
			})

			// ── Muzzle flash ──────────────────────────────────────────────────
			.at(120, () => {
				animMuzzleFlash(svg, unit.x + nx * shiftDist, unit.y + ny * shiftDist, ACCENT, 0);
			})

			// ── Fast drone missile at 2-tile range ────────────────────────────
			.at(180, () => {
				fireDroneMissile(
					svg,
					unit.x + nx * shiftDist,
					unit.y + ny * shiftDist,
					target.x,
					target.y,
					ACCENT,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 8, 0);
						animShockwave(svg, target.x, target.y, colors.impact, 0);
						animDamageNumber(svg, target.x, target.y, 18, 0);
					}
				);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit } = ctx;

		// ── Drone spin/evade — rotating polygon + fade afterimages ───────────
		const cx = unit.x;
		const cy = unit.y;
		const size = 7;

		// Spinning drone shape
		const spinBody = el(
			'polygon',
			{
				points: `${cx},${cy - size} ${cx + size},${cy + size / 2} ${cx - size},${cy + size / 2}`,
				fill: ACCENT,
				opacity: 0.85,
				style: 'pointer-events:none'
			},
			svg
		);

		// Multiple afterimage polygons that trail the spin
		const afterImages: SVGPolygonElement[] = [];
		for (let i = 0; i < 3; i++) {
			const img = el(
				'polygon',
				{
					points: `${cx},${cy - size} ${cx + size},${cy + size / 2} ${cx - size},${cy + size / 2}`,
					fill: ACCENT,
					opacity: 0,
					style: 'pointer-events:none'
				},
				svg
			);
			afterImages.push(img);
		}

		timeline()
			// ── Spin animation ───────────────────────────────────────────────
			.at(0, () => {
				// Rotate the drone body rapidly
				animateRaf(600, (progress) => {
					const angle = progress * 720; // Two full rotations
					const opacity = 0.85 - 0.3 * progress;
					spinBody.setAttribute('transform', `rotate(${angle}, ${cx}, ${cy})`);
					spinBody.setAttribute('opacity', String(opacity));
				});

				// Afterimages appear at staggered rotation angles
				for (let i = 0; i < afterImages.length; i++) {
					const stagger = i * 80;
					const offsetAngle = 90 + i * 120; // Trailing rotation
					animateRaf(400, (progress) => {
						if (progress < 0.1) return; // wait for stagger start
						const p = (progress - 0.1) / 0.9;
						const angle = offsetAngle + p * 540;
						afterImages[i].setAttribute('transform', `rotate(${angle}, ${cx}, ${cy})`);
						afterImages[i].setAttribute('opacity', String(0.4 * Math.sin(p * Math.PI)));
					});
					removeAfter(afterImages[i], 500 + stagger);
				}

				// Small speed blur lines around the spin
				const blurLines = 4;
				for (let i = 0; i < blurLines; i++) {
					const angle = (Math.PI * 2 * i) / blurLines;
					const r1 = 14;
					const r2 = 24;
					const blur = el(
						'line',
						{
							x1: cx + Math.cos(angle) * r1,
							y1: cy + Math.sin(angle) * r1,
							x2: cx + Math.cos(angle) * r2,
							y2: cy + Math.sin(angle) * r2,
							stroke: ACCENT,
							'stroke-width': 1.2,
							opacity: 0.5,
							style: 'pointer-events:none'
						},
						svg
					);
					animateRaf(
						400,
						(p) => {
							blur.setAttribute('opacity', String(0.5 * (1 - p)));
						},
						() => blur.remove()
					);
				}
			})

			// ── Burst outward at end of spin ──────────────────────────────────
			.at(500, () => {
				const burstRing = circle(svg, cx, cy, 6, {
					fill: 'none',
					stroke: ACCENT,
					'stroke-width': 2,
					opacity: 0.9,
					style: 'pointer-events:none;'
				});
				animateRaf(
					250,
					(p) => {
						burstRing.setAttribute('r', String(6 + 20 * p));
						burstRing.setAttribute('opacity', String(0.9 * (1 - p)));
					},
					() => burstRing.remove()
				);
			})

			// ── "EVADE" float text ────────────────────────────────────────────
			.at(400, () => animStatusLabel(svg, cx, cy, 'EVADE', ACCENT, 0))
			.start();

		removeAfter(spinBody, 800);
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Speed trail lines appear, then fires ────────────────────────────
		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy);
		const nx = dist > 0 ? dx / dist : 1;
		const ny = dist > 0 ? dy / dist : 0;

		timeline()
			// ── Reaction flash ────────────────────────────────────────────────
			.at(0, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
			})

			// ── Speed trail lines ─────────────────────────────────────────────
			.at(100, () => {
				const trailCount = 5;
				for (let i = 0; i < trailCount; i++) {
					const perpX = -ny;
					const perpY = nx;
					const offsetY = (i - 2) * 5;
					const trailStartX = unit.x - nx * 20 + perpX * offsetY;
					const trailStartY = unit.y - ny * 20 + perpY * offsetY;
					const trailEndX = unit.x - nx * 8 + perpX * offsetY;
					const trailEndY = unit.y - ny * 8 + perpY * offsetY;

					const trail = el(
						'line',
						{
							x1: trailStartX,
							y1: trailStartY,
							x2: trailEndX,
							y2: trailEndY,
							stroke: ACCENT,
							'stroke-width': 1.5,
							'stroke-linecap': 'round',
							opacity: 0.7,
							style: 'pointer-events:none'
						},
						svg
					);

					// Animate trail fading
					const staggerMs = i * 30;
					setTimeout(() => {
						animateRaf(
							300,
							(p) => {
								trail.setAttribute('opacity', String(0.7 * (1 - p)));
							},
							() => trail.remove()
						);
					}, staggerMs);
				}

				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})

			// ── Fire drone missile ────────────────────────────────────────────
			.at(400, () => {
				animMuzzleFlash(svg, unit.x, unit.y, ACCENT, 0);
			})
			.at(480, () => {
				fireDroneMissile(
					svg,
					unit.x + nx * 10,
					unit.y + ny * 10,
					target.x,
					target.y,
					ACCENT,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 8, 0);
						animShockwave(svg, target.x, target.y, colors.impact, 0);
						animDamageNumber(svg, target.x, target.y, 15, 0);
					}
				);
			})
			.start();
	}
};
