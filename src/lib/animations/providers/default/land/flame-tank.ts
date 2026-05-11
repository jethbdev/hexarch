import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline, after } from '../../../AnimationScheduler';
import { animMuzzleFlash } from '../../../engine/projectiles';
import { animShockwave, animSparks, animLandExplosion } from '../../../engine/impacts';
import { animAoERing, animNapalm } from '../../../engine/aoe';
import { floatText, screenFlash, el, circle, animateRaf } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

const ACCENT = '#ff7722';

export const flameTankProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		const primary = colors.primary;

		// ── AoE ring outlining the napalm zone ──────────────────────────────
		timeline()
			.at(0, () => {
				animAoERing(svg, unit.x, unit.y, 50, primary, 0);
			})
			.at(100, () => {
				// Screen warm-up flash
				screenFlash(svg, ACCENT, 0.1);
			})
			// ── Napalm pools spread outward ─────────────────────────────────
			.at(200, () => {
				animNapalm(svg, unit.x, unit.y, 50, 0);
			})
			// ── AoE hex flame pools ──────────────────────────────────────────
			.at(350, () => {
				aoeHexes.forEach((hex, i) => {
					animNapalm(svg, hex.x, hex.y, 24, i * 60);
				});
			})
			// ── Ember particles drifting upward ──────────────────────────────
			.at(400, () => {
				const emberCount = 12;
				for (let i = 0; i < emberCount; i++) {
					const angle = (Math.PI * 2 * i) / emberCount + (Math.random() - 0.5) * 0.5;
					const dist = 15 + Math.random() * 25;
					const ex = unit.x + Math.cos(angle) * dist;
					const ey = unit.y + Math.sin(angle) * dist;
					const drift = 20 + Math.random() * 20; // upward drift amount
					const emberR = 1 + Math.random() * 1.5;
					const stagger = i * 40;
					const emberColors = ['#ff7722', '#ff5500', '#ffcc44', '#ff3300'];
					const emberColor = emberColors[Math.floor(Math.random() * emberColors.length)];

					const ember = circle(svg, ex, ey, emberR, {
						fill: emberColor,
						opacity: 0.9,
						style: 'pointer-events:none;'
					});

					after(stagger, () => {
						animateRaf(
							800,
							(progress) => {
								ember.setAttribute('cy', String(ey - drift * progress));
								ember.setAttribute('opacity', String(0.9 * (1 - progress)));
								// Slight horizontal wobble
								ember.setAttribute('cx', String(ex + Math.sin(progress * Math.PI * 3) * 3));
							},
							() => ember.remove()
						);
					});
				}
			})
			// ── Heat shimmer — subtle wavy transparent circles ────────────────
			.at(600, () => {
				for (let i = 0; i < 4; i++) {
					const sx = unit.x + (Math.random() - 0.5) * 40;
					const sy = unit.y + (Math.random() - 0.5) * 30;
					const shimmer = el(
						'ellipse',
						{
							cx: sx,
							cy: sy,
							rx: 12 + Math.random() * 8,
							ry: 6 + Math.random() * 4,
							fill: ACCENT,
							opacity: 0.08,
							style: 'pointer-events:none;'
						},
						svg
					);
					animateRaf(
						600,
						(progress) => {
							shimmer.setAttribute('cy', String(sy - 15 * progress));
							shimmer.setAttribute('opacity', String(0.08 * (1 - progress)));
							shimmer.setAttribute('rx', String(12 + 10 * progress));
						},
						() => shimmer.remove()
					);
				}
			})
			// ── Smoke wisps rising from napalm zone ───────────────────────────
			.at(800, () => {
				const smokeColors = ['#888888', '#999999', '#777777'];
				for (let i = 0; i < 5; i++) {
					const sx = unit.x + (Math.random() - 0.5) * 30;
					const sy = unit.y + (Math.random() - 0.5) * 20;
					const smoke = circle(svg, sx, sy, 4 + Math.random() * 3, {
						fill: smokeColors[i % smokeColors.length],
						opacity: 0.25,
						style: 'pointer-events:none;'
					});
					const driftY = 30 + Math.random() * 20;
					animateRaf(
						1000,
						(progress) => {
							smoke.setAttribute('cy', String(sy - driftY * progress));
							smoke.setAttribute('r', String(4 + 6 * progress));
							smoke.setAttribute('opacity', String(0.25 * (1 - progress)));
						},
						() => smoke.remove()
					);
				}
			})
			// ── Float text ───────────────────────────────────────────────────
			.at(900, () => {
				floatText(svg, unit.x, unit.y - 38, 'NAPALM BURST!', ACCENT, 0);
			})
			.at(1200, () => {
				// Damage on each AoE hex
				aoeHexes.forEach((hex, i) => {
					animDamageNumber(svg, hex.x, hex.y, 10, i * 80);
				});
			})
			.start();
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// ── Close-range (1-tile) flame burst ────────────────────────────────
		// Direction from unit to target for flame cone
		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy) || 1;
		const nx = dx / dist;
		const ny = dy / dist;

		timeline()
			// ── Wide nozzle ignition flash ────────────────────────────────────
			.at(0, () => {
				animMuzzleFlash(svg, unit.x + nx * 14, unit.y + ny * 14, ACCENT, 0);
			})
			// ── Flame cone spray toward target ─────────────────────────────────
			.at(60, () => {
				// Multiple flame blobs in a spread pattern
				const flameOffsets = [
					{ offX: 0, offY: 0 },
					{ offX: -6, offY: -4 },
					{ offX: 6, offY: -4 },
					{ offX: -4, offY: 4 },
					{ offX: 4, offY: 4 }
				];
				const flameColors = ['#ff7722', '#ff5500', '#ffcc44', '#ff3300'];

				for (let i = 0; i < flameOffsets.length; i++) {
					const { offX, offY } = flameOffsets[i];
					const flameColor = flameColors[i % flameColors.length];
					const stagger = i * 40;

					after(stagger, () => {
						const flameBlob = circle(svg, unit.x + nx * 10, unit.y + ny * 10, 5, {
							fill: flameColor,
							opacity: 0.85,
							style: 'pointer-events:none;'
						});
						animateRaf(
							300,
							(progress) => {
								const cx = lerp(unit.x + nx * 10, target.x + offX, progress);
								const cy = lerp(unit.y + ny * 10, target.y + offY, progress);
								flameBlob.setAttribute('cx', String(cx));
								flameBlob.setAttribute('cy', String(cy));
								flameBlob.setAttribute('r', String(5 + 3 * progress));
								flameBlob.setAttribute('opacity', String(0.85 * (1 - progress * 0.6)));
							},
							() => flameBlob.remove()
						);
					});
				}

				// Core flame line from nozzle to target
				const flameLine = el(
					'line',
					{
						x1: unit.x + nx * 10,
						y1: unit.y + ny * 10,
						x2: target.x,
						y2: target.y,
						stroke: ACCENT,
						'stroke-width': 4,
						'stroke-linecap': 'round',
						opacity: 0.7,
						style: 'pointer-events:none;'
					},
					svg
				);
				animateRaf(
					250,
					(progress) => {
						flameLine.setAttribute('opacity', String(0.7 * (1 - progress)));
						flameLine.setAttribute('stroke-width', String(4 + 3 * progress));
					},
					() => flameLine.remove()
				);
			})
			// ── Impact at target ──────────────────────────────────────────────
			.at(400, () => {
				// Close-range explosion — fire burst
				const burstCenter = circle(svg, target.x, target.y, 6, {
					fill: '#ffcc44',
					opacity: 0.9,
					style: 'pointer-events:none;'
				});
				animateRaf(
					400,
					(progress) => {
						burstCenter.setAttribute('r', String(6 + 18 * progress));
						burstCenter.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => burstCenter.remove()
				);

				animSparks(svg, target.x, target.y, ACCENT, 10, 0);
				animLandExplosion(svg, target.x, target.y, colors.impact, 0);
				animDamageNumber(svg, target.x, target.y, 35, 0);
			})
			// ── Lingering flame on target ─────────────────────────────────────
			.at(500, () => {
				animNapalm(svg, target.x, target.y, 20, 0);
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;

		// ── Fire aura activates ─────────────────────────────────────────────
		// Aura rings that pulse outward from the unit
		const auraRings: SVGCircleElement[] = [];

		timeline()
			// ── Aura ignites ──────────────────────────────────────────────────
			.at(0, () => {
				screenFlash(svg, ACCENT, 0.08);

				// Inner fire ring
				const innerRing = circle(svg, unit.x, unit.y, 14, {
					fill: 'none',
					stroke: ACCENT,
					'stroke-width': 3,
					opacity: 0,
					style: 'pointer-events:none;'
				});
				auraRings.push(innerRing);
				animateRaf(
					400,
					(progress) => {
						innerRing.setAttribute('opacity', String(0.8 * Math.sin(progress * Math.PI)));
						innerRing.setAttribute('r', String(14 + 6 * progress));
					},
					() => innerRing.remove()
				);

				// Outer fire ring
				const outerRing = circle(svg, unit.x, unit.y, 18, {
					fill: 'none',
					stroke: '#ffcc44',
					'stroke-width': 1.5,
					opacity: 0,
					style: 'pointer-events:none;'
				});
				animateRaf(
					500,
					(progress) => {
						outerRing.setAttribute('opacity', String(0.5 * Math.sin(progress * Math.PI)));
						outerRing.setAttribute('r', String(18 + 10 * progress));
					},
					() => outerRing.remove()
				);

				// Fire particles orbiting outward
				for (let i = 0; i < 6; i++) {
					const angle = (Math.PI * 2 * i) / 6;
					const particle = circle(svg, unit.x, unit.y, 2, {
						fill: i % 2 === 0 ? ACCENT : '#ffcc44',
						opacity: 0.8,
						style: 'pointer-events:none;'
					});
					const pDist = 18;
					animateRaf(
						600,
						(progress) => {
							const d = pDist * progress;
							particle.setAttribute('cx', String(unit.x + Math.cos(angle + progress * 2) * d));
							particle.setAttribute('cy', String(unit.y + Math.sin(angle + progress * 2) * d));
							particle.setAttribute('opacity', String(0.8 * (1 - progress)));
						},
						() => particle.remove()
					);
				}
			})
			// ── Sustained fire aura (persistent glow) ──────────────────────────
			.at(200, () => {
				const sustainedGlow = circle(svg, unit.x, unit.y, 22, {
					fill: ACCENT,
					opacity: 0.12,
					style: 'pointer-events:none;'
				});
				animateRaf(
					800,
					(progress) => {
						const pulse = 0.12 + 0.06 * Math.sin(progress * Math.PI * 4);
						sustainedGlow.setAttribute('opacity', String(pulse));
						sustainedGlow.setAttribute('r', String(22 + 4 * Math.sin(progress * Math.PI * 2)));
					},
					() => sustainedGlow.remove()
				);

				// "RETALIATE!" text
				animStatusLabel(svg, unit.x, unit.y, 'RETALIATE!', ACCENT, 0);
			})
			// ── Incoming attack hits the fire aura ──────────────────────────────
			.at(600, () => {
				// Chip damage retaliation sparks — fire flares outward
				animShockwave(svg, unit.x, unit.y, ACCENT, 0);
				animSparks(svg, unit.x, unit.y, '#ffcc44', 8, 0);

				// If enemy is in range, show chip damage indication on them
				if (target) {
					// Small fire splash on attacker — they take chip damage
					const chipBurst = circle(svg, target.x, target.y, 4, {
						fill: ACCENT,
						opacity: 0.8,
						style: 'pointer-events:none;'
					});
					animateRaf(
						300,
						(progress) => {
							chipBurst.setAttribute('r', String(4 + 10 * progress));
							chipBurst.setAttribute('opacity', String(0.8 * (1 - progress)));
						},
						() => chipBurst.remove()
					);

					animDamageNumber(svg, target.x, target.y, 5, 100);
				}
			})
			// ── "RETALIATE!" confirmation float ─────────────────────────────────
			.at(800, () => {
				floatText(svg, unit.x, unit.y - 42, '🔥 RETALIATE!', ACCENT, 0);
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;

		// Close-range (1-tile) flame burst reaction — melee only
		const dx = target.x - unit.x;
		const dy = target.y - unit.y;
		const dist = Math.sqrt(dx * dx + dy * dy) || 1;
		const nx = dx / dist;
		const ny = dy / dist;

		timeline()
			// ── Reaction flash ────────────────────────────────────────────────
			.at(0, () => {
				animShockwave(svg, unit.x, unit.y, '#ffcc44', 0);
			})
			.at(200, () => {
				floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0);
			})
			// ── Nozzle ignition ───────────────────────────────────────────────
			.at(400, () => {
				animMuzzleFlash(svg, unit.x + nx * 12, unit.y + ny * 12, ACCENT, 0);
			})
			// ── Flame burst at melee range ────────────────────────────────────
			.at(480, () => {
				// Flame blobs spraying toward adjacent target
				const flameBlobs = 4;
				for (let i = 0; i < flameBlobs; i++) {
					const offAngle = ((i - 1.5) / flameBlobs) * 0.4; // spread angle
					const spreadNx = Math.cos(Math.atan2(ny, nx) + offAngle);
					const spreadNy = Math.sin(Math.atan2(ny, nx) + offAngle);
					const stagger = i * 30;

					after(stagger, () => {
						const flameColors = ['#ff7722', '#ff5500', '#ffcc44', '#ff3300'];
						const blob = circle(svg, unit.x + nx * 8, unit.y + ny * 8, 4, {
							fill: flameColors[i % flameColors.length],
							opacity: 0.85,
							style: 'pointer-events:none;'
						});
						animateRaf(
							250,
							(progress) => {
								blob.setAttribute(
									'cx',
									String(lerp(unit.x + nx * 8, target.x + spreadNx * 4, progress))
								);
								blob.setAttribute(
									'cy',
									String(lerp(unit.y + ny * 8, target.y + spreadNy * 4, progress))
								);
								blob.setAttribute('r', String(4 + 2 * progress));
								blob.setAttribute('opacity', String(0.85 * (1 - progress * 0.5)));
							},
							() => blob.remove()
						);
					});
				}

				// Core flame line
				const line = el(
					'line',
					{
						x1: unit.x + nx * 8,
						y1: unit.y + ny * 8,
						x2: target.x,
						y2: target.y,
						stroke: ACCENT,
						'stroke-width': 3,
						'stroke-linecap': 'round',
						opacity: 0.8,
						style: 'pointer-events:none;'
					},
					svg
				);
				animateRaf(
					200,
					(progress) => {
						line.setAttribute('opacity', String(0.8 * (1 - progress)));
					},
					() => line.remove()
				);
			})
			// ── Impact burst on target ────────────────────────────────────────
			.at(750, () => {
				const burst = circle(svg, target.x, target.y, 4, {
					fill: '#ffcc44',
					opacity: 0.9,
					style: 'pointer-events:none;'
				});
				animateRaf(
					350,
					(progress) => {
						burst.setAttribute('r', String(4 + 14 * progress));
						burst.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => burst.remove()
				);

				animSparks(svg, target.x, target.y, ACCENT, 8, 0);
				animShockwave(svg, target.x, target.y, colors.impact, 0);
				animDamageNumber(svg, target.x, target.y, 18, 0);
			})
			.start();
	}
};

/** Linear interpolation helper */
function lerp(a: number, b: number, t: number): number {
	return a + (b - a) * t;
}
