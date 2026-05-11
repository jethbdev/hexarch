import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireShell } from '../../../engine/projectiles';
import { animShockwave, animLandExplosion, animSparks } from '../../../engine/impacts';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import { floatText, screenFlash, el, animateRaf, removeAfter } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

const ACCENT = '#3b82f6';

export const tankProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		const primary = colors.primary;

		// ── Charge forward translate effect ────────────────────────────────
		// Create a tank silhouette that lunges forward then settles back
		const pushDist = 18;
		const tankShape = el(
			'rect',
			{
				x: unit.x - 12,
				y: unit.y - 6,
				width: 24,
				height: 12,
				rx: 3,
				fill: primary,
				opacity: 0.65,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			.at(0, () => {
				// Initial lunge forward
				animateRaf(300, (progress) => {
					const easeOut = 1 - Math.pow(1 - progress, 3);
					const tx = pushDist * easeOut;
					tankShape.setAttribute('transform', `translate(${tx}, 0)`);
				});
			})
			.at(300, () => {
				// Settle back
				animateRaf(250, (progress) => {
					const easeIn = progress * progress;
					const tx = pushDist * (1 - easeIn);
					tankShape.setAttribute('transform', `translate(${tx}, 0)`);
				});
			})
			.at(100, () => {
				// Screen shake feel
				screenFlash(svg, primary, 0.08);
			})
			// ── Shield flicker on flanking hex positions ──────────────────────
			.at(200, () => {
				aoeHexes.forEach((hex, i) => {
					const flicker = el(
						'circle',
						{
							cx: hex.x,
							cy: hex.y,
							r: 16,
							fill: 'none',
							stroke: primary,
							'stroke-width': 2.5,
							opacity: 0,
							style: 'pointer-events:none'
						},
						svg
					);
					// Staggered flicker per hex
					animateRaf(350, (p) => {
						flicker.setAttribute('opacity', String(0.7 * Math.sin(p * Math.PI)));
						flicker.setAttribute('r', String(16 + 6 * p));
					});
					removeAfter(flicker, 400 + i * 50);
				});
			})
			// ── Float text ───────────────────────────────────────────────────
			.at(400, () => floatText(svg, unit.x, unit.y - 38, 'PUSH THROUGH!', ACCENT, 0))
			.start();

		// Cleanup tank shape
		removeAfter(tankShape, 800);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		timeline()
			// ── Barrel flash ──────────────────────────────────────────────────
			.at(0, () => animMuzzleFlash(svg, unit.x + 14, unit.y, colors.primary, 0))

			// ── Arc shell toward target ───────────────────────────────────────
			.at(100, () => {
				fireShell(
					svg,
					unit.x + 14,
					unit.y,
					target.x,
					target.y,
					colors.primary,
					'#ffffff',
					0,
					() => {
						// ── Land explosion + debris on impact ───────────────────────
						animLandExplosion(svg, target.x, target.y, colors.impact, 0);
						animSparks(svg, target.x, target.y, colors.impact, 8, 0);
						animDamageNumber(svg, target.x, target.y, 40, 0);
					}
				);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;

		timeline()
			// ── Heavy armor stance — thick shield ring ───────────────────────
			.at(60, () => {
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, ACCENT, 0);

				// ── If incoming attack exists, absorb it ────────────────────────
				if (target) {
					setTimeout(() => {
						fireShell(svg, target.x, target.y, unit.x, unit.y, '#ff3355', '#ff6666', 0, () => {
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, ACCENT, 0);
						});
					}, 700);
				}
			})

			// ── "ARMOR HOLD" float ────────────────────────────────────────────
			.at(150, () => animStatusLabel(svg, unit.x, unit.y, 'ARMOR HOLD', ACCENT, 0))
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Barrel swing indicator ──────────────────────────────────────────
		const swingArc = el(
			'path',
			{
				d: `M ${unit.x - 8} ${unit.y} A 16 16 0 0 1 ${unit.x + 8} ${unit.y}`,
				fill: 'none',
				stroke: '#ffcc44',
				'stroke-width': 2,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);

		timeline()
			// ── Reaction flash ────────────────────────────────────────────────
			.at(250, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
				animateRaf(200, (p) => {
					swingArc.setAttribute('opacity', String(0.8 * (1 - p)));
				});
			})
			.at(500, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})

			// ── Barrel swing + arc shell at 2-tile range ─────────────────────
			.at(700, () => {
				animMuzzleFlash(svg, unit.x + 14, unit.y, '#ffcc44', 0);
				fireShell(svg, unit.x + 14, unit.y, target.x, target.y, '#ffcc44', '#ffcc44', 0, () => {
					animLandExplosion(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, '#ffcc44', 6, 0);
					animDamageNumber(svg, target.x, target.y, 20, 0);
				});
			})
			.start();

		removeAfter(swingArc, 700);
	}
};
