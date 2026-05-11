/**
 * Hacker Ship — Intercept Signals
 * Data beams to two enemy positions, extracting cooldown / movement data.
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone, animDataBeam } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const hackerShipProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target, aoeHexes = [] } = ctx;
		animAbilityHexStrikeZone(ctx);
		const targets = aoeHexes.length > 0 ? aoeHexes : target ? [target] : [];
		if (targets.length === 0) return;
		const labels = ['CD:2', 'CD:0', 'CD:1'].slice(0, targets.length);
		animDataBeam(svg, unit.x, unit.y, targets, '#00e5ff', labels);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
