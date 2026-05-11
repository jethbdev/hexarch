/**
 * Anti-Air — Drone Jam
 * Radar pulses → lock-on reticle → AA missile arcs up → SHOT DOWN!
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone, animAaLock } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const antiAirProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		animAaLock(svg, unit.x, unit.y, target.x, target.y);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
