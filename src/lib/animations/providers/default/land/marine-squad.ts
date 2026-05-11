/**
 * Marine Squad — Boarding Assault
 * Grappling hooks fire out → unit charges along the ropes → melee impact
 * with shockwave + sparks + BOARD! → enemy shakes.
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

export const marineSquadProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target, unitEl, enemyEl } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		const sx = unit.x;
		const sy = unit.y;
		const tx = target.x;
		const ty = target.y;

		// Fire grappling hooks
		after(150, () => {
			for (let i = -1; i <= 1; i++) {
				const oy = i * 6;
				const hook = el(
					'line',
					{
						x1: sx + 18,
						y1: sy + oy,
						x2: sx + 18,
						y2: sy + oy,
						stroke: '#ff3355',
						'stroke-width': '1.2',
						opacity: '0.9'
					},
					svg
				);
				after(20, () => {
					hook.style.transition = 'all 0.25s ease-out';
					hook.setAttribute('x2', String(tx - 14));
					hook.setAttribute('y2', String(ty + oy));
				});
				setTimeout(() => hook.remove(), 1400);
				after(280, () => {
					const tip = el(
						'circle',
						{ cx: tx - 14, cy: ty + oy, r: '2.5', fill: '#ffcc44', opacity: '0.9' },
						svg
					);
					setTimeout(() => tip.remove(), 1100);
				});
			}
		});

		// Charge forward along the ropes
		after(500, () => {
			if (!unitEl) return;
			const dx = tx - sx - 22;
			unitEl.style.transition = 'transform 0.38s cubic-bezier(0.4,0,1,0.7)';
			unitEl.style.transform = `translate(${dx}px, 0)`;
		});

		// Melee impact
		after(880, () => {
			animShockwaveHtml(svg, tx - 10, ty, '#ff3355', 0);
			animSparksHtml(svg, tx - 10, ty, '#ffcc44', 14, 0);
			animFloatTextHtml(svg, tx, ty, 'BOARD!', '#ff3355', 80);
			if (enemyEl) {
				enemyEl.style.animation = 'unit-shake 0.45s ease-in-out';
			}
			const clash = el(
				'circle',
				{
					cx: tx - 10,
					cy: ty,
					r: '14',
					fill: 'none',
					stroke: '#ff3355',
					'stroke-width': '2',
					opacity: '0'
				},
				svg
			);
			clash.style.animation = 'impact-pop 0.55s ease-out forwards';
			setTimeout(() => clash.remove(), 700);
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
