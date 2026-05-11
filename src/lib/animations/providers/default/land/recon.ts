/**
 * Recon — Mark Target
 * Laser line from recon to target, reticle drops in, ping rings, MARKED!.
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone, animMarkTarget } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const reconProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		animMarkTarget(svg, unit.x, unit.y, target.x, target.y);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
