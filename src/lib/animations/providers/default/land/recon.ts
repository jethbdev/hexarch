import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireMissile } from '../../../engine/projectiles';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animMarkTarget, animScanBeam } from '../../../engine/sonar';
import { floatText, screenFlash, el, circle, animateRaf } from '../../../engine/svgUtils';
import { animDamageNumber } from '../../../engine/floatText';

export const reconProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		timeline()
			.at(0, () => {
				// Scan beam sweep from unit toward target direction
				animScanBeam(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(400, () => {
				// Reticle brackets close in on target
				animMarkTarget(svg, target.x, target.y, colors.primary, 0);
			})
			.at(900, () => {
				// Ping burst flash at target
				const ping = circle(svg, target.x, target.y, 3, {
					fill: colors.primary,
					opacity: 0.95,
					style: 'pointer-events:none;'
				});
				animateRaf(
					300,
					(progress) => {
						ping.setAttribute('r', String(3 + 18 * progress));
						ping.setAttribute('opacity', String(0.95 * (1 - progress)));
					},
					() => ping.remove()
				);
			})
			.at(1000, () => {
				// Secondary smaller ping ring
				const ring = circle(svg, target.x, target.y, 2, {
					fill: 'none',
					stroke: colors.primary,
					'stroke-width': 1.5,
					opacity: 0.8,
					style: 'pointer-events:none;'
				});
				ring.style.transformOrigin = `${target.x}px ${target.y}px`;
				ring.style.animation = 'anim-shockwave 0.4s ease-out forwards';
				// Cleanup handled by animation
			})
			.at(1100, () => {
				// "MARKED! +DMG" float on target
				floatText(svg, target.x, target.y - 20, 'MARKED! +DMG', colors.primary, 0);
			})
			.start();

		// Brief screen tint on lock
		screenFlash(svg, colors.primary, 0.05);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		timeline()
			.at(0, () => {
				// Small quick muzzle flash — lighter than tank/artillery
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(60, () => {
				// Fast light projectile — recon fires a quick small missile
				fireMissile(svg, unit.x + 12, unit.y - 4, target.x - 8, target.y, colors.primary, 0, () => {
					// Light impact — sparks + small shockwave, no big explosion
					animSparks(svg, target.x, target.y, colors.impact, 8, 0);
					animShockwave(svg, target.x, target.y, colors.impact, 0);
				});
			})
			.at(500, () => {
				// Damage number — 20 DMG for recon's light shot
				animDamageNumber(svg, target.x, target.y, 20, 0);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, colors } = ctx;

		timeline()
			.at(0, () => {
				// Sprint-evade: unit shifts sideways via animated translation
				// Create a dodge indicator — brief ghost at original position
				const ghost = circle(svg, unit.x, unit.y, 14, {
					fill: colors.primary,
					opacity: 0.4,
					style: 'pointer-events:none;'
				});
				animateRaf(
					300,
					(progress) => {
						ghost.setAttribute('opacity', String(0.4 * (1 - progress)));
						ghost.setAttribute('r', String(14 + 10 * progress));
					},
					() => ghost.remove()
				);

				// Speed trail lines — 4 short dashes suggesting lateral movement
				const dashOffsets = [
					{ dx: -16, dy: -6 },
					{ dx: -18, dy: 0 },
					{ dx: -16, dy: 6 },
					{ dx: -14, dy: 10 }
				];
				for (const { dx, dy } of dashOffsets) {
					const trail = el(
						'line',
						{
							x1: unit.x + dx,
							y1: unit.y + dy,
							x2: unit.x + dx - 12,
							y2: unit.y + dy,
							stroke: colors.primary,
							'stroke-width': 1.5,
							'stroke-linecap': 'round',
							opacity: 0.7,
							style: 'pointer-events:none;'
						},
						svg
					);
					// Animate trail fading
					animateRaf(
						250,
						(progress) => {
							trail.setAttribute('opacity', String(0.7 * (1 - progress)));
						},
						() => trail.remove()
					);
				}

				// Unit repositioning circle — shows new position offset
				const evadeCircle = circle(svg, unit.x + 20, unit.y, 10, {
					fill: 'none',
					stroke: colors.primary,
					'stroke-width': 1.5,
					opacity: 0,
					style: 'pointer-events:none;'
				});
				animateRaf(
					200,
					(progress) => {
						evadeCircle.setAttribute('opacity', String(0.8 * progress));
						evadeCircle.setAttribute('r', String(6 + 4 * progress));
					},
					() => {
						// Then fade out
						animateRaf(
							300,
							(p) => {
								evadeCircle.setAttribute('opacity', String(0.8 * (1 - p)));
							},
							() => evadeCircle.remove()
						);
					}
				);
			})
			.at(200, () => {
				// "REPOSITIONING" float text
				floatText(svg, unit.x, unit.y - 32, 'REPOSITIONING', colors.primary, 0);
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		timeline()
			.at(0, () => {
				// Quick reaction flash at unit position
				const flash = circle(svg, unit.x, unit.y, 3, {
					fill: '#ffcc44',
					opacity: 0.9,
					style: 'pointer-events:none;'
				});
				animateRaf(
					200,
					(progress) => {
						flash.setAttribute('r', String(3 + 8 * progress));
						flash.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => flash.remove()
				);
			})
			.at(150, () => {
				// Lightest reaction text — fast
				floatText(svg, unit.x, unit.y - 30, '⚡ REACTION!', '#ffcc44', 0);
			})
			.at(400, () => {
				// Fast muzzle flash
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(480, () => {
				// Quick missile at 2-tile range — fast travel
				fireMissile(svg, unit.x + 10, unit.y - 2, target.x - 8, target.y, colors.primary, 0, () => {
					// Light impact — recon hits are quick and clean
					animSparks(svg, target.x, target.y, colors.impact, 6, 0);
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animDamageNumber(svg, target.x, target.y, 15, 0);
				});
			})
			.start();
	}
};
