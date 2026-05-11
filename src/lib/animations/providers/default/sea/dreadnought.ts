/**
 * Dreadnought — Apocalypse Cannon
 * Charge buildup at the dreadnought, then a salvo of naval missiles to each
 * AoE hex with damage / APOCALYPSE! callouts.
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone } from '../../../engine/htmlEffects';
import { animCannonCharge } from '../../../engine/htmlProjectiles';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const dreadnoughtProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, aoeHexes = [] } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (aoeHexes.length === 0) return;
		animCannonCharge(svg, unit.x, unit.y, aoeHexes);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
