/**
 * animations/AnimationScheduler.ts
 * Manages setTimeout handles so in-flight animations can be cancelled
 * when a new game state event arrives (e.g. unit dies mid-animation).
 */

import type { Timeline, AnimationHandle } from './types';

const activeTimers: ReturnType<typeof setTimeout>[] = [];

/** Schedule a callback after `ms` milliseconds. Returns a cancel handle. */
export function after(ms: number, fn: () => void): AnimationHandle {
	const id = setTimeout(fn, ms);
	activeTimers.push(id);
	return {
		cancel() {
			clearTimeout(id);
		}
	};
}

/** Cancel ALL pending animation timers (call on new game event or unmount). */
export function clearAllTimers(): void {
	while (activeTimers.length) clearTimeout(activeTimers.pop()!);
}

/**
 * Build a chainable timeline.
 *
 * Usage:
 *   timeline()
 *     .at(0,   () => animMuzzleFlash(svg, sx, sy))
 *     .at(120, () => fireMissile(svg, sx, sy, tx, ty))
 *     .at(550, () => animExplosion(svg, tx, ty))
 *     .start();
 */
export function timeline(): Timeline {
	const steps: Array<{ ms: number; fn: () => void }> = [];

	const t: Timeline = {
		at(ms, fn) {
			steps.push({ ms, fn });
			return t;
		},
		start() {
			const handles = steps.map((s) => after(s.ms, s.fn));
			return {
				cancel() {
					handles.forEach((h) => h.cancel());
				}
			};
		}
	};

	return t;
}
