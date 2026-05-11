/**
 * Artillery — Cluster Strike
 * Sequenced arc shells with muzzle flashes and damage / CLUSTER! callouts.
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone } from '../../../engine/htmlEffects';
import { animShellBarrage } from '../../../engine/htmlProjectiles';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const artilleryProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, aoeHexes = [] } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (aoeHexes.length === 0) return;
		animShellBarrage(svg, unit.x, unit.y, aoeHexes, '#ffcc44', '#ff7722');
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
