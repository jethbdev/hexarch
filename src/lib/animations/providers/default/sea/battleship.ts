import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animNavalExplosion, animShockwave, animSparks } from '../../../engine/impacts';
import { animNavalBarrage } from '../../../engine/aoe';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import { floatText, screenFlash, circle, removeAfter } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const battleshipProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		if (aoeHexes.length === 0) {
			// Single-target fallback: muzzle flash + single missile + explosion
			timeline()
				.at(0, () => animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0))
				.at(600, () => floatText(svg, unit.x, unit.y - 36, 'NAVAL BARRAGE', colors.primary, 0))
				.start();
			return;
		}
		// Naval Barrage: fire missile to each AoE hex in sequence (200ms intervals)
		timeline()
			.at(0, () => animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0))
			.at(150, () => animNavalBarrage(svg, unit.x, unit.y, aoeHexes, colors.primary, 200))
			.at(150 + aoeHexes.length * 200 + 200, () => {
				floatText(svg, unit.x, unit.y - 36, 'NAVAL BARRAGE', colors.primary, 0);
			})
			.start();
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		timeline()
			.at(0, () => {
				// Heavy muzzle flash — two bursts for the battleship's large guns
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
				animMuzzleFlash(svg, unit.x - 6, unit.y + 4, colors.secondary, 60);
			})
			.at(120, () =>
				fireMissile(svg, unit.x + 16, unit.y, target.x - 14, target.y, colors.primary, 0, () => {
					// Heavy explosion at target
					animNavalExplosion(svg, target.x, target.y, colors.impact, 0);
					animShockwave(svg, target.x, target.y, colors.impact, 80);
					animSparks(svg, target.x, target.y, colors.impact, 12, 100);
					animDamageNumber(svg, target.x, target.y, 45, 150);
				})
			)
			.start();
		// Screen flash on heavy impact
		setTimeout(() => screenFlash(svg, colors.impact, 0.12), 520);
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		const shieldColor = colors.primary;

		timeline()
			.at(0, () => {
				// Primary shield hex
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, shieldColor, 0);

				// Extra thick outer ring for fortress feel
				const outerRing = circle(svg, unit.x, unit.y, 26, {
					fill: 'none',
					stroke: shieldColor,
					'stroke-width': 3,
					opacity: 0,
					style: 'pointer-events:none; transition: opacity 0.4s ease-out;'
				});
				setTimeout(() => {
					outerRing.style.opacity = '0.6';
				}, 50);

				// Incoming missile after shield materializes
				if (target) {
					setTimeout(() => {
						fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, shieldColor, 0);
							// Flash the outer ring on absorb
							outerRing.setAttribute('stroke-width', '5');
							outerRing.style.opacity = '1';
							setTimeout(() => {
								outerRing.setAttribute('stroke-width', '3');
								outerRing.style.opacity = '0';
							}, 400);
							animStatusLabel(svg, unit.x, unit.y, 'TANK!', '#22ee88', 80);
						});
					}, 700);
				}

				// Remove outer ring after animation
				removeAfter(outerRing, 2000);
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		timeline()
			.at(0, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			.at(200, () => animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0))
			.at(600, () => floatText(svg, unit.x, unit.y - 34, '⚡ ZONE DENIED!', '#ffcc44', 0))
			.at(900, () =>
				fireMissile(svg, unit.x + 16, unit.y, target.x - 14, target.y, colors.primary, 0, () => {
					animNavalExplosion(svg, target.x, target.y, colors.impact, 0);
					animShockwave(svg, target.x, target.y, colors.impact, 60);
					animDamageNumber(svg, target.x, target.y, 35, 100);
				})
			)
			.start();
	}
};
