import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animEMPWave } from '../../../engine/aoe';
import { animScanBeam, animMarkTarget } from '../../../engine/sonar';
import {
	floatText,
	screenFlash,
	circle,
	el,
	removeAfter,
	animateRaf
} from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

/**
 * Draws a data laser beam from (sx,sy) to (tx,ty) that animates over
 * the given duration, with a glowing core and fade-out.
 */
function dataLaserBeam(
	svg: SVGSVGElement,
	sx: number,
	sy: number,
	tx: number,
	ty: number,
	color: string,
	delayMs: number,
	onHit: () => void
): void {
	const run = () => {
		const BEAM_DURATION = 300;
		const FADE_DURATION = 200;

		// Outer glow line (wide, translucent)
		const glow = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: color,
				'stroke-width': 6,
				'stroke-linecap': 'round',
				opacity: 0.3,
				style: 'pointer-events:none'
			},
			svg
		);

		// Core beam line (narrow, bright)
		const core = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: '#ffffff',
				'stroke-width': 2,
				'stroke-linecap': 'round',
				opacity: 0.9,
				style: 'pointer-events:none'
			},
			svg
		);

		// Inner colored beam
		const inner = el(
			'line',
			{
				x1: sx,
				y1: sy,
				x2: sx,
				y2: sy,
				stroke: color,
				'stroke-width': 3,
				'stroke-linecap': 'round',
				opacity: 0.8,
				style: 'pointer-events:none'
			},
			svg
		);

		// Animate beam extending from source to target
		animateRaf(
			BEAM_DURATION,
			(progress) => {
				const currentX2 = sx + (tx - sx) * progress;
				const currentY2 = sy + (ty - sy) * progress;
				glow.setAttribute('x2', String(currentX2));
				glow.setAttribute('y2', String(currentY2));
				core.setAttribute('x2', String(currentX2));
				core.setAttribute('y2', String(currentY2));
				inner.setAttribute('x2', String(currentX2));
				inner.setAttribute('y2', String(currentY2));
			},
			() => {
				// Beam reached target — trigger impact
				onHit();

				// Fade out beam lines
				animateRaf(
					FADE_DURATION,
					(progress) => {
						const opacity = 1 - progress;
						glow.setAttribute('opacity', String(0.3 * opacity));
						core.setAttribute('opacity', String(0.9 * opacity));
						inner.setAttribute('opacity', String(0.8 * opacity));
					},
					() => {
						glow.remove();
						core.remove();
						inner.remove();
					}
				);
			}
		);
	};

	if (delayMs > 0) {
		setTimeout(run, delayMs);
	} else {
		run();
	}
}

