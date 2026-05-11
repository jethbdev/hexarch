/**
 * Hovercraft — Rapid Deployment
 * Jet wash + speed-trail streaks → dashes across the map → arrival dust +
 * deploy diamond + DEPLOY! callout.
 */
import type { AnimationProvider } from '../../../types';
import { el } from '../../../engine/svgUtils';
import { after } from '../../../AnimationScheduler';
import { animAbilityHexStrikeZone, animSparksHtml, animFloatTextHtml } from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const hovercraftProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, unitEl, hexRadius = 30 } = ctx;
		const sx = unit.x;
		const sy = unit.y;
		// Hovercraft dashes 4 hex columns to the right.
		const tx = sx + hexRadius * Math.sqrt(3) * 4;
		const ty = sy;
		animAbilityHexStrikeZone(ctx, { extraCells: [{ x: tx, y: ty }] });

		// Jet wash / skirt exhaust burst
		after(50, () => {
			for (let i = -1; i <= 1; i++) {
				const exhaust = el(
					'ellipse',
					{
						cx: sx - 5,
						cy: sy + i * 8,
						rx: '12',
						ry: '4',
						fill: '#22ee88',
						opacity: '0.5'
					},
					svg
				);
				exhaust.style.animation = 'flame-out 0.4s ease-out forwards';
				setTimeout(() => exhaust.remove(), 500);
			}
			animSparksHtml(svg, sx, sy, '#22ee88', 6, 0);
		});

		// Speed trail lines
		after(80, () => {
			for (let i = 0; i < 4; i++) {
				after(i * 45, () => {
					const trail = el(
						'line',
						{
							x1: sx + 15,
							y1: sy + (i - 1.5) * 7,
							x2: tx - 10,
							y2: sy + (i - 1.5) * 7,
							stroke: '#22ee88',
							'stroke-width': '0.9',
							'stroke-dasharray': '8 5',
							opacity: '0'
						},
						svg
					);
					trail.style.animation = 'speed-trail 0.55s ease-out forwards';
					setTimeout(() => trail.remove(), 650);
				});
			}
		});

		// Dash via CSS transition
		after(120, () => {
			if (!unitEl) return;
			unitEl.style.transition = 'transform 0.65s cubic-bezier(0.7,0,0.95,0.8)';
			unitEl.style.transform = `translate(${tx - sx}px, 0)`;
		});

		// Arrival
		after(820, () => {
			for (let i = 0; i < 3; i++) {
				after(i * 60, () => {
					const dust = el(
						'circle',
						{ cx: tx, cy: ty + (i - 1) * 8, r: '6', fill: '#22ee88', opacity: '0' },
						svg
					);
					dust.style.animation = 'flame-out 0.5s ease-out forwards';
					setTimeout(() => dust.remove(), 600);
				});
			}
			after(100, () => {
				const dmd = el(
					'polygon',
					{
						points: `${tx},${ty - 22} ${tx + 14},${ty} ${tx},${ty + 22} ${tx - 14},${ty}`,
						fill: 'none',
						stroke: '#22ee88',
						'stroke-width': '1.5',
						opacity: '0'
					},
					svg
				);
				dmd.style.animation = 'impact-pop 0.6s ease-out forwards';
				setTimeout(() => dmd.remove(), 800);
				const ring = el(
					'circle',
					{
						cx: tx,
						cy: ty,
						r: '5',
						fill: 'none',
						stroke: '#22ee88',
						'stroke-width': '2',
						opacity: '0'
					},
					svg
				);
				ring.style.animation = 'aoe-ring 0.7s ease-out forwards';
				setTimeout(() => ring.remove(), 900);
				animFloatTextHtml(svg, tx, ty - 28, 'DEPLOY!', '#22ee88', 120);
			});
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
