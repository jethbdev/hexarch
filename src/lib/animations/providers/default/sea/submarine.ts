import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { fireTorpedo, fireMissile } from '../../../engine/projectiles';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animDive, animStealthRipple } from '../../../engine/stealth';
import {
	animSplash,
	animRipple,
	animFoam,
	animWaterSurge,
	animDroplets
} from '../../../engine/water';
import { animScanBeam } from '../../../engine/sonar';
import { floatText, screenFlash } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const submarineProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, colors } = ctx;
		const accent = colors.primary;

		timeline()
			// Periscope scan line sweeps the area
			.at(0, () => animScanBeam(svg, unit.x, unit.y, accent, 0))
			// Water surface disturbances begin
			.at(400, () => {
				animRipple(svg, unit.x, unit.y, accent, 0);
				animWaterSurge(svg, unit.x, unit.y, 0);
			})
			// Unit sinks — shrinking circle dive animation
			.at(700, () => animDive(svg, null, unit.x, unit.y, accent, 0))
			// More water effects as the sub submerges
			.at(1000, () => {
				animDroplets(svg, unit.x, unit.y, 8, accent, 0);
				animRipple(svg, unit.x, unit.y, accent, 0);
			})
			// Foam lingers on the surface
			.at(1400, () => animFoam(svg, unit.x, unit.y, 5, 0))
			// "?" mystery marks float up
			.at(1200, () => {
				floatText(svg, unit.x - 12, unit.y - 20, '?', accent, 0);
				floatText(svg, unit.x + 10, unit.y - 26, '?', accent, 80);
				floatText(svg, unit.x - 4, unit.y - 34, '?', accent, 160);
			})
			// "SUBMERGED" text
			.at(1800, () => floatText(svg, unit.x, unit.y - 40, 'SUBMERGED', accent, 0))
			.start();

		// Brief screen tint for the dive
		screenFlash(svg, accent, 0.04);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Underwater trail ripple at launch point before torpedo appears
		timeline()
			.at(0, () => {
				// Bubble disturbance at launch point
				animRipple(svg, unit.x, unit.y, colors.primary, 0);
				animDroplets(svg, unit.x, unit.y, 4, colors.primary, 0);
			})
			.at(100, () =>
				fireTorpedo(svg, unit.x, unit.y - 4, target.x, target.y, colors.primary, 0, () => {
					// Impact splash at target
					animSplash(svg, target.x, target.y, colors.primary, 0);
					animRipple(svg, target.x, target.y, colors.primary, 50);
					animShockwave(svg, target.x, target.y, colors.impact, 80);
					animSparks(svg, target.x, target.y, colors.impact, 6, 100);
					animDamageNumber(svg, target.x, target.y, 30, 140);
				})
			)
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		const accent = colors.primary;

		timeline()
			// Unit begins diving to evade
			.at(0, () => {
				animDive(svg, null, unit.x, unit.y, accent, 0);
				floatText(svg, unit.x, unit.y - 30, 'DIVING...', accent, 0);
			})
			// Incoming missile reaches where the sub was — hits water instead
			.at(800, () => {
				if (target) {
					fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
						// Large splash where missile hits water (sub already gone)
						animSplash(svg, unit.x, unit.y, '#ff3355', 0);
						animRipple(svg, unit.x, unit.y, '#ff3355', 50);
						animDroplets(svg, unit.x, unit.y, 10, '#ff3355', 60);
						// Water surge from impact
						animWaterSurge(svg, unit.x, unit.y, 120);
					});
				}
			})
			// "EVADED!" float text
			.at(1600, () => {
				floatText(svg, unit.x, unit.y - 36, 'EVADED!', '#22ee88', 0);
				animStatusLabel(svg, unit.x, unit.y, 'EVADED!', '#22ee88', 100);
			})
			// Resurface briefly to show the unit survived
			.at(2200, () => animStealthRipple(svg, unit.x, unit.y, accent, 0))
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		timeline()
			// Stealth ripple appears — sub is surfacing from stealth
			.at(0, () => animStealthRipple(svg, unit.x, unit.y, colors.primary, 0))
			// Small water disturbance as sub surfaces to fire
			.at(200, () => {
				animRipple(svg, unit.x, unit.y, colors.primary, 0);
				animSplash(svg, unit.x, unit.y, colors.primary, 0);
			})
			// "OVERWATCH" label
			.at(500, () => floatText(svg, unit.x, unit.y - 34, '⚡ OVERWATCH', '#ffcc44', 0))
			// Torpedo fires at 2-tile range
			.at(900, () =>
				fireTorpedo(svg, unit.x, unit.y - 4, target.x, target.y, colors.primary, 0, () => {
					animSplash(svg, target.x, target.y, colors.primary, 0);
					animRipple(svg, target.x, target.y, colors.primary, 40);
					animShockwave(svg, target.x, target.y, colors.impact, 60);
					animDamageNumber(svg, target.x, target.y, 20, 100);
				})
			)
			.start();
	}
};
