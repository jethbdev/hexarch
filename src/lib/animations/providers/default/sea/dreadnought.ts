import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animMuzzleFlash, fireShell, fireSiegeBolt } from '../../../engine/projectiles';
import { animNavalExplosion, animShockwave, animSparks } from '../../../engine/impacts';
import { animAoERing } from '../../../engine/aoe';
import { animShieldRing, animShieldAbsorb } from '../../../engine/shields';
import {
	floatText,
	screenFlash,
	circle,
	el,
	removeAfter,
	animateRaf
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel, animCriticalHit } from '../../../engine/floatText';

export const dreadnoughtProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		const accent = '#ff7722';

		// ── Charge-up glow that grows at the muzzle ──────────────────────────
		// Phase 1: Growing energy orb at the unit position
		const chargeOrb = circle(svg, unit.x, unit.y, 2, {
			fill: accent,
			opacity: 0.6,
			style: 'pointer-events:none'
		});

		// Phase 2: Secondary inner glow
		const chargeCore = circle(svg, unit.x, unit.y, 1, {
			fill: '#ffffff',
			opacity: 0.9,
			style: 'pointer-events:none'
		});

		// Phase 3: Pulsing ring around the charge
		const chargeRing = circle(svg, unit.x, unit.y, 8, {
			fill: 'none',
			stroke: accent,
			'stroke-width': 2,
			opacity: 0,
			style: 'pointer-events:none'
		});

		// Animate the charge-up over ~800ms
		animateRaf(800, (progress) => {
			// Orb grows from tiny to large
			chargeOrb.setAttribute('r', String(2 + 14 * progress));
			chargeOrb.setAttribute('opacity', String(0.6 + 0.3 * progress));

			// Core grows slower, stays bright
			chargeCore.setAttribute('r', String(1 + 6 * progress));
			chargeCore.setAttribute('opacity', String(0.9));

			// Pulsing ring expands with energy
			const pulse = 1 + 0.3 * Math.sin(progress * Math.PI * 4);
			chargeRing.setAttribute('r', String((8 + 20 * progress) * pulse));
			chargeRing.setAttribute('opacity', String(0.7 * progress));
			chargeRing.setAttribute('stroke-width', String(2 + 2 * progress));
		});

		timeline()
			// Brief screen shake precursor at 700ms
			.at(700, () => screenFlash(svg, accent, 0.08))
			// Fire the siege bolt once charge is complete
			.at(850, () => {
				// Remove charge elements
				chargeOrb.remove();
				chargeCore.remove();
				chargeRing.remove();

				// Muzzle flash on fire
				animMuzzleFlash(svg, unit.x, unit.y, accent, 0);
				animMuzzleFlash(svg, unit.x - 4, unit.y + 3, '#ffaa44', 40);

				// Fire siege bolt to first AoE hex (or center if none)
				const targetPos = aoeHexes.length > 0 ? aoeHexes[0] : unit;
				fireSiegeBolt(svg, unit.x + 16, unit.y, targetPos.x, targetPos.y, accent, 0, () => {
					// ── Massive explosion at impact ──────────────────────────────
					animNavalExplosion(svg, targetPos.x, targetPos.y, colors.impact, 0);
					animShockwave(svg, targetPos.x, targetPos.y, colors.impact, 60);
					animShockwave(svg, targetPos.x, targetPos.y, accent, 120);
					animSparks(svg, targetPos.x, targetPos.y, accent, 14, 80);

					// Secondary explosions on remaining AoE hexes
					if (aoeHexes.length > 1) {
						aoeHexes.slice(1).forEach((hex, i) => {
							setTimeout(
								() => {
									animNavalExplosion(svg, hex.x, hex.y, colors.impact, 0);
									animShockwave(svg, hex.x, hex.y, colors.impact, 0);
									animSparks(svg, hex.x, hex.y, accent, 8, 0);
								},
								100 + i * 120
							);
						});
					}

					// AoE ring expands outward from the main impact
					animAoERing(svg, targetPos.x, targetPos.y, 60, accent, 200);
				});

				// Heavy screen flash on bolt impact
				setTimeout(() => screenFlash(svg, accent, 0.18), 850 + 700);
			})
			// "APOCALYPSE CANNON" label
			.at(1600, () => floatText(svg, unit.x, unit.y - 42, 'APOCALYPSE CANNON', accent, 0))
			.start();
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = '#ff7722';

		// Large naval gun fires — heavy muzzle flash + smoke → large shell arcs → heavy explosion
		timeline()
			// Phase 1: Heavy muzzle flash (double burst for the dreadnought's massive guns)
			.at(0, () => {
				animMuzzleFlash(svg, unit.x, unit.y, accent, 0);
				// Secondary muzzle flash slightly offset for twin barrels feel
				animMuzzleFlash(svg, unit.x - 5, unit.y + 3, '#ffaa44', 50);

				// Smoke cloud at muzzle
				const smoke = circle(svg, unit.x + 8, unit.y + 2, 6, {
					fill: 'rgba(180,180,180,0.5)',
					opacity: 0.6,
					style: 'pointer-events:none'
				});
				animateRaf(
					600,
					(progress) => {
						smoke.setAttribute('r', String(6 + 18 * progress));
						smoke.setAttribute('opacity', String(0.6 * (1 - progress)));
					},
					() => smoke.remove()
				);
			})
			// Phase 2: Large shell arcs toward target
			.at(150, () =>
				fireShell(svg, unit.x + 18, unit.y, target.x, target.y, accent, '#cc5500', 0, () => {
					// ── Heavy explosion at target ──────────────────────
					// Naval explosion (3 concentric rings + debris)
					animNavalExplosion(svg, target.x, target.y, colors.impact, 0);

					// Dual shockwaves for massive impact
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animShockwave(svg, target.x, target.y, accent, 100);

					// Heavy spark burst
					animSparks(svg, target.x, target.y, colors.impact, 14, 0);
					animSparks(svg, target.x, target.y, accent, 8, 80);

					// Critical hit indicator for the massive damage
					animCriticalHit(svg, target.x, target.y, 160);

					// Damage number — 45+ DMG
					animDamageNumber(svg, target.x, target.y, 45, 200);
				})
			)
			.start();

		// Screen flash on the heavy impact (timed to match shell arrival)
		setTimeout(() => screenFlash(svg, colors.impact, 0.14), 650);
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		const shieldColor = '#ff7722';

		timeline()
			.at(0, () => {
				// ── Primary shield hex ──────────────────────────────────────────
				const { shieldPoly, shieldCircle } = animShieldRing(svg, unit.x, unit.y, shieldColor, 0);

				// ── Extra outer fortress ring (double borders) ──────────────────
				const outerRing = circle(svg, unit.x, unit.y, 30, {
					fill: 'none',
					stroke: shieldColor,
					'stroke-width': 4,
					opacity: 0,
					style: 'pointer-events:none; transition: opacity 0.5s ease-out;'
				});
				setTimeout(() => {
					outerRing.style.opacity = '0.7';
				}, 80);

				// ── Fortress hex outline — thicker, heavier version ──────────────
				const fortressOutline = el(
					'circle',
					{
						cx: unit.x,
						cy: unit.y,
						r: 24,
						fill: 'none',
						stroke: shieldColor,
						'stroke-width': 3.5,
						'stroke-dasharray': '6 3',
						opacity: 0,
						style: 'pointer-events:none; transition: opacity 0.5s ease-out;'
					},
					svg
				);
				setTimeout(() => {
					fortressOutline.setAttribute('opacity', '0.85');
				}, 100);

				// ── Corner bastion markers for fortress feel ────────────────────
				const bastionAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
				const bastionR = 27;
				const bastions: SVGCircleElement[] = [];

				bastionAngles.forEach((angle) => {
					const bx = unit.x + Math.cos(angle) * bastionR;
					const by = unit.y + Math.sin(angle) * bastionR;
					const bastion = circle(svg, bx, by, 3, {
						fill: shieldColor,
						opacity: 0,
						style: 'pointer-events:none; transition: opacity 0.4s ease-out;'
					});
					bastions.push(bastion);
					setTimeout(() => {
						bastion.setAttribute('opacity', '0.9');
					}, 150);
				});

				// "FORTRESS STANCE" indicator
				floatText(svg, unit.x, unit.y - 50, 'FORTRESS STANCE', shieldColor, 200);

				// ── Incoming missile from attacker ──────────────────────────────
				if (target) {
					setTimeout(() => {
						// Import fireMissile inline — we need it from projectiles
						// Use a simple approach: create incoming shell with fireShell
						fireShell(svg, target.x, target.y, unit.x, unit.y, '#ff3355', '#aa2222', 0, () => {
							// ── Shield absorbs the hit ──────────────────────────────────
							animShieldAbsorb(svg, unit.x, unit.y, shieldPoly, shieldCircle, shieldColor, 0);

							// Flash the outer fortress ring
							outerRing.setAttribute('stroke-width', '6');
							outerRing.style.opacity = '1';
							setTimeout(() => {
								outerRing.setAttribute('stroke-width', '4');
								outerRing.style.opacity = '0';
							}, 400);

							// Flash bastions on impact
							bastions.forEach((bastion) => {
								bastion.setAttribute('r', '5');
								bastion.setAttribute('opacity', '1');
								setTimeout(() => {
									bastion.setAttribute('r', '3');
									bastion.setAttribute('opacity', '0');
								}, 350);
							});

							// Flash the fortress outline
							fortressOutline.setAttribute('stroke-width', '5');
							setTimeout(() => {
								fortressOutline.setAttribute('stroke-width', '3.5');
								fortressOutline.setAttribute('opacity', '0');
							}, 350);

							// "NEGLIGIBLE" float — the damage barely registered
							floatText(svg, unit.x, unit.y - 46, 'NEGLIGIBLE', '#22ee88', 80);
							animStatusLabel(svg, unit.x, unit.y, 'NEGLIGIBLE', '#22ee88', 160);
						});
					}, 800);
				}

				// Clean up fortress elements
				removeAfter(outerRing, 2500);
				removeAfter(fortressOutline, 2500);
				bastions.forEach((b) => removeAfter(b, 2500));
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = '#ff7722';

		// Long-range (5-tile) reaction — siege bolt flies → "OVERWATCH" float
		timeline()
			// Reaction alert — shockwave at unit
			.at(0, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			// Heavy muzzle flash for the dreadnought's guns
			.at(300, () => animMuzzleFlash(svg, unit.x, unit.y, accent, 0))
			// "OVERWATCH" label
			.at(600, () => floatText(svg, unit.x, unit.y - 38, '⚡ OVERWATCH', '#ffcc44', 0))
			// Siege bolt fires at long range — slow, massive projectile
			.at(900, () =>
				fireSiegeBolt(svg, unit.x + 20, unit.y, target.x, target.y, accent, 0, () => {
					// Heavy impact at target
					animNavalExplosion(svg, target.x, target.y, colors.impact, 0);
					animShockwave(svg, target.x, target.y, colors.impact, 0);
					animShockwave(svg, target.x, target.y, accent, 80);
					animSparks(svg, target.x, target.y, colors.impact, 10, 60);
					animDamageNumber(svg, target.x, target.y, 35, 140);
				})
			)
			.start();

		// Screen flash on impact
		setTimeout(() => screenFlash(svg, accent, 0.1), 1600);
	}
};
