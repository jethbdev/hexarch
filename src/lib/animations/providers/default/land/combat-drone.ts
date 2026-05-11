/**
 * Combat Drone — Quick Strike
 * Hover bob → 2x drone missiles in quick succession → land-explosion at
 * target → STRIKE! → dash away with speed trails.
 */
import type { AnimationProvider } from '../../../types';
import { el } from '../../../engine/svgUtils';
import { after } from '../../../AnimationScheduler';
import { fireDroneMissile } from '../../../engine/htmlProjectiles';
import { animExplosion } from '../../../engine/htmlExplosions';
import { animAbilityHexStrikeZone, animFloatTextHtml } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const combatDroneProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target, unitEl, enemyEl } = ctx;
		animAbilityHexStrikeZone(ctx);
		if (!target) return;
		const sx = unit.x;
		const sy = unit.y;
		const tx = target.x;
		const ty = target.y;

		// Hover bob
		after(80, () => {
			if (!unitEl) return;
			unitEl.style.transition = 'transform 0.3s ease-in-out';
			unitEl.style.transform = 'translateY(-5px)';
			after(320, () => {
				if (unitEl) unitEl.style.transform = 'translateY(0)';
			});
		});

		// Fire two drone missiles in quick succession
		after(300, () => {
			fireDroneMissile(svg, sx + 20, sy - 3, tx - 12, ty - 3, '#22ee88');
			after(150, () => {
				fireDroneMissile(svg, sx + 20, sy + 3, tx - 12, ty + 3, '#00e5ff');
			});
		});

		// Impact at enemy
		after(620, () => {
			animExplosion(svg, tx, ty, '#22ee88', 0.75);
			animFloatTextHtml(svg, tx, ty - 5, 'STRIKE!', '#22ee88', 280);
			if (enemyEl) {
				enemyEl.style.animation = 'unit-shake 0.35s ease-in-out';
			}
		});

		// Dash away with speed trails
		after(1050, () => {
			if (!unitEl) return;
			for (let i = 0; i < 3; i++) {
				after(i * 40, () => {
					const trail = el(
						'line',
						{
							x1: sx + 10,
							y1: sy + (i - 1) * 7,
							x2: sx + 85,
							y2: sy + (i - 1) * 7,
							stroke: '#22ee88',
							'stroke-width': '0.9',
							'stroke-dasharray': '6 4',
							opacity: '0'
						},
						svg
					);
					trail.style.animation = 'speed-trail 0.4s ease-out forwards';
					setTimeout(() => trail.remove(), 500);
				});
			}
			unitEl.style.transition = 'transform 0.5s cubic-bezier(0.5,0,0.9,0.8)';
			// Dash about 4 hex columns to the right (≈ 4 * hexRadius * sqrt(3))
			const dashDx = (ctx.hexRadius ?? 30) * Math.sqrt(3) * 4;
			unitEl.style.transform = `translate(${dashDx}px, 0)`;
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
