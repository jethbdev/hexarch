/**
 * Mine Layer — Deploy Mine
 * (Not in the HTML reference; a sensible default ability.)
 * Drops a pulsing mine marker on the target hex with a trip-wire reveal.
 */
import type { AnimationProvider } from '../../../types';
import { el } from '../../../engine/svgUtils';
import { after } from '../../../AnimationScheduler';
import {
	animAbilityHexStrikeZone,
	animFloatTextHtml,
	animShockwaveHtml,
	animSparksHtml
} from '../../../engine/htmlEffects';
import { animAttackTab, animDefendTab, animReactionTab } from '../../../engine/tabAnimations';

export const mineLayerProvider: AnimationProvider = {
	ability(ctx) {
		const { svg, unit, target } = ctx;
		animAbilityHexStrikeZone(ctx);
		const tx = target?.x ?? unit.x;
		const ty = target?.y ?? unit.y + 30;

		// Deploy arc — small projectile arcs from unit to drop point
		after(40, () => {
			const startX = unit.x + 10;
			const startY = unit.y;
			const dur = 420;
			const arcH = 32;
			const mine = el(
				'circle',
				{ cx: startX, cy: startY, r: '3.5', fill: '#a855f7', opacity: '0.95' },
				svg
			);
			let st: number | null = null;
			const step = (ts: number) => {
				if (st === null) st = ts;
				const t = Math.min((ts - st) / dur, 1);
				const px = startX + (tx - startX) * t;
				const py = startY + (ty - startY) * t - arcH * 4 * t * (1 - t);
				mine.setAttribute('cx', px.toFixed(1));
				mine.setAttribute('cy', py.toFixed(1));
				if (t < 1) requestAnimationFrame(step);
				else mine.remove();
			};
			requestAnimationFrame(step);
		});

		// Mine settles → pulsing ring + trip wire
		after(500, () => {
			const ring = el(
				'circle',
				{
					cx: tx,
					cy: ty,
					r: '4',
					fill: 'none',
					stroke: '#a855f7',
					'stroke-width': '2',
					opacity: '0'
				},
				svg
			);
			ring.style.animation = 'sonar-expand 1.4s ease-out infinite';
			setTimeout(() => ring.remove(), 2200);

			const mineBody = el(
				'circle',
				{
					cx: tx,
					cy: ty,
					r: '4',
					fill: '#a855f7',
					stroke: '#ffffff',
					'stroke-width': '1',
					opacity: '0.9'
				},
				svg
			);
			setTimeout(() => mineBody.remove(), 2400);

			animSparksHtml(svg, tx, ty, '#a855f7', 6, 0);
			animShockwaveHtml(svg, tx, ty, '#a855f7', 100);
			animFloatTextHtml(svg, tx, ty - 28, 'MINE ARMED', '#a855f7', 250);
		});
	},
	attack: animAttackTab,
	defend: animDefendTab,
	reaction: animReactionTab
};
