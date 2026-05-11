import type { AnimationProvider, AnimationContext } from '../../../types';
import { timeline } from '../../../AnimationScheduler';
import { animShockwave, animSparks } from '../../../engine/impacts';
import { animEMPWave } from '../../../engine/aoe';
import { animSonar, animScanBeam, animRevealFlash } from '../../../engine/sonar';
import { floatText, screenFlash, line, animateRaf } from '../../../engine/svgUtils';
import { animDamageNumber, animStatusLabel } from '../../../engine/floatText';

export const landHackerProvider: AnimationProvider = {
	ability(ctx: AnimationContext) {
		const { svg, unit, aoeHexes = [] } = ctx;
		const accent = '#a855f7';

		// Scan beam rotates outward from unit
		timeline()
			.at(0, () => animScanBeam(svg, unit.x, unit.y, accent, 0))
			.at(200, () => animSonar(svg, unit.x, unit.y, accent, 3, 0))
			.at(600, () => {
				// Reveal flash on each visible hex
				if (aoeHexes.length > 0) {
					animRevealFlash(svg, aoeHexes, accent, 0);
				}
			})
			.at(900, () => {
				// Data boxes: reveal "MOV:" and "CD:" on each detected hex
				aoeHexes.forEach((hex, i) => {
					const stagger = i * 80;
					floatText(svg, hex.x - 12, hex.y - 6, 'MOV:', accent, stagger);
					floatText(svg, hex.x + 10, hex.y - 6, 'CD:', accent, stagger + 40);
				});
			})
			.at(1400, () => floatText(svg, unit.x, unit.y - 38, 'RADAR BREACH', accent, 0))
			.at(1500, () => screenFlash(svg, accent, 0.08))
			.start();
	},

	attack(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		if (!target) return;
		const accent = '#a855f7';

		timeline()
			.at(0, () => {
				// Data laser beam line from unit to target
				const beam = line(svg, unit.x, unit.y, target.x, target.y, {
					stroke: accent,
					'stroke-width': 2.5,
					opacity: 0,
					style: 'pointer-events:none'
				});
				// Animate beam: bright flash then fade
				animateRaf(
					350,
					(progress) => {
						if (progress < 0.15) {
							beam.setAttribute('opacity', String(progress / 0.15));
						} else if (progress < 0.5) {
							beam.setAttribute('opacity', '1');
						} else {
							beam.setAttribute('opacity', String(1 - (progress - 0.5) / 0.5));
						}
					},
					() => beam.remove()
				);

				// Wider glow line behind beam for depth
				const glow = line(svg, unit.x, unit.y, target.x, target.y, {
					stroke: accent,
					'stroke-width': 7,
					opacity: 0,
					style: 'pointer-events:none; filter: url(#hacker-glow);'
				});
				animateRaf(
					350,
					(progress) => {
						if (progress < 0.15) {
							glow.setAttribute('opacity', String(0.2 * (progress / 0.15)));
						} else if (progress < 0.5) {
							glow.setAttribute('opacity', '0.2');
						} else {
							glow.setAttribute('opacity', String(0.2 * (1 - (progress - 0.5) / 0.5)));
						}
					},
					() => glow.remove()
				);
			})
			.at(80, () => animSparks(svg, target.x, target.y, accent, 8, 0))
			.at(250, () => animShockwave(svg, target.x, target.y, accent, 0))
			.at(350, () => animDamageNumber(svg, target.x, target.y, 15, 0))
			.start();
	},

	defend(ctx: AnimationContext) {
		const { svg, unit } = ctx;
		const accent = '#a855f7';

		timeline()
			.at(0, () => {
				// Brief static flicker — rapid screen flash pulses
				screenFlash(svg, accent, 0.12);
			})
			.at(80, () => {
				// EMP wave radiates outward from unit — jam signal
				animEMPWave(svg, unit.x, unit.y, accent, 0);
			})
			.at(100, () => screenFlash(svg, '#ffffff', 0.06))
			.at(200, () => screenFlash(svg, accent, 0.04))
			.at(300, () => screenFlash(svg, '#ffffff', 0.03))
			.at(500, () => {
				// Sparks scatter around the unit as the jam completes
				animSparks(svg, unit.x, unit.y, accent, 12, 0);
			})
			.at(600, () => animStatusLabel(svg, unit.x, unit.y, 'JAMMED', accent, 0))
			.at(700, () => floatText(svg, unit.x, unit.y - 44, '⛔', accent, 0))
			.start();
	},

	reaction(ctx: AnimationContext) {
		const { svg, unit, target } = ctx;
		if (!target) return;
		const accent = '#a855f7';

		timeline()
			.at(250, () => animShockwave(svg, unit.x, unit.y, '#ffcc44', 0))
			.at(600, () => floatText(svg, unit.x, unit.y - 34, '⚡ REACTION!', '#ffcc44', 0))
			.at(900, () => {
				// Data laser beam — same as attack but triggered as reaction
				const beam = line(svg, unit.x, unit.y, target.x, target.y, {
					stroke: accent,
					'stroke-width': 2.5,
					opacity: 0,
					style: 'pointer-events:none'
				});
				animateRaf(
					350,
					(progress) => {
						if (progress < 0.15) {
							beam.setAttribute('opacity', String(progress / 0.15));
						} else if (progress < 0.5) {
							beam.setAttribute('opacity', '1');
						} else {
							beam.setAttribute('opacity', String(1 - (progress - 0.5) / 0.5));
						}
					},
					() => beam.remove()
				);

				// Glow line behind beam
				const glow = line(svg, unit.x, unit.y, target.x, target.y, {
					stroke: accent,
					'stroke-width': 7,
					opacity: 0,
					style: 'pointer-events:none'
				});
				animateRaf(
					350,
					(progress) => {
						if (progress < 0.15) {
							glow.setAttribute('opacity', String(0.2 * (progress / 0.15)));
						} else if (progress < 0.5) {
							glow.setAttribute('opacity', '0.2');
						} else {
							glow.setAttribute('opacity', String(0.2 * (1 - (progress - 0.5) / 0.5)));
						}
					},
					() => glow.remove()
				);
			})
			.at(1050, () => animSparks(svg, target.x, target.y, accent, 8, 0))
			.at(1150, () => animShockwave(svg, target.x, target.y, accent, 0))
			.at(1300, () => animDamageNumber(svg, target.x, target.y, 15, 0))
			.start();
	}
};
