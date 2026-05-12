/**
 * Destroyer — Sonar Sweep
 * Expanding sonar rings + RAF sweep wedge, reveal flashes on the full sonar disk,
 * float "SONAR ACTIVE", then bracket callouts + DETECTED from the reveal helper.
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
		const { svg, unit, aoeHexes = [], unitEl } = ctx;
		animAbilityHexStrikeZone(ctx);
		animSonarHtml(svg, unit.x, unit.y, '#00e5ff', 4, unitEl);
		if (aoeHexes.length > 0) {
			animRevealFlashHtml(svg, aoeHexes, '#22ee88', 350);
		}
		animFloatTextHtml(svg, unit.x, unit.y - 36, 'SONAR ACTIVE', '#00e5ff', 80);
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
