import type { AnimationSVG, ScreenPos } from '../types';
import { removeAfter, circle, line, floatText, animateRaf } from './svgUtils';
import { after } from '../AnimationScheduler';

/** Sonar rings radiating outward from center */
export function animSonar(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	ringCount: number,
	delayMs: number
): void {
	after(delayMs, () => {
		const STAGGER = 200;
		const RING_DURATION = 800;

		for (let i = 0; i < ringCount; i++) {
			const stagger = i * STAGGER;
			const baseR = 8 + i * 6;

			const ring = circle(svg, cx, cy, baseR, {
				fill: 'none',
				stroke: color,
				'stroke-width': 2 - i * 0.3,
				opacity: 0.9
			});
			ring.style.transformOrigin = `${cx}px ${cy}px`;
			ring.style.animation = `anim-sonar-expand ${RING_DURATION}ms ease-out ${stagger}ms forwards`;
			removeAfter(ring, RING_DURATION + stagger + 50);
		}

		// Central dot pulse
		const dot = circle(svg, cx, cy, 2, {
			fill: color,
			opacity: 0.8
		});
		dot.style.transformOrigin = `${cx}px ${cy}px`;
		dot.style.animation = `anim-sonar-expand 400ms ease-out forwards`;
		removeAfter(dot, 450);
	});
}

/** Flash revealed hexes with a brief green highlight */
export function animRevealFlash(
	svg: AnimationSVG,
	hexPositions: ScreenPos[],
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const FLASH_DURATION = 600;

		for (const pos of hexPositions) {
			const highlight = circle(svg, pos.x, pos.y, 14, {
				fill: color,
				opacity: 0.55
			});
			highlight.style.transformOrigin = `${pos.x}px ${pos.y}px`;
			highlight.style.animation = `anim-reveal-flash ${FLASH_DURATION}ms ease-out forwards`;
			removeAfter(highlight, FLASH_DURATION + 50);
		}
	});
}

/** Hacker data-beam scan line sweep */
export function animScanBeam(
	svg: AnimationSVG,
	cx: number,
	cy: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const BEAM_LENGTH = 80;
		const DURATION = 1500;

		// Scan range indicator circle
		const rangeRing = circle(svg, cx, cy, BEAM_LENGTH, {
			fill: 'none',
			stroke: color,
			'stroke-width': 0.5,
			opacity: 0.25
		});
		rangeRing.style.transformOrigin = `${cx}px ${cy}px`;
		rangeRing.style.animation = `anim-data-beam ${DURATION}ms ease-out forwards`;
		removeAfter(rangeRing, DURATION + 50);

		// Main rotating beam line
		const beam = line(svg, cx, cy, cx, cy - BEAM_LENGTH, {
			stroke: color,
			'stroke-width': 2,
			opacity: 0.85
		});
		beam.style.transformOrigin = `${cx}px ${cy}px`;
		beam.style.animation = `anim-scan-spin ${DURATION}ms linear forwards, anim-data-beam ${DURATION}ms ease-out forwards`;
		removeAfter(beam, DURATION + 50);

		// Wider glow line behind the beam for depth
		const glow = line(svg, cx, cy, cx, cy - BEAM_LENGTH, {
			stroke: color,
			'stroke-width': 6,
			opacity: 0.15
		});
		glow.style.transformOrigin = `${cx}px ${cy}px`;
		glow.style.animation = `anim-scan-spin ${DURATION}ms linear forwards, anim-data-beam ${DURATION}ms ease-out forwards`;
		removeAfter(glow, DURATION + 50);

		// Center dot
		const center = circle(svg, cx, cy, 3, {
			fill: color,
			opacity: 0.9
		});
		center.style.transformOrigin = `${cx}px ${cy}px`;
		center.style.animation = `anim-data-beam ${DURATION}ms ease-out forwards`;
		removeAfter(center, DURATION + 50);
	});
}

/** Recon mark target reticle — closing brackets + lock circle */
export function animMarkTarget(
	svg: AnimationSVG,
	tx: number,
	ty: number,
	color: string,
	delayMs: number
): void {
	after(delayMs, () => {
		const START_OFFSET = 22;
		const END_OFFSET = 5;
		const BRACKET_LEN = 10;
		const BRACKET_DURATION = 400;

		// Four corners: [dx, dy]
		const corners: Array<[number, number]> = [
			[-1, -1], // top-left
			[1, -1], // top-right
			[1, 1], // bottom-right
			[-1, 1] // bottom-left
		];

		// Create bracket line elements (2 per corner: horizontal + vertical)
		const bracketLines: SVGLineElement[] = [];

		for (let i = 0; i < corners.length; i++) {
			const hLine = line(svg, 0, 0, 0, 0, {
				stroke: color,
				'stroke-width': 2,
				opacity: 0.95
			});
			const vLine = line(svg, 0, 0, 0, 0, {
				stroke: color,
				'stroke-width': 2,
				opacity: 0.95
			});
			bracketLines.push(hLine, vLine);
		}

		// Animate brackets closing inward
		animateRaf(BRACKET_DURATION, (progress) => {
			const s = START_OFFSET + (END_OFFSET - START_OFFSET) * progress;
			corners.forEach(([dx, dy], i) => {
				const hLine = bracketLines[i * 2];
				const vLine = bracketLines[i * 2 + 1];

				// Corner position
				const cornerX = tx + dx * s;
				const cornerY = ty + dy * s;

				// Horizontal arm: from corner, going inward (opposite direction of dx)
				hLine.setAttribute('x1', String(cornerX));
				hLine.setAttribute('y1', String(cornerY));
				hLine.setAttribute('x2', String(cornerX - dx * BRACKET_LEN));
				hLine.setAttribute('y2', String(cornerY));

				// Vertical arm: from corner, going inward (opposite direction of dy)
				vLine.setAttribute('x1', String(cornerX));
				vLine.setAttribute('y1', String(cornerY));
				vLine.setAttribute('x2', String(cornerX));
				vLine.setAttribute('y2', String(cornerY - dy * BRACKET_LEN));
			});
		});

		// Remove brackets after ~600ms
		for (const b of bracketLines) {
			removeAfter(b, 600);
		}

		// Shrinking lock circle
		const lockCircle = circle(svg, tx, ty, START_OFFSET, {
			fill: 'none',
			stroke: color,
			'stroke-width': 1.5,
			opacity: 0.6
		});
		animateRaf(500, (progress) => {
			const r = START_OFFSET + (END_OFFSET - START_OFFSET) * progress;
			lockCircle.setAttribute('r', String(r));
			// Fade out in the last portion
			if (progress > 0.7) {
				lockCircle.setAttribute('opacity', String(0.6 * (1 - (progress - 0.7) / 0.3)));
			}
		});
		removeAfter(lockCircle, 800);

		// Brief bright pulse at center
		after(250, () => {
			const pulse = circle(svg, tx, ty, 2, {
				fill: color,
				opacity: 0.95
			});
			pulse.style.transformOrigin = `${tx}px ${ty}px`;
			animateRaf(
				300,
				(progress) => {
					pulse.setAttribute('r', String(2 + 10 * progress));
					pulse.setAttribute('opacity', String(0.95 * (1 - progress)));
				},
				() => pulse.remove()
			);
		});

		// "MARKED!" float text
		floatText(svg, tx, ty - 18, 'MARKED!', color, 400);
	});
}
