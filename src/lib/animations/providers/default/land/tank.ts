/**
 * Tank — Armor Push
 * Shield burst → unit rams forward → impact shockwave + sparks + SMASH! →
 * pushes the enemy.
 */
import type { AnimationProvider } from '../../../types';
import { el } from '../../../engine/svgUtils';
import { after } from '../../../AnimationScheduler';
import {
	animAbilityHexStrikeZone,
	animShockwaveHtml,
	animSparksHtml,
	animFloatTextHtml
} from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const tankProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target, unitEl, enemyEl } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		const sx = unit.x;
		const sy = unit.y;
		const tx = target.x;
		const ty = target.y;

		// Shield burst flash
		after(80, () => {
			const shield = el(
				'circle',
				{
					cx: sx,
					cy: sy,
					r: '28',
					fill: 'none',
					stroke: '#3b82f6',
					'stroke-width': '3',
					opacity: '0'
				},
				svg
			);
			shield.style.animation = 'reveal-flash 0.5s ease-out forwards';
			setTimeout(() => shield.remove(), 600);
			animSparksHtml(svg, sx, sy, '#3b82f6', 6, 0);
		});

		// Ram forward via CSS transform on the unit <g>
		after(350, () => {
			if (!unitEl) return;
			const dx = tx - sx - 30;
			unitEl.style.transition = 'transform 0.45s cubic-bezier(0.6,0.1,1,0.6)';
			unitEl.style.transform = `translate(${dx}px, 0px)`;
		});

		// Impact
		after(820, () => {
			animShockwaveHtml(svg, tx - 20, ty, '#ff3355', 0);
			animSparksHtml(svg, tx - 20, ty, '#ffcc44', 14, 0);
			animFloatTextHtml(svg, tx, ty, 'SMASH!', '#ff3355', 80);
			if (enemyEl) {
				enemyEl.style.animation = 'unit-shake 0.4s ease-in-out';
			}
			const imp = el(
				'circle',
				{ cx: tx - 20, cy: ty, r: '14', fill: '#ff3355', opacity: '0' },
				svg
			);
			imp.style.animation = 'impact-pop 0.5s ease-out forwards';
			setTimeout(() => imp.remove(), 600);
		});

		// Push enemy
		after(1050, () => {
			if (enemyEl) {
				enemyEl.style.transition = 'transform 0.3s ease-out';
				enemyEl.style.transform = 'translate(20px, 0)';
			}
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
