/**
 * Destroyer — Sonar Sweep
 * Expanding sonar rings + rotating sweep arm, reveal flashes on nearby tiles,
 * then "DETECTED" / "SONAR SWEEP" callouts.
 *
 * Extending: a custom skin can re-export only `ability` and reuse the generic
 * `attack` / `defend` / `reaction` helpers, or replace any of them.
 */
import type { AnimationProvider } from '../../../types';
import {
	animAbilityHexStrikeZone,
	animSonarHtml,
	animRevealFlashHtml,
	animFloatTextHtml
} from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const destroyerProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, aoeHexes = [] } = ctx;
		animAbilityHexStrikeZone(ctx);
		animSonarHtml(svg, unit.x, unit.y, '#00e5ff', 4);
		if (aoeHexes.length > 0) {
			animRevealFlashHtml(svg, aoeHexes, '#22ee88', 350);
		}
		animFloatTextHtml(svg, unit.x, unit.y - 36, 'SONAR SWEEP', '#00e5ff', 600);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
