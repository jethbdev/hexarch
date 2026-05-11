import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animShockwave, animLandExplosion, animSparks } from '../../../engine/impacts';
import {
	floatText,
	screenFlash,
	el,
	circle,
	animateRaf,
	removeAfter
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

const ACCENT = '#00e5ff';

export const hovercraftProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, colors } = ctx;
		const primary = colors.primary;

		// ── Speed trail lines radiating backward ──────────────────────────
		const trailCount = 8;
		const trailAngles = [-0.8, -0.5, -0.25, -0.1, 0.1, 0.25, 0.5, 0.8];
		const trailEls: SVGLineElement[] = [];

		for (let i = 0; i < trailCount; i++) {
			const angle = trailAngles[i] + Math.PI; // trails go backward
			const len = 30 + Math.random() * 20;
			const x1 = unit.x + Math.cos(angle) * 6;
			const y1 = unit.y + Math.sin(angle) * 6;
			const x2 = unit.x + Math.cos(angle) * len;
			const y2 = unit.y + Math.sin(angle) * len;

			const trail = el(
				'line',
				{
					x1,
					y1,
					x2,
					y2,
					stroke: primary,
					'stroke-width': 2.5 - i * 0.2,
					'stroke-linecap': 'round',
					opacity: 0,
					style: 'pointer-events:none'
				},
				svg
			);
			trailEls.push(trail);
		}

		// ── Blur-forward unit silhouette ──────────────────────────────────
		const blurDist = 28;
		const blurShape = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 14,
				ry: 7,
				fill: primary,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);

		// ── Ghost afterimage at starting position ────────────────────────
		const ghost = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 14,
				ry: 7,
				fill: primary,
				opacity: 0.35,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			// ── Phase 1: Trails flare on ─────────────────────────────────
			.at(0, () => {
				trailEls.forEach((trail) => {
					animateRaf(250, (p) => {
						trail.setAttribute('opacity', String(0.8 * p));
					});
				});

				// Ghost fades out at original position
				animateRaf(
					400,
					(p) => {
						ghost.setAttribute('opacity', String(0.35 * (1 - p)));
					},
					() => ghost.remove()
				);
			})

			// ── Phase 2: Unit blurs forward ──────────────────────────────
			.at(200, () => {
				animateRaf(
					350,
					(p) => {
						const easeOut = 1 - Math.pow(1 - p, 3);
						const tx = blurDist * easeOut;
						blurShape.setAttribute('cx', String(unit.x + tx));
						blurShape.setAttribute('opacity', String(0.6 * Math.sin(p * Math.PI)));
					},
					() => {
						// Fade out the blur shape after arrival
						animateRaf(
							200,
							(p) => {
								blurShape.setAttribute('opacity', String(0.6 * (1 - p)));
							},
							() => blurShape.remove()
						);
					}
				);
			})

			// ── Phase 3: Impact burst at destination ─────────────────────
			.at(400, () => {
				animShockwave(svg, unit.x + blurDist * 0.5, unit.y, primary, 0);
				animSparks(svg, unit.x + blurDist * 0.5, unit.y, primary, 10, 0);
			})

			// ── Phase 4: Trails fade ─────────────────────────────────────
			.at(500, () => {
				trailEls.forEach((trail) => {
					animateRaf(
						300,
						(p) => {
							trail.setAttribute('opacity', String(0.8 * (1 - p)));
						},
						() => trail.remove()
					);
				});
			})

			// ── Float text ────────────────────────────────────────────────
			.at(600, () => floatText(svg, unit.x, unit.y - 38, 'DEPLOYED!', ACCENT, 0))

			// ── Screen flash for emphasis ─────────────────────────────────
			.start();

		screenFlash(svg, primary, 0.06);

		// Safety cleanup
		removeAfter(blurShape, 1200);
		removeAfter(ghost, 800);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Close defense (1-tile) — forward ram impact ──────────────────
		// Hovercraft slams into the target at close range

		// Ram silhouette that lunges forward
		const ramDist = 16;
		const ramShape = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 14,
				ry: 7,
				fill: colors.primary,
				opacity: 0.55,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			// ── Phase 1: Build momentum flash ────────────────────────────
			.at(0, () => {
				const flash = circle(svg, unit.x, unit.y, 4, {
					fill: colors.primary,
					opacity: 0.9,
					style: 'pointer-events:none'
				});
				animateRaf(
					250,
					(p) => {
						flash.setAttribute('r', String(4 + 14 * p));
						flash.setAttribute('opacity', String(0.9 * (1 - p)));
					},
					() => flash.remove()
				);
			})

			// ── Phase 2: Ram forward ──────────────────────────────────────
			.at(150, () => {
				animateRaf(
					200,
					(p) => {
						const easeOut = 1 - Math.pow(1 - p, 2);
						const tx = ramDist * easeOut;
						ramShape.setAttribute('cx', String(unit.x + tx));
						ramShape.setAttribute('opacity', String(0.55 * (0.5 + 0.5 * Math.sin(p * Math.PI))));
					},
					() => {
						// Return to origin
						animateRaf(
							200,
							(p) => {
								const easeIn = p * p;
								ramShape.setAttribute('cx', String(unit.x + ramDist * (1 - easeIn)));
								ramShape.setAttribute('opacity', String(0.55 * (1 - p)));
							},
							() => ramShape.remove()
						);
					}
				);
			})

			// ── Phase 3: Impact at target ─────────────────────────────────
			.at(300, () => {
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animSparks(svg, target.x, target.y, colors.impact, 10, 0);
				animShockwave(svg, target.x, target.y, colors.impact, 0);
			})

			// ── Phase 4: Damage number ────────────────────────────────────
			.at(500, () => {
				animDamageNumber(svg, target.x, target.y, 25, 0);
			})

			.start();

		removeAfter(ramShape, 800);
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, colors } = ctx;

		// ── Boost-evade sideways ───────────────────────────────────────────
		const evadeDist = 22;

		// Ghost at original position
		const ghost = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 14,
				ry: 7,
				fill: colors.primary,
				opacity: 0.35,
				style: 'pointer-events:none'
			},
			svg
		);

		// Side-dodge shape
		const evadeShape = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 14,
				ry: 7,
				fill: colors.primary,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);

		// Speed trail lines suggesting lateral boost
		const sideTrails: SVGLineElement[] = [];
		const offsets = [
			{ dx: -4, dy: -10 },
			{ dx: 4, dy: -10 },
			{ dx: -6, dy: 0 },
			{ dx: 6, dy: 0 },
			{ dx: -4, dy: 10 },
			{ dx: 4, dy: 10 }
		];
		for (const { dx, dy } of offsets) {
			const trail = el(
				'line',
				{
					x1: unit.x + dx,
					y1: unit.y + dy,
					x2: unit.x + dx + evadeDist,
					y2: unit.y + dy,
					stroke: ACCENT,
					'stroke-width': 1.5,
					'stroke-linecap': 'round',
					opacity: 0,
					style: 'pointer-events:none'
				},
				svg
			);
			sideTrails.push(trail);
		}

		// Dust/debris at evasion point
		const evadeRing = circle(svg, unit.x + evadeDist, unit.y, 6, {
			fill: 'none',
			stroke: ACCENT,
			'stroke-width': 1.5,
			opacity: 0,
			style: 'pointer-events:none'
		});

		timeline()
			// ── Phase 1: Ghost fades at start position ──────────────────
			.at(0, () => {
				animateRaf(
					300,
					(p) => {
						ghost.setAttribute('opacity', String(0.35 * (1 - p)));
					},
					() => ghost.remove()
				);

				// Trails flash on
				sideTrails.forEach((trail) => {
					animateRaf(200, (p) => {
						trail.setAttribute('opacity', String(0.6 * p));
					});
				});
			})

			// ── Phase 2: Unit blurs to side ───────────────────────────────
			.at(100, () => {
				animateRaf(
					250,
					(p) => {
						const easeOut = 1 - Math.pow(1 - p, 3);
						evadeShape.setAttribute('cx', String(unit.x + evadeDist * easeOut));
						evadeShape.setAttribute('opacity', String(0.5 * Math.sin(p * Math.PI)));
					},
					() => {
						animateRaf(
							300,
							(p) => {
								evadeShape.setAttribute('opacity', String(0.5 * (1 - p)));
							},
							() => evadeShape.remove()
						);
					}
				);
			})

			// ── Phase 3: Trails fade out ──────────────────────────────────
			.at(300, () => {
				sideTrails.forEach((trail) => {
					animateRaf(
						250,
						(p) => {
							trail.setAttribute('opacity', String(0.6 * (1 - p)));
						},
						() => trail.remove()
					);
				});
			})

			// ── Phase 4: Evade burst ring at new position ─────────────────
			.at(250, () => {
				animateRaf(
					400,
					(p) => {
						evadeRing.setAttribute('r', String(6 + 16 * p));
						evadeRing.setAttribute('opacity', String(0.7 * (1 - p)));
					},
					() => evadeRing.remove()
				);

				// Small sparks at evasion destination
				animSparks(svg, unit.x + evadeDist, unit.y, ACCENT, 6, 0);
			})

			// ── Phase 5: Status label ──────────────────────────────────────
			.at(400, () => {
				animStatusLabel(svg, unit.x, unit.y, 'RAPID EVADE', ACCENT, 0);
			})

			.start();

		removeAfter(ghost, 500);
		removeAfter(evadeShape, 800);
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Closest-range only (1 tile), small ram impact ─────────────────

		// Mini ram silhouette
		const ramDist = 12;
		const ramShape = el(
			'ellipse',
			{
				cx: unit.x,
				cy: unit.y,
				rx: 12,
				ry: 6,
				fill: ACCENT,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			// ── Reaction flash ────────────────────────────────────────────
			.at(200, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})

			// ── Quick lunge forward ───────────────────────────────────────
			.at(500, () => {
				animateRaf(
					180,
					(p) => {
						const easeOut = 1 - Math.pow(1 - p, 2);
						ramShape.setAttribute('cx', String(unit.x + ramDist * easeOut));
						ramShape.setAttribute('opacity', String(0.5 * Math.sin(p * Math.PI)));
					},
					() => {
						animateRaf(
							180,
							(p) => {
								ramShape.setAttribute('cx', String(unit.x + ramDist * (1 - p)));
								ramShape.setAttribute('opacity', String(0.5 * (1 - p)));
							},
							() => ramShape.remove()
						);
					}
				);
			})

			// ── Small ram impact at target ─────────────────────────────────
			.at(650, () => {
				animSparks(svg, target.x, target.y, colors.impact, 8, 0);
				animShockwave(svg, target.x, target.y, colors.impact, 0);
				// Smaller explosion for close-range ram
				const impactFlash = circle(svg, target.x, target.y, 6, {
					fill: ACCENT,
					opacity: 0.85,
					style: 'pointer-events:none'
				});
				animateRaf(
					300,
					(p) => {
						impactFlash.setAttribute('r', String(6 + 10 * p));
						impactFlash.setAttribute('opacity', String(0.85 * (1 - p)));
					},
					() => impactFlash.remove()
				);
			})

			// ── Damage number ──────────────────────────────────────────────
			.at(850, () => {
				animDamageNumber(svg, target.x, target.y, 18, 0);
			})

			.start();

		removeAfter(ramShape, 1200);
	}
};
