/**
 * Flame Tank — Napalm Burst
 * Pressure vents → ignition flash → 6-direction napalm jets and tongues →
 * pools on adjacent hexes → shimmer, smoke columns, ember shower → NAPALM!
 */
import type { AnimationProvider } from '../../../types';
import { animAbilityHexStrikeZone, animFlame } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const flameTankProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, aoeHexes = [], hexRadius = 30 } = ctx;
		// Self-centered AoE: highlight caster hex + every neighbor tile that takes splash.
		const splash = aoeHexes.length > 0 ? aoeHexes : undefined;
		animAbilityHexStrikeZone(ctx, { strikeCells: splash ? [unit, ...splash] : [unit] });
		animFlame(svg, unit.x, unit.y, hexRadius, splash);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
