import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animSonar, animRevealFlash } from '../../../engine/sonar';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import { floatText, screenFlash } from '../../../engine/svgUtils';
import { animDamageNumber } from '../../../engine/floatText';

export const destroyerProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		timeline()
			.at(0, () => animSonar(svg, unit.x, unit.y, colors.primary, 4, 0))
			.at(350, () => animRevealFlash(svg, aoeHexes, '#22ee88', 0))
			.at(600, () => floatText(svg, unit.x, unit.y - 36, 'SONAR SWEEP', colors.primary, 0))
			.start();
		screenFlash(svg, colors.primary, 0.06);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		timeline()
			.at(0, () => animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0))
			.at(80, () =>
				fireMissile(svg, unit.x + 14, unit.y, target.x - 12, target.y, colors.primary, 0, () => {
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 10, 0);
					animDamageNumber(svg, target.x, target.y, 25, 80);
				})
			)
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		timeline()
			.at(60, () => {
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, '#22ee88', 0);
				if (target) {
					setTimeout(() => {
						fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, '#22ee88', 0);
						});
					}, 700);
				}
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		timeline()
			.at(250, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			.at(830, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})
			.at(1100, () =>
				fireMissile(svg, unit.x + 16, unit.y, target.x - 12, target.y, '#ffcc44', 0, () => {
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animDamageNumber(svg, target.x, target.y, 25, 80);
				})
			)
			.start();
	}
};
