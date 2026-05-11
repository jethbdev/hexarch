import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireShell } from '../../../engine/projectiles';
import { animShockwave, animLandExplosion, animSparks } from '../../../engine/impacts';
import { animEMPWave } from '../../../engine/aoe';
import { animSonar, animMarkTarget } from '../../../engine/sonar';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import { floatText, screenFlash } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const antiAirProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, target } = ctx;
		if (!target) return;
		const accent = '#ffcc44';

		timeline()
			.at(0, () => {
				// Lock ring closes on target
				animMarkTarget(svg, target.x, target.y, accent, 0);
			})
			.at(400, () => {
				// Electric burst / EMP wave on target
				animEMPWave(svg, target.x, target.y, accent, 0);
				screenFlash(svg, accent, 0.1);
			})
			.at(700, () => {
				// Sparks at target for electrical disruption feel
				animSparks(svg, target.x, target.y, accent, 12, 0);
			})
			.at(900, () => {
				floatText(svg, target.x, target.y - 36, 'DRONE JAMMED', accent, 0);
				animStatusLabel(svg, target.x, target.y, 'JAMMED', accent, 0);
			})
			.start();
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Twin muzzle flashes at offset positions
		const leftOffX = unit.x - 6;
		const rightOffX = unit.x + 6;
		const muzzleY = unit.y - 4;

		timeline()
			.at(0, () => {
				// Left barrel muzzle flash
				animMuzzleFlash(svg, leftOffX, muzzleY, colors.primary, 0);
			})
			.at(60, () => {
				// Right barrel muzzle flash (slightly delayed for twin feel)
				animMuzzleFlash(svg, rightOffX, muzzleY, colors.primary, 0);
			})
			.at(120, () => {
				// Left shell — arcing to target
				fireShell(
					svg,
					leftOffX,
					muzzleY,
					target.x - 6,
					target.y,
					colors.primary,
					colors.secondary,
					0,
					() => {
						animLandExplosion(svg, target.x - 6, target.y, colors.impact, 0);
					}
				);
			})
			.at(180, () => {
				// Right shell — arcing to target, converging
				fireShell(
					svg,
					rightOffX,
					muzzleY,
					target.x + 6,
					target.y,
					colors.primary,
					colors.secondary,
					0,
					() => {
						animLandExplosion(svg, target.x + 6, target.y, colors.impact, 0);
					}
				);
			})
			.at(650, () => {
				// Combined central explosion where both shells converge
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animSparks(svg, target.x, target.y, colors.impact, 8, 0);
				animDamageNumber(svg, target.x, target.y, 30, 0);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		const accent = '#ffcc44';

		timeline()
			.at(0, () => {
				// Tracking radar — sonar-like scan rings
				animSonar(svg, unit.x, unit.y, accent, 2, 0);
			})
			.at(200, () => {
				// Shield ring materializes
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, accent, 0);

				// Incoming attack from enemy
				if (target) {
					setTimeout(() => {
						fireShell(svg, target.x, target.y, unit.x, unit.y, '#ff3355', '#cc2244', 0, () => {
							// Shield absorbs the hit
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, accent, 0);
						});
					}, 800);
				}
			})
			.at(500, () => {
				// Lock held confirmation
				animStatusLabel(svg, unit.x, unit.y, 'LOCK HELD', accent, 0);
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = '#ffcc44';

		// Twin-barrel burst — widest land reaction range (4 tiles)
		const leftOffX = unit.x - 5;
		const rightOffX = unit.x + 5;
		const muzzleY = unit.y - 3;

		timeline()
			.at(0, () => {
				// Reaction flash at unit
				animShockwave(svg, unit.x, unit.y, accent, 0);
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', accent, 0);
			})
			.at(300, () => {
				// Both barrels fire simultaneously for reaction burst
				animMuzzleFlash(svg, leftOffX, muzzleY, accent, 0);
				animMuzzleFlash(svg, rightOffX, muzzleY, accent, 0);
			})
			.at(400, () => {
				// Left shell to target
				fireShell(
					svg,
					leftOffX,
					muzzleY,
					target.x - 4,
					target.y,
					accent,
					colors.secondary,
					0,
					() => {
						animSparks(svg, target.x - 4, target.y, colors.impact, 6, 0);
					}
				);
			})
			.at(440, () => {
				// Right shell to target
				fireShell(
					svg,
					rightOffX,
					muzzleY,
					target.x + 4,
					target.y,
					accent,
					colors.secondary,
					0,
					() => {
						animSparks(svg, target.x + 4, target.y, colors.impact, 6, 0);
					}
				);
			})
			.at(900, () => {
				// Combined impact burst
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animDamageNumber(svg, target.x, target.y, 28, 0);
			})
			.start();
	}
};
