import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireDroneMissile, fireMissile } from '../../../engine/projectiles';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animAoERing } from '../../../engine/aoe';
import { animRevealFlash } from '../../../engine/sonar';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import { floatText, screenFlash, circle, removeAfter, animateRaf } from '../../../engine/svgUtils';
import { animDamageNumber } from '../../../engine/floatText';

export const carrierProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		const accent = colors.primary;

		if (aoeHexes.length === 0) {
			// Single-target fallback: launch one drone, reveal single hex
			timeline()
				.at(0, () => animMuzzleFlash(svg, unit.x, unit.y - 10, accent, 0))
				.at(200, () =>
					fireDroneMissile(svg, unit.x, unit.y - 16, unit.x, unit.y - 60, accent, 0, () => {
						// Drone reaches altitude, then arcs down to center
					})
				)
				.at(600, () => animAoERing(svg, unit.x, unit.y, 30, accent, 0))
				.at(800, () => floatText(svg, unit.x, unit.y - 36, 'DRONE RECON', accent, 0))
				.start();
			return;
		}

		// Drone Recon: launch drones upward, arc to each AoE hex, reveal tiles
		timeline()
			// Muzzle flash as drones launch
			.at(0, () => animMuzzleFlash(svg, unit.x, unit.y - 8, accent, 0))
			// Launch drone missiles to each AoE hex in staggered sequence
			.at(200, () => {
				aoeHexes.forEach((hex, i) => {
					fireDroneMissile(svg, unit.x, unit.y - 16, hex.x, hex.y, accent, i * 120, () => {
						// Small impact reveal at each hex
						const reveal = circle(svg, hex.x, hex.y, 8, {
							fill: accent,
							opacity: 0.6,
							style: 'pointer-events:none'
						});
						reveal.style.animation = 'anim-impact-pop 0.4s ease-out forwards';
						removeAfter(reveal, 450);
					});
				});
			})
			// Reveal flash on all AoE hexes once drones arrive
			.at(200 + aoeHexes.length * 120 + 300, () => {
				animRevealFlash(svg, aoeHexes, '#22ee88', 0);
			})
			// Central AoE ring
			.at(200 + aoeHexes.length * 120 + 200, () => {
				animAoERing(svg, unit.x, unit.y, 50, accent, 0);
			})
			// "DRONE RECON" float text
			.at(200 + aoeHexes.length * 120 + 500, () => {
				floatText(svg, unit.x, unit.y - 40, 'DRONE RECON', accent, 0);
			})
			.start();

		screenFlash(svg, accent, 0.05);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Close defense armament (1-tile range) — rapid muzzle flash + direct impact
		timeline()
			.at(0, () => {
				// Muzzle flash at the carrier position — close range burst
				animMuzzleFlash(svg, unit.x, unit.y, colors.primary, 0);
			})
			.at(80, () => {
				// Fast projectile to nearby target (short range, so fast travel)
				fireMissile(svg, unit.x + 10, unit.y, target.x - 8, target.y, colors.primary, 0, () => {
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 6, 0);
					animDamageNumber(svg, target.x, target.y, 15, 60);
				});
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		const shieldColor = colors.primary;

		timeline()
			.at(0, () => {
				// Primary shield ring materializes
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, shieldColor, 0);

				// Drone escort — small drones circling the carrier as defensive escort
				const droneCount = 3;
				const drones: SVGCircleElement[] = [];
				for (let i = 0; i < droneCount; i++) {
					const angle = (Math.PI * 2 * i) / droneCount;
					const orbitR = 28;
					const dx = Math.cos(angle) * orbitR;
					const dy = Math.sin(angle) * orbitR;
					const drone = circle(svg, unit.x + dx, unit.y + dy, 3, {
						fill: '#22ee88',
						opacity: 0.8,
						style: 'pointer-events:none'
					});
					drones.push(drone);
				}

				// Animate drones orbiting the carrier
				const orbitDuration = 1200;
				const orbitR = 28;
				animateRaf(
					orbitDuration,
					(progress) => {
						drones.forEach((drone, i) => {
							const baseAngle = (Math.PI * 2 * i) / droneCount;
							const angle = baseAngle + progress * Math.PI * 2;
							const dx = Math.cos(angle) * orbitR;
							const dy = Math.sin(angle) * orbitR;
							drone.setAttribute('cx', String(unit.x + dx));
							drone.setAttribute('cy', String(unit.y + dy));
							drone.setAttribute('opacity', String(0.8 * (1 - progress * 0.3)));
						});
					},
					() => {
						drones.forEach((d) => d.remove());
					}
				);

				// "ESCORT ACTIVE" float text
				floatText(svg, unit.x, unit.y - 44, 'ESCORT ACTIVE', '#22ee88', 300);

				// Incoming missile from attacker
				if (target) {
					setTimeout(() => {
						fireMissile(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, shieldColor, 0);
							// Drone burst outward on absorb
							drones.forEach((drone, i) => {
								const baseAngle = (Math.PI * 2 * i) / droneCount;
								const burstDist = 40;
								drone.setAttribute('cx', String(unit.x + Math.cos(baseAngle) * burstDist));
								drone.setAttribute('cy', String(unit.y + Math.sin(baseAngle) * burstDist));
								drone.setAttribute('opacity', '0');
							});
						});
					}, 700);
				}
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// 1-tile melee reaction — small muzzle burst, target shakes
		timeline()
			.at(0, () => {
				// Small muzzle burst at carrier position
				animMuzzleFlash(svg, unit.x + 8, unit.y, colors.primary, 0);
			})
			.at(400, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})
			// Very fast short-range projectile for 1-tile reaction
			.at(600, () =>
				fireMissile(svg, unit.x + 10, unit.y, target.x - 6, target.y, colors.primary, 0, () => {
					// Small impact — target shakes
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animSparks(svg, target.x, target.y, colors.impact, 4, 0);
					animDamageNumber(svg, target.x, target.y, 10, 40);
				})
			)
			.start();
	}
};
