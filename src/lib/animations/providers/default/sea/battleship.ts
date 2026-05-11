/**
 * Battleship — Naval Barrage
 * Fires a naval missile salvo at each AoE hex with damage / BARRAGE! callouts.
 */
import type { AnimationProvider } from '../../../types';
import { fireNavalMissile } from '../../../engine/htmlProjectiles';
import { animAbilityHexStrikeZone, animFloatTextHtml } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const battleshipProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, aoeHexes = [] } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (aoeHexes.length === 0) return;
		aoeHexes.forEach((tgt, i) => {
			fireNavalMissile(svg, unit.x, unit.y, tgt.x, tgt.y, '#ff3355', i * 200, () => {
				if (i === 0) {
					animFloatTextHtml(
						svg,
						tgt.x,
						tgt.y - 14,
						'-' + Math.floor(40 + Math.random() * 15),
						'#ff3355',
						80
					);
				}
				if (i === aoeHexes.length - 1) {
					animFloatTextHtml(svg, tgt.x, tgt.y - 14, 'BARRAGE!', '#ff7722', 80);
				}
			});
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
