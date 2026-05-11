import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireShell } from '../../../engine/projectiles';
import { animLandExplosion, animShockwave, animSparks } from '../../../engine/impacts';
import { animClusterStrike } from '../../../engine/aoe';
import { floatText, screenFlash } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const artilleryProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		// Cluster Strike — shells fan out to each AoE hex with individual explosions
		timeline()
			.at(0, () => {
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(120, () => {
				animClusterStrike(svg, unit.x, unit.y, aoeHexes, 0);
			})
			.at(500, () => {
				screenFlash(svg, colors.primary, 0.1);
			})
			.at(700, () => {
				floatText(svg, unit.x, unit.y - 36, 'CLUSTER STRIKE!', colors.primary, 0);
			})
			.start();

		// Damage numbers on each AoE hex staggered by the cluster timing
		aoeHexes.forEach((hex, i) => {
			const impactTime = 120 + i * 150 + 500; // shell travel time ~500ms
			timeline()
				.at(impactTime, () => {
					animDamageNumber(svg, hex.x, hex.y, 15, 0);
				})
				.start();
		});
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		// Long arc (5-tile) parabolic shell with peak glow → land explosion
		timeline()
			.at(0, () => {
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(100, () => {
				fireShell(svg, unit.x, unit.y, target.x, target.y, colors.primary, colors.secondary, 0, () => {
					animLandExplosion(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 12, 0);
					animDamageNumber(svg, target.x, target.y, 30, 0);
				});
			})
			.at(350, () => {
				screenFlash(svg, colors.impact, 0.08);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		// Pivot barrel to cover attacker, shell fires on attacker even while defending
		timeline()
			.at(0, () => {
				// Pivot flash — barrel repositioning
				animSparks(svg, unit.x, unit.y, colors.secondary, 4, 0);
			})
			.at(150, () => {
				animStatusLabel(svg, unit.x, unit.y, 'COUNTER!', colors.primary, 0);
			})
			.at(400, () => {
				if (target) {
					animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
					fireShell(svg, unit.x, unit.y, target.x, target.y, colors.primary, colors.secondary, 0, () => {
						animLandExplosion(svg, target.x, target.y, colors.impact, 0);
						animSparks(svg, target.x, target.y, colors.impact, 8, 0);
						animDamageNumber(svg, target.x, target.y, 18, 0);
					});
				}
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		// Long-range arc shell reaction at 5-tile range
		timeline()
			.at(200, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
			})
			.at(500, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})
			.at(750, () => {
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(850, () => {
				fireShell(svg, unit.x, unit.y, target.x, target.y, colors.primary, colors.secondary, 0, () => {
					animLandExplosion(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 10, 0);
					animDamageNumber(svg, target.x, target.y, 22, 0);
				});
			})
			.at(1350, () => {
				screenFlash(svg, colors.impact, 0.06);
			})
			.start();
	}
};
