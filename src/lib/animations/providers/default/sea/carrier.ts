/**
 * Carrier — Drone Recon
 * A drone arcs from the carrier to a target hex, hover-scans, then reveals
 * a cluster of nearby tiles.
 */
import type { AnimationProvider } from '../../../types';
import { animDroneSweep } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const carrierProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target, aoeHexes = [] } = ctx;
		// Use the first AoE hex as the destination; fall back to target.
		const destination = aoeHexes[0] ?? target;
		if (!destination) return;
		animDroneSweep(
			svg,
			unit.x,
			unit.y,
			destination.x,
			destination.y,
			'#22ee88',
			aoeHexes,
			ctx.hexRadius ?? 30
		);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
