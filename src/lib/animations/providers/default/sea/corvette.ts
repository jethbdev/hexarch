import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animEMPWave } from '../../../engine/aoe';
import { animSplash, animRipple } from '../../../engine/water';
import {
	floatText,
	screenFlash,
	circle,
	el,
	removeAfter,
	animateRaf
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const corvetteProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, colors } = ctx;
		const accent = colors.primary;

		// EMP Pulse — electric ripple wave expands outward → "EMP!" flash → brief desaturation
		timeline()
			.at(0, () => {
				// Central pulse before wave expands
				const pulse = circle(svg, unit.x, unit.y, 3, {
					fill: accent,
					opacity: 0.95,
					style: 'pointer-events:none'
				});
				animateRaf(
					300,
					(progress) => {
						pulse.setAttribute('r', String(3 + 15 * progress));
						pulse.setAttribute('opacity', String(0.95 * (1 - progress)));
					},
					() => pulse.remove()
				);
			})
			.at(100, () => animEMPWave(svg, unit.x, unit.y, accent, 0))
			.at(600, () => {
				floatText(svg, unit.x, unit.y - 36, '⚡ EMP!', accent, 0);
				animStatusLabel(svg, unit.x, unit.y, 'EMP!', accent, 80);
			})
			.start();

		// Brief desaturation flash across the screen
		screenFlash(svg, accent, 0.1);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Fast, light naval missile — quicker than battleship
		timeline()
			.at(0, () => animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0))
			.at(60, () =>
				fireMissile(svg, unit.x + 12, unit.y, target.x - 10, target.y, colors.primary, 0, () => {
					// Lighter impact than battleship — smaller shockwave, fewer sparks
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 6, 0);
					animDamageNumber(svg, target.x, target.y, 20, 60);
				})
			)
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		const accent = '#00e5ff';

		timeline()
			.at(0, () => {
				// ── Speed-dodge: unit streaks to the side and back ──────────────
				// Create a ghost blur showing the dodge direction (shift right)
				const dodgeOffsetX = 30;
				const dodgeDuration = 300;

				// Ghost image of unit moving sideways (streak effect)
				const ghost = circle(svg, unit.x, unit.y, 14, {
					fill: accent,
					opacity: 0.4,
					style: 'pointer-events:none; filter: blur(3px);'
				});
				animateRaf(
					dodgeDuration,
					(progress) => {
						// Ghost slides right quickly
						const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
						ghost.setAttribute('cx', String(unit.x + dodgeOffsetX * eased));
						ghost.setAttribute('opacity', String(0.4 * (1 - progress)));
					},
					() => ghost.remove()
				);

				// Speed trail lines — horizontal streaks
				for (let i = 0; i < 3; i++) {
					const trailY = unit.y - 8 + i * 8;
					const trail = el(
						'line',
						{
							x1: unit.x - 10,
							y1: trailY,
							x2: unit.x + dodgeOffsetX - 5,
							y2: trailY,
							stroke: accent,
							'stroke-width': 1.5 - i * 0.3,
							opacity: 0.6,
							style: 'pointer-events:none'
						},
						svg
					);
					trail.style.transition = 'opacity 0.4s ease-out';
					setTimeout(() => {
						trail.setAttribute('opacity', '0');
					}, 200);
					removeAfter(trail, 650);
				}

				// "DODGED!" text appears
				floatText(svg, unit.x, unit.y - 40, 'DODGED!', '#22ee88', 400);
				animStatusLabel(svg, unit.x, unit.y, 'DODGED!', '#22ee88', 500);

				// ── Attacker's missile hits water where the unit WAS ─────────────
				if (target) {
					setTimeout(() => {
						fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							// Missile impacts empty water — splash only, no unit damage visual
							animSplash(svg, unit.x, unit.y, '#ff3355', 0);
							animRipple(svg, unit.x, unit.y, '#ff3355', 50);
							// Small shockwave on water surface
							const waterBurst = circle(svg, unit.x, unit.y, 4, {
								fill: 'none',
								stroke: '#ff3355',
								'stroke-width': 1.5,
								opacity: 0.7,
								style: 'pointer-events:none'
							});
							waterBurst.style.animation = 'anim-shockwave 0.5s ease-out forwards';
							removeAfter(waterBurst, 550);
						});
					}, 500);
				}

				// ── Return streak — unit slides back ────────────────────────────
				const returnGhost = circle(svg, unit.x + dodgeOffsetX, unit.y, 14, {
					fill: accent,
					opacity: 0,
					style: 'pointer-events:none; filter: blur(2px);'
				});
				setTimeout(() => {
					animateRaf(
						250,
						(progress) => {
							const eased = progress * progress; // ease-in
							returnGhost.setAttribute('cx', String(unit.x + dodgeOffsetX * (1 - eased)));
							returnGhost.setAttribute('opacity', String(0.3 * (1 - progress)));
						},
						() => returnGhost.remove()
					);
				}, 800);
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = '#00e5ff';

		// Fast missile reaction with cyan trail
		timeline()
			.at(0, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			.at(200, () => animMuzzleFlash(svg, unit.x, unit.y, accent, 0))
			.at(600, () => floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0))
			.at(900, () =>
				fireMissile(svg, unit.x + 12, unit.y, target.x - 10, target.y, accent, 0, () => {
					// Fast, sharp impact
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, accent, 8, 0);
					animDamageNumber(svg, target.x, target.y, 18, 80);
				})
			)
			.start();
	}
};