export const hackerShipProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [], colors } = ctx;
		const accent = colors.primary;

		// Intercept Signals — scan beam sweeps → data-pop on enemy positions → "INTEL ACQUIRED"
		timeline()
			// Scan beam sweeps the area
			.at(0, () => animScanBeam(svg, unit.x, unit.y, accent, 0))
			// EMP ripple wave radiates outward marking the scan zone
			.at(500, () => animEMPWave(svg, unit.x, unit.y, accent, 0))
			// Mark each enemy hex with a data-pop / target reticle
			.at(900, () => {
				aoeHexes.forEach((hex, i) => {
					// Data-pop box effect at each revealed position
					const box = el(
						'rect',
						{
							x: hex.x - 10,
							y: hex.y - 8,
							width: 20,
							height: 16,
							rx: 2,
							ry: 2,
							fill: accent,
							opacity: 0,
							stroke: '#ffffff',
							'stroke-width': 0.5,
							style: 'pointer-events:none'
						},
						svg
					);
					box.style.transition = 'opacity 0.3s ease-out';
					setTimeout(() => {
						box.setAttribute('opacity', '0.7');
					}, i * 80);
					setTimeout(
						() => {
							box.setAttribute('opacity', '0');
						},
						1200 + i * 80
					);
					removeAfter(box, 1500 + i * 80);

					// Small pulse circle at each hex
					const pulse = circle(svg, hex.x, hex.y, 3, {
						fill: '#ffffff',
						opacity: 0.85,
						style: 'pointer-events:none'
					});
					pulse.style.transformOrigin = `${hex.x}px ${hex.y}px`;
					pulse.style.animation = `anim-impact-pop 0.4s ease-out ${i * 80}ms forwards`;
					removeAfter(pulse, 500 + i * 80);
				});

				// Also mark the first hex with animMarkTarget for emphasis
				if (aoeHexes.length > 0) {
					animMarkTarget(svg, aoeHexes[0].x, aoeHexes[0].y, accent, 100);
				}
			})
			// "INTEL ACQUIRED" float text
			.at(1500, () => floatText(svg, unit.x, unit.y - 40, 'INTEL ACQUIRED', accent, 0))
			.start();

		// Subtle screen tint
		screenFlash(svg, accent, 0.05);
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = colors.primary;

		// Data laser beam (animated line) — light damage (15 DMG)
		timeline()
			// Brief charge-up glow at the unit
			.at(0, () => {
				const chargeGlow = circle(svg, unit.x, unit.y, 4, {
					fill: accent,
					opacity: 0.9,
					style: 'pointer-events:none'
				});
				animateRaf(
					200,
					(progress) => {
						chargeGlow.setAttribute('r', String(4 + 8 * progress));
						chargeGlow.setAttribute('opacity', String(0.9 * (1 - progress)));
					},
					() => chargeGlow.remove()
				);
			})
			// Data laser beam fires from unit to target
			.at(200, () => {
				dataLaserBeam(svg, unit.x, unit.y, target.x, target.y, accent, 0, () => {
					// Light impact — data burst
					animShockwave(svg, target.x, target.y, accent, 0);
					animSparks(svg, target.x, target.y, accent, 5, 0);

					// Data glitch effect — brief static squares at impact
					for (let i = 0; i < 4; i++) {
						const offsetX = (Math.random() - 0.5) * 16;
						const offsetY = (Math.random() - 0.5) * 16;
						const glitch = el(
							'rect',
							{
								x: target.x + offsetX - 3,
								y: target.y + offsetY - 2,
								width: 6,
								height: 4,
								fill: '#ffffff',
								opacity: 0.8,
								style: 'pointer-events:none'
							},
							svg
						);
						glitch.style.animation = 'anim-impact-pop 0.25s ease-out forwards';
						removeAfter(glitch, 300);
					}

					// Light damage number
					animDamageNumber(svg, target.x, target.y, 15, 80);
				});
			})
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		const accent = colors.primary;

		// Decoy signal — "SIGNAL JAM" float, reduced damage visual
		timeline()
			.at(0, () => {
				// ── Decoy signal emission — concentric rings radiate outward ──────
				// First ring — wide pulse
				const decoyRing1 = circle(svg, unit.x, unit.y, 6, {
					fill: 'none',
					stroke: accent,
					'stroke-width': 2,
					opacity: 0.8,
					style: 'pointer-events:none'
				});
				decoyRing1.style.transformOrigin = `${unit.x}px ${unit.y}px`;
				decoyRing1.style.animation = 'anim-emp-wave 0.6s ease-out forwards';
				removeAfter(decoyRing1, 650);

				// Second ring — delayed, thinner
				setTimeout(() => {
					const decoyRing2 = circle(svg, unit.x, unit.y, 4, {
						fill: 'none',
						stroke: accent,
						'stroke-width': 1.5,
						opacity: 0.6,
						style: 'pointer-events:none'
					});
					decoyRing2.style.transformOrigin = `${unit.x}px ${unit.y}px`;
					decoyRing2.style.animation = 'anim-emp-wave 0.7s ease-out forwards';
					removeAfter(decoyRing2, 750);
				}, 100);

				// Static/zap lines — decoy jamming visual
				const zapCount = 5;
				for (let i = 0; i < zapCount; i++) {
					const angle = (Math.PI * 2 * i) / zapCount + (Math.random() - 0.5) * 0.4;
					const len = 10 + Math.random() * 14;
					const dist = 14 + Math.random() * 10;
					const jitter = (Math.random() - 0.5) * 0.8;

					const x1 = unit.x + Math.cos(angle) * dist;
					const y1 = unit.y + Math.sin(angle) * dist;
					const x2 = x1 + Math.cos(angle + jitter) * len;
					const y2 = y1 + Math.sin(angle + jitter) * len;

					const zap = el(
						'line',
						{
							x1,
							y1,
							x2,
							y2,
							stroke: accent,
							'stroke-width': 1.2,
							opacity: 0.9,
							style: 'pointer-events:none'
						},
						svg
					);
					zap.style.animation = `anim-emp-zap 0.4s ease-out ${i * 40}ms forwards`;
					removeAfter(zap, 400 + i * 40 + 50);
				}

				// Central interference glow
				const jamGlow = circle(svg, unit.x, unit.y, 10, {
					fill: accent,
					opacity: 0,
					style: 'pointer-events:none'
				});
				animateRaf(
					400,
					(progress) => {
						jamGlow.setAttribute('r', String(10 + 6 * progress));
						jamGlow.setAttribute('opacity', String(0.4 * (1 - progress)));
					},
					() => jamGlow.remove()
				);

				// "SIGNAL JAM" float text
				floatText(svg, unit.x, unit.y - 36, '⚡ SIGNAL JAM', accent, 200);

				// ── Attacker's shot arrives but is disrupted ─────────────────────
				if (target) {
					setTimeout(() => {
						// Incoming beam/laser from attacker — arrives scrambled
						dataLaserBeam(svg, target.x, target.y, unit.x, unit.y, '#ff3355', 0, () => {
							// Impact on decoy — small scatter burst instead of full damage
							animSparks(svg, unit.x, unit.y, accent, 6, 0);

							// "REDUCED" label
							animStatusLabel(svg, unit.x, unit.y, 'REDUCED!', '#22ee88', 80);

							// Scattered data fragments — the disrupted signal
							for (let i = 0; i < 6; i++) {
								const fragAngle = Math.random() * Math.PI * 2;
								const fragDist = 10 + Math.random() * 15;
								const fx = unit.x + Math.cos(fragAngle) * fragDist;
								const fy = unit.y + Math.sin(fragAngle) * fragDist;
								const frag = el(
									'rect',
									{
										x: fx - 2,
										y: fy - 1.5,
										width: 4,
										height: 3,
										fill: '#ff3355',
										opacity: 0.7,
										style: 'pointer-events:none'
									},
									svg
								);
								frag.style.animation = 'anim-impact-pop 0.3s ease-out forwards';
								removeAfter(frag, 350);
							}
						});
					}, 600);
				}
			})
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target, colors } = ctx;
		if (!target) return;
		const accent = colors.primary;

		// Short data laser at 2-tile range
		timeline()
			// Reaction flash
			.at(0, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			// Brief charge-up glow
			.at(200, () => {
				const chargeGlow = circle(svg, unit.x, unit.y, 3, {
					fill: accent,
					opacity: 0.85,
					style: 'pointer-events:none'
				});
				animateRaf(
					150,
					(progress) => {
						chargeGlow.setAttribute('r', String(3 + 5 * progress));
						chargeGlow.setAttribute('opacity', String(0.85 * (1 - progress)));
					},
					() => chargeGlow.remove()
				);
			})
			// "REACTION!" text
			.at(500, () => floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0))
			// Short data laser fires at 2-tile range
			.at(700, () => {
				dataLaserBeam(svg, unit.x, unit.y, target.x, target.y, accent, 0, () => {
					// Impact — data burst
					animShockwave(svg, target.x, target.y, accent, 0);
					animSparks(svg, target.x, target.y, accent, 6, 0);

					// Small glitch squares at impact
					for (let i = 0; i < 3; i++) {
						const offsetX = (Math.random() - 0.5) * 12;
						const offsetY = (Math.random() - 0.5) * 12;
						const glitch = el(
							'rect',
							{
								x: target.x + offsetX - 3,
								y: target.y + offsetY - 2,
								width: 6,
								height: 4,
								fill: '#ffffff',
								opacity: 0.7,
								style: 'pointer-events:none'
							},
							svg
						);
						glitch.style.animation = 'anim-impact-pop 0.2s ease-out forwards';
						removeAfter(glitch, 250);
					}

					animDamageNumber(svg, target.x, target.y, 12, 60);
				});
			})
			.start();
	}
};
