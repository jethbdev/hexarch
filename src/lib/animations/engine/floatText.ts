import type { AnimationSVG } from '../types';
import { floatText, screenFlash } from './svgUtils';
import { after } from '../AnimationScheduler';

/** Float damage number above a position (red color, larger font) */
export function animDamageNumber(
	svg: AnimationSVG,
	x: number,
	y: number,
	damage: number,
	delayMs = 0
): void {
	floatText(svg, x, y - 14, `-${damage}`, '#ff3355', delayMs);
}

/** Float a status label (like "SHIELD!", "EVADED!", etc.) */
export function animStatusLabel(
	svg: AnimationSVG,
	x: number,
	y: number,
	label: string,
	color: string,
	delayMs = 0
): void {
	floatText(svg, x, y - 28, label, color, delayMs);
}

/** Float a critical hit indicator with pulsing effect */
export function animCriticalHit(
	svg: AnimationSVG,
	x: number,
	y: number,
	delayMs = 0
): void {
	// Float "CRITICAL!" text in gold
	floatText(svg, x, y - 28, 'CRITICAL!', '#ffcc44', delayMs);

	// Brief screen flash to emphasize the critical hit
	after(delayMs, () => {
		screenFlash(svg, '#ffcc44', 0.15);
	});
}
