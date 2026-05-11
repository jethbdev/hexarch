import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animShockwave, animLandExplosion, animSparks } from '../../../engine/impacts';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import {
	floatText,
	screenFlash,
	el,
	circle,
	animateRaf,
	removeAfter
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

const ACCENT = '#3b82f6';

/** Squad member offsets relative to the unit center — used for multi-source muzzle flashes */
const SQUAD_OFFSETS = [
	{ dx: -8, dy: -6 },
	{ dx: 8, dy: -4 },
	{ dx: -6, dy: 6 },
	{ dx: 7, dy: 5 }
];

export const marineSquadProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Squad splits into two groups ──────────────────────────────────────
		// Group A: stays at unit position (defensive)
		// Group B: charges toward target (boarding party)

		const chargeDuration = 450;

		// Group A — defensive hold (two members stay behind)
		const groupA = [
			el(
				'circle',
				{
					cx: unit.x - 10,
					cy: unit.y - 4,
					r: 4,
					fill: colors.primary,
					opacity: 0.7,
					style: 'pointer-events:none'
				},
				svg
			),
			el(
				'circle',
				{
					cx: unit.x - 8,
					cy: unit.y + 5,
					r: 3.5,
					fill: colors.primary,
					opacity: 0.6,
					style: 'pointer-events:none'
				},
				svg
			)
		];

		// Group B — two members that charge toward target
		const groupBOffsets = [
			{ startDx: 6, startDy: -5 },
			{ startDx: 8, startDy: 4 }
		];

		const groupB = groupBOffsets.map(({ startDx, startDy }) =>
			el(
				'circle',
				{
					cx: unit.x + startDx,
					cy: unit.y + startDy,
					r: 4,
					fill: ACCENT,
					opacity: 0.8,
					style: 'pointer-events:none'
				},
				svg
			)
		);

		// Speed trail lines for the charging group
		const trailLines = groupBOffsets.map(({ startDx, startDy }) =>
			el(
				'line',
				{
					x1: unit.x + startDx,
					y1: unit.y + startDy,
					x2: unit.x + startDx,
					y2: unit.y + startDy,
					stroke: ACCENT,
					'stroke-width': 2,
					'stroke-linecap': 'round',
					opacity: 0.5,
					style: 'pointer-events:none'
				},
				svg
			)
		);

		// Compute charge direction
		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy);
		const ndx = dist > 0 ? dx / dist : 0;
		const ndy = dist > 0 ? dy / dist : 0;
		// Stop short of the target center (arrive ~20px away)
		const chargeDist = Math.max(dist - 20, 0);

		timeline()
			// ── Group A holds position — brief stance glow ──────────────────────
			.at(0, () => {
				groupA.forEach((a) => {
					animateRaf(
						300,
						(p) => {
							a.setAttribute('opacity', String(0.5 + 0.4 * Math.sin(p * Math.PI)));
						},
						() => {
							a.setAttribute('opacity', '0.6');
						}
					);
				});
			})

			// ── Group B charges toward target ───────────────────────────────────
			.at(50, () => {
				animateRaf(chargeDuration, (progress) => {
					const eased = 1 - Math.pow(1 - progress, 2.5); // ease-out for impact feel
					groupB.forEach((member, i) => {
						const { startDx, startDy } = groupBOffsets[i];
						const cx = unit.x + startDx + ndx * chargeDist * eased;
						const cy = unit.y + startDy + ndy * chargeDist * eased;
						member.setAttribute('cx', String(cx));
						member.setAttribute('cy', String(cy));

						// Trail line from previous position
						const trailLen = 14;
						trailLines[i].setAttribute('x1', String(cx - ndx * trailLen));
						trailLines[i].setAttribute('y1', String(cy - ndy * trailLen));
						trailLines[i].setAttribute('x2', String(cx));
						trailLines[i].setAttribute('y2', String(cy));
						trailLines[i].setAttribute('opacity', String(0.5 * (1 - progress)));
					});
				});
			})

			// ── Impact clash effect at target ────────────────────────────────────
			.at(500, () => {
				// Clash flash at impact point
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animSparks(svg, target.x, target.y, colors.impact, 14, 0);
				screenFlash(svg, ACCENT, 0.08);

				// Shockwave ring
				animShockwave(svg, target.x, target.y, ACCENT, 0);
			})

			// ── "BOARDED!" float ─────────────────────────────────────────────────
			.at(650, () => {
				floatText(svg, target.x, target.y - 36, 'BOARDED!', ACCENT, 0);
			})

			// ── Group B returns (rush back) ──────────────────────────────────────
			.at(900, () => {
				animateRaf(
					300,
					(progress) => {
						const easeIn = progress * progress;
						groupB.forEach((member, i) => {
							const { startDx, startDy } = groupBOffsets[i];
							const cx = unit.x + startDx + ndx * chargeDist * (1 - easeIn);
							const cy = unit.y + startDy + ndy * chargeDist * (1 - easeIn);
							member.setAttribute('cx', String(cx));
							member.setAttribute('cy', String(cy));
							member.setAttribute('opacity', String(0.8 - 0.3 * progress));
						});
						trailLines.forEach((trail) => {
							trail.setAttribute('opacity', String(0.2 * (1 - progress)));
						});
					},
					() => {
						// Cleanup
						groupB.forEach((m) => m.remove());
						groupA.forEach((a) => a.remove());
						trailLines.forEach((t) => t.remove());
					}
				);
			})
			.start();

		// Safety cleanup
		removeAfter(groupA[0], 1400);
		removeAfter(groupA[1], 1400);
		removeAfter(groupB[0], 1400);
		removeAfter(groupB[1], 1400);
		removeAfter(trailLines[0], 1400);
		removeAfter(trailLines[1], 1400);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Squad fire at target (2-tile) — multiple muzzle flashes from different offsets ──
		timeline()
			// First squad member fires
			.at(0, () => {
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[0].dx,
					unit.y + SQUAD_OFFSETS[0].dy,
					colors.primary,
					0
				);
			})
			.at(80, () => {
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[0].dx,
					unit.y + SQUAD_OFFSETS[0].dy,
					target.x,
					target.y,
					colors.primary,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 5, 0);
					}
				);
			})

			// Second squad member fires
			.at(120, () => {
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[1].dx,
					unit.y + SQUAD_OFFSETS[1].dy,
					colors.primary,
					0
				);
			})
			.at(200, () => {
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[1].dx,
					unit.y + SQUAD_OFFSETS[1].dy,
					target.x,
					target.y,
					colors.primary,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 5, 0);
					}
				);
			})

			// Third squad member fires
			.at(240, () => {
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[2].dx,
					unit.y + SQUAD_OFFSETS[2].dy,
					colors.primary,
					0
				);
			})
			.at(320, () => {
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[2].dx,
					unit.y + SQUAD_OFFSETS[2].dy,
					target.x,
					target.y,
					colors.primary,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 4, 0);
					}
				);
			})

			// Fourth squad member fires
			.at(360, () => {
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[3].dx,
					unit.y + SQUAD_OFFSETS[3].dy,
					colors.primary,
					0
				);
			})
			.at(440, () => {
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[3].dx,
					unit.y + SQUAD_OFFSETS[3].dy,
					target.x,
					target.y,
					colors.primary,
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 4, 0);
					}
				);
			})

			// ── Combined impact burst ────────────────────────────────────────────
			.at(650, () => {
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animDamageNumber(svg, target.x, target.y, 25, 0);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;

		// ── Squad forms defensive ring ─────────────────────────────────────────
		// Animate squad members converging into a ring formation, then shield

		const ringRadius = 16;
		const memberDots: { el: SVGCircleElement; rx: number; ry: number }[] = [];
		for (let i = 0; i < SQUAD_OFFSETS.length; i++) {
			const angle = (Math.PI * 2 * i) / SQUAD_OFFSETS.length;
			const rx = Math.cos(angle) * ringRadius;
			const ry = Math.sin(angle) * ringRadius;
			const dot = circle(svg, unit.x + SQUAD_OFFSETS[i].dx, unit.y + SQUAD_OFFSETS[i].dy, 3.5, {
				fill: ACCENT,
				opacity: 0,
				style: 'pointer-events:none'
			});
			memberDots.push({ el: dot, rx, ry });
		}

		timeline()
			// ── Squad members converge into ring formation ───────────────────────
			.at(0, () => {
				memberDots.forEach(({ el: dot, rx, ry }, i) => {
					const startX = unit.x + SQUAD_OFFSETS[i].dx;
					const startY = unit.y + SQUAD_OFFSETS[i].dy;
					const endX = unit.x + rx;
					const endY = unit.y + ry;

					animateRaf(
						350,
						(progress) => {
							const cx = startX + (endX - startX) * progress;
							const cy = startY + (endY - startY) * progress;
							dot.setAttribute('cx', String(cx));
							dot.setAttribute('cy', String(cy));
							dot.setAttribute('opacity', String(0.7 * progress));
						},
						() => {
							dot.setAttribute('cx', String(endX));
							dot.setAttribute('cy', String(endY));
							dot.setAttribute('opacity', '0.7');
						}
					);
				});
			})

			// ── Shield ring materializes over the squad formation ─────────────────
			.at(250, () => {
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, ACCENT, 0);

				// If there's an incoming attack, absorb it
				if (target) {
					setTimeout(() => {
						fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, ACCENT, 0);
						});
					}, 600);
				}
			})

			// ── "DEFENSIVE RING" status label ─────────────────────────────────────
			.at(400, () => {
				animStatusLabel(svg, unit.x, unit.y, 'DEFENSIVE RING', ACCENT, 0);
			})

			// ── Cleanup ring member dots ──────────────────────────────────────────
			.at(1200, () => {
				memberDots.forEach(({ el: dot }) => {
					animateRaf(
						300,
						(p) => {
							dot.setAttribute('opacity', String(0.7 * (1 - p)));
						},
						() => dot.remove()
					);
				});
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Snap fire at 2-tile range ──────────────────────────────────────────

		timeline()
			// ── Reaction flash ────────────────────────────────────────────────────
			.at(0, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
			})

			.at(150, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})

			// ── Rapid squad fire — two members snap fire ──────────────────────────
			.at(400, () => {
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[0].dx,
					unit.y + SQUAD_OFFSETS[0].dy,
					'#ffcc44',
					0
				);
				animMuzzleFlash(
					svg,
					unit.x + SQUAD_OFFSETS[1].dx,
					unit.y + SQUAD_OFFSETS[1].dy,
					'#ffcc44',
					0
				);
			})

			.at(480, () => {
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[0].dx,
					unit.y + SQUAD_OFFSETS[0].dy,
					target.x,
					target.y,
					'#ffcc44',
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 6, 0);
					}
				);
				fireMissile(
					svg,
					unit.x + SQUAD_OFFSETS[1].dx,
					unit.y + SQUAD_OFFSETS[1].dy,
					target.x,
					target.y,
					'#ffcc44',
					0,
					() => {
						animSparks(svg, target.x, target.y, colors.impact, 6, 0);
					}
				);
			})

			// ── Combined impact ──────────────────────────────────────────────────
			.at(850, () => {
				animShockwave(svg, target.x, target.y, colors.impact, 0);
				animDamageNumber(svg, target.x, target.y, 18, 0);
			})
			.start();
	}
};
