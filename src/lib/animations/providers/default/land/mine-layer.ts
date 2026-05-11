import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animLandExplosion, animShockwave, animSparks } from '../../../engine/impacts';
import { animRipple } from '../../../engine/water';
import {
	floatText,
	screenFlash,
	el,
	circle,
	animateRaf,
	removeAfter
} from '../../../engine/svgUtils';
import { animDamageNumber } from '../../../engine/floatText';

const ACCENT = '#ffcc44';

export const mineLayerProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit } = ctx;

		// ── Mine icon drops to tile below unit ──────────────────────────────
		const mineStartY = unit.y - 8;
		const mineEndY = unit.y + 18;

		// Mine body — octagonal shape suggesting an explosive device
		const mineBody = el(
			'polygon',
			{
				points: `${unit.x - 6},${mineStartY} ${unit.x - 4},${mineStartY - 5} ${unit.x + 4},${mineStartY - 5} ${unit.x + 6},${mineStartY} ${unit.x + 6},${mineStartY + 4} ${unit.x + 4},${mineStartY + 6} ${unit.x - 4},${mineStartY + 6} ${unit.x - 6},${mineStartY + 4}`,
				fill: ACCENT,
				stroke: '#000000',
				'stroke-width': 0.8,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);

		// Mine center dot (detonator)
		const mineCenter = circle(svg, unit.x, mineStartY, 2.5, {
			fill: '#ff3300',
			opacity: 0,
			style: 'pointer-events:none'
		});

		// Warning glow around mine as it settles
		const mineGlow = circle(svg, unit.x, mineStartY, 8, {
			fill: 'none',
			stroke: ACCENT,
			'stroke-width': 1.5,
			opacity: 0,
			style: 'pointer-events:none'
		});

		timeline()
			// ── Unit pauses — brief flash to indicate action start ────────────
			.at(0, () => {
				screenFlash(svg, ACCENT, 0.06);
			})

			// ── Mine icon appears and drops ──────────────────────────────────
			.at(100, () => {
				// Fade mine in at start position
				animateRaf(150, (progress) => {
					mineBody.setAttribute('opacity', String(progress));
					mineCenter.setAttribute('opacity', String(progress));
					mineGlow.setAttribute('opacity', String(0.4 * progress));
				});
			})

			// ── Mine drops to tile below ─────────────────────────────────────
			.at(250, () => {
				animateRaf(400, (progress) => {
					// Ease-in-quad for dropping feel (accelerating downward)
					const easeIn = progress * progress;
					const currentY = mineStartY + (mineEndY - mineStartY) * easeIn;
					// Update mine body position
					const halfW = 6;
					const halfHUp = 5;
					const halfHDown = 6;
					mineBody.setAttribute(
						'points',
						`${unit.x - halfW},${currentY} ${unit.x - halfW + 2},${currentY - halfHUp} ${unit.x + halfW - 2},${currentY - halfHUp} ${unit.x + halfW},${currentY} ${unit.x + halfW},${currentY + halfHDown - 2} ${unit.x + halfW - 2},${currentY + halfHDown} ${unit.x - halfW + 2},${currentY + halfHDown} ${unit.x - halfW},${currentY + halfHDown - 2}`
					);
					mineCenter.setAttribute('cy', String(currentY));
					mineGlow.setAttribute('cy', String(currentY));
				});
			})

			// ── Mine lands — ripple on surface ────────────────────────────────
			.at(650, () => {
				// Impact flash at landing point
				const landFlash = circle(svg, unit.x, mineEndY, 4, {
					fill: ACCENT,
					opacity: 0.9,
					style: 'pointer-events:none'
				});
				animateRaf(
					250,
					(progress) => {
						landFlash.setAttribute('r', String(4 + 14 * progress));
						landFlash.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => landFlash.remove()
				);

				// Expanding ring ripple at the landing point
				animRipple(svg, unit.x, mineEndY, ACCENT, 0);

				// Small sparks on impact
				animSparks(svg, unit.x, mineEndY, ACCENT, 6, 0);
			})

			// ── Mine glow pulse settles ───────────────────────────────────────
			.at(700, () => {
				// Pulsing glow to indicate armed state
				animateRaf(600, (progress) => {
					const pulse = 0.3 + 0.3 * Math.sin(progress * Math.PI * 4);
					mineGlow.setAttribute('opacity', String(pulse));
					mineGlow.setAttribute('r', String(8 + 3 * Math.sin(progress * Math.PI * 3)));
				});
			})

			// ── Float text labels ─────────────────────────────────────────────
			.at(800, () => {
				floatText(svg, unit.x, unit.y - 38, 'MINE DEPLOYED!', ACCENT, 0);
			})
			.at(1000, () => {
				// Warning icon ⚠ above the mine
				floatText(svg, unit.x, mineEndY - 20, '⚠', ACCENT, 0);
			})
			.start();

		// Cleanup mine elements after animation completes
		removeAfter(mineBody, 1600);
		removeAfter(mineCenter, 1600);
		removeAfter(mineGlow, 1600);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Short range (2-tile) gun fire — standard missile ────────────────
		timeline()
			.at(0, () => {
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(80, () => {
				fireMissile(svg, unit.x + 12, unit.y, target.x - 8, target.y, colors.primary, 0, () => {
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 8, 0);
					animDamageNumber(svg, target.x, target.y, 18, 0);
				});
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;

		// ── Deploy mine between self and attacker ──────────────────────────
		// Compute midpoint between unit and attacker for mine placement
		const mineX = target ? (unit.x + target.x) / 2 : unit.x + 20;
		const mineY = target ? (unit.y + target.y) / 2 : unit.y;

		// Mine icon at midpoint
		const mineIcon = el(
			'polygon',
			{
				points: `${mineX - 5},${mineY} ${mineX - 3},${mineY - 4} ${mineX + 3},${mineY - 4} ${mineX + 5},${mineY} ${mineX + 5},${mineY + 3} ${mineX + 3},${mineY + 5} ${mineX - 3},${mineY + 5} ${mineX - 5},${mineY + 3}`,
				fill: ACCENT,
				stroke: '#000000',
				'stroke-width': 0.7,
				opacity: 0,
				style: 'pointer-events:none'
			},
			svg
		);
		const mineDot = circle(svg, mineX, mineY, 2, {
			fill: '#ff3300',
			opacity: 0,
			style: 'pointer-events:none'
		});

		// Warning glow ring around mine
		const mineRing = circle(svg, mineX, mineY, 10, {
			fill: 'none',
			stroke: ACCENT,
			'stroke-width': 1.5,
			opacity: 0,
			style: 'pointer-events:none'
		});

		timeline()
			// ── Mine deploys from unit toward midpoint ────────────────────────
			.at(0, () => {
				// Brief flash at unit as mine is released
				const deployFlash = circle(svg, unit.x, unit.y, 6, {
					fill: ACCENT,
					opacity: 0.7,
					style: 'pointer-events:none'
				});
				animateRaf(
					200,
					(progress) => {
						deployFlash.setAttribute('r', String(6 + 10 * progress));
						deployFlash.setAttribute('opacity', String(0.7 * (1 - progress)));
					},
					() => deployFlash.remove()
				);
			})

			// ── Mine travels to midpoint ──────────────────────────────────────
			.at(100, () => {
				animateRaf(400, (progress) => {
					const cx = unit.x + (mineX - unit.x) * progress;
					const cy = unit.y + (mineY - unit.y) * progress;
					const halfW = 5;
					mineIcon.setAttribute(
						'points',
						`${cx - halfW},${cy} ${cx - 3},${cy - 4} ${cx + 3},${cy - 4} ${cx + halfW},${cy} ${cx + halfW},${cy + 3} ${cx + 3},${cy + 5} ${cx - 3},${cy + 5} ${cx - halfW},${cy + 3}`
					);
					mineDot.setAttribute('cx', String(cx));
					mineDot.setAttribute('cy', String(cy));
					mineRing.setAttribute('cx', String(cx));
					mineRing.setAttribute('cy', String(cy));

					// Fade in as it travels
					mineIcon.setAttribute('opacity', String(progress));
					mineDot.setAttribute('opacity', String(progress));
					mineRing.setAttribute('opacity', String(0.3 * progress));
				});
			})

			// ── Mine settles — armed indicator ────────────────────────────────
			.at(500, () => {
				// Pulsing armed glow
				animateRaf(500, (progress) => {
					const pulse = 0.3 + 0.3 * Math.sin(progress * Math.PI * 4);
					mineRing.setAttribute('opacity', String(pulse));
				});

				animRipple(svg, mineX, mineY, ACCENT, 0);
			})

			// ── Attacker hits the mine — EXPLOSION ────────────────────────────
			.at(1000, () => {
				// Big explosion at mine position
				animLandExplosion(svg, mineX, mineY, colors.impact, 0);
				animShockwave(svg, mineX, mineY, ACCENT, 0);
				screenFlash(svg, ACCENT, 0.12);

				// Remove mine icon (consumed in explosion)
				mineIcon.setAttribute('opacity', '0');
				mineDot.setAttribute('opacity', '0');
				mineRing.setAttribute('opacity', '0');

				// Damage sparks from explosion
				if (target) {
					animSparks(svg, target.x, target.y, colors.impact, 12, 0);
					animDamageNumber(svg, target.x, target.y, 25, 0);
				}
			})

			// ── Float text ─────────────────────────────────────────────────────
			.at(1100, () => {
				floatText(svg, mineX, mineY - 36, 'MINE DETONATED!', ACCENT, 0);
			})
			.start();

		// Cleanup
		removeAfter(mineIcon, 2200);
		removeAfter(mineDot, 2200);
		removeAfter(mineRing, 2200);
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Mine detonation on enemy movement ──────────────────────────────
		// The mine explodes where the enemy entered range
		const mineX = target.x;
		const mineY = target.y;

		timeline()
			// ── Brief warning flash at mine location ──────────────────────────
			.at(0, () => {
				const warning = circle(svg, mineX, mineY, 4, {
					fill: ACCENT,
					opacity: 0.9,
					style: 'pointer-events:none'
				});
				animateRaf(
					200,
					(progress) => {
						warning.setAttribute('r', String(4 + 10 * progress));
						warning.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => warning.remove()
				);
			})

			// ── Reaction flash ────────────────────────────────────────────────
			.at(200, () => {
				animShockwave(svg, mineX, mineY, '#ffcc44', 0);
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})

			// ── Mine detonation explosion burst ───────────────────────────────
			.at(350, () => {
				// Primary explosion where enemy entered range
				animLandExplosion(svg, mineX, mineY, colors.impact, 0);

				// Secondary burst ring
				const burstRing = circle(svg, mineX, mineY, 5, {
					fill: 'none',
					stroke: ACCENT,
					'stroke-width': 3,
					opacity: 0.9,
					style: 'pointer-events:none'
				});
				animateRaf(
					400,
					(progress) => {
						burstRing.setAttribute('r', String(5 + 25 * progress));
						burstRing.setAttribute('opacity', String(0.9 * (1 - progress)));
						burstRing.setAttribute('stroke-width', String(3 * (1 - progress)));
					},
					() => burstRing.remove()
				);

				// Scattered debris sparks from the mine
				animSparks(svg, mineX, mineY, ACCENT, 14, 0);
				animSparks(svg, mineX, mineY, colors.impact, 8, 50);

				screenFlash(svg, colors.impact, 0.1);
			})

			// ── Lingering smoke ring at detonation point ──────────────────────
			.at(600, () => {
				const smoke = circle(svg, mineX, mineY, 10, {
					fill: '#888888',
					opacity: 0.3,
					style: 'pointer-events:none'
				});
				animateRaf(
					500,
					(progress) => {
						smoke.setAttribute('r', String(10 + 20 * progress));
						smoke.setAttribute('opacity', String(0.3 * (1 - progress)));
					},
					() => smoke.remove()
				);
			})

			// ── Damage number on enemy position ────────────────────────────────
			.at(800, () => {
				animDamageNumber(svg, mineX, mineY, 22, 0);
			})

			// ── "MINE DETONATED!" float at mine position ──────────────────────
			.at(900, () => {
				floatText(svg, mineX, mineY - 36, 'MINE DETONATED!', ACCENT, 0);
			})
			.start();
	}
};
