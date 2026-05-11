/**
 * Corvette — EMP Pulse
 * Charge pulses → lightning bolts → JAMMED!
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone, animEmp } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const corvetteProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		animEmp(svg, unit.x, unit.y, target.x, target.y);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
