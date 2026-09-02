/**
 * animations/engine/tabAnimations.ts
 *
 * Generic ATTACK / DEFEND / REACTION animations ported from the HTML
 * reference prototype (`skill-animations_6_.html`). These are designed to
 * work for ANY unit by reading `ctx.unitMeta` (range / damage / accent /
 * `isSea` / `isMelee`) and using the engine helpers.
 *
 * Default providers delegate to these helpers from their `attack`/`defend`/
 * `reaction` methods. A skin pack that wants a custom visual for a single
 * unit's tab animation simply overrides that method in its provider — it
 * does NOT need to touch this file.
 *
 * Example custom override (Emberclaw skin Tank's reaction):
 *
 *   const emberTank: AnimationProvider = {
 *     ability(ctx)  { ... },
 *     attack(ctx)   { animAttackTab(ctx); },        // reuse generic
 *     defend(ctx)   { animDefendTab(ctx); },        // reuse generic
 *     reaction(ctx) { customEmberReaction(ctx); }   // unit-specific
 *   };
 */

import type { AnimationContext } from '../types';
import {
	hexCorners,
	cornersToString,
	hexToScreen,
	hexRangeUnionOutlinePoints,
	reactionApproachStartHex,
	screenToHex
} from '$lib/engine/map/HexMath';
import { el } from './svgUtils';
import { after } from '../AnimationScheduler';
import {
	animFloatTextHtml,
	animShockwaveHtml,
	animSparksHtml,
	placeEnemyToken
} from './htmlEffects';
import { animArcShell, animMuzzleFlashAngle, fireNavalMissile } from './htmlProjectiles';

// ─── Helper utilities ────────────────────────────────────────────────────────

function unitIsSea(ctx: AnimationContext): boolean {
	return ctx.unitMeta?.isSea ?? false;
}

function unitIsMelee(ctx: AnimationContext): boolean {
	return (ctx.unitMeta?.range ?? 2) <= 1;
}

function unitDmg(ctx: AnimationContext): string {
	const d = ctx.unitMeta?.damage;
	if (d === undefined || d === null) return '??';
	const s = String(d).replace(/[^0-9]/g, '');
	return s || '??';
}

function unitAccent(ctx: AnimationContext, fallback: string): string {
	return ctx.unitMeta?.accent ?? ctx.colors.primary ?? fallback;
}

function shake(el?: SVGGElement): void {
	if (!el) return;
	el.style.animation = 'unit-shake 0.4s ease-in-out';
	setTimeout(() => {
		el.style.animation = '';
	}, 500);
}

// ─── ATTACK TAB ──────────────────────────────────────────────────────────────

/**
 * Generic ATTACK tab animation:
 *   - dashed range line from unit → enemy position
 *   - muzzle flash + projectile (naval missile / arc shell / lurch) at attacker
 *   - impact: shockwave + sparks + damage number + enemy shake
 *
 * Requires `ctx.target` to be set. If the consumer has not placed an enemy
 * token, one is created at `ctx.target` so the shake animation has a subject.
 */
export function animAttackTab(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;

	const accent = unitAccent(ctx, '#3b82f6');
	const sea = unitIsSea(ctx);
	const melee = unitIsMelee(ctx);
	const dmgStr = unitDmg(ctx);

	const enemyG = ctx.enemyEl ?? placeEnemyToken(svg, target.x, target.y, 'E');

	// Range line + label
	after(40, () => {
		const rangeLine = el(
			'line',
			{
				x1: unit.x,
				y1: unit.y,
				x2: target.x,
				y2: target.y,
				stroke: accent,
				'stroke-width': '0.8',
				'stroke-dasharray': '4 3',
				opacity: '0'
			},
			svg
		);
		rangeLine.style.transition = 'opacity 0.3s';
		after(30, () => {
			rangeLine.style.opacity = '0.35';
		});
		setTimeout(() => rangeLine.remove(), 2400);

		if (ctx.unitMeta?.range !== undefined) {
			const rngTxt = el(
				'text',
				{
					x: ((unit.x + target.x) / 2).toFixed(1),
					y: (unit.y - 12).toFixed(1),
					fill: accent,
					'text-anchor': 'middle',
					'font-size': '8',
					'font-family': 'Share Tech Mono,monospace',
					opacity: '0'
				},
				svg
			);
			rngTxt.textContent = 'RANGE: ' + ctx.unitMeta.range;
			rngTxt.style.animation = 'data-pop 1.0s ease-out forwards';
			setTimeout(() => rngTxt.remove(), 1200);
		}
	});

	// Muzzle flash at attacker
	after(120, () => {
		const flash = el(
			'circle',
			{ cx: unit.x + 18, cy: unit.y, r: '6', fill: accent, opacity: '0' },
			svg
		);
		flash.style.animation = 'muzzle-flash 0.22s ease-out forwards';
		setTimeout(() => flash.remove(), 280);
	});

	if (melee) {
		// Lurch forward, impact, snap back
		const allyG = ctx.unitEl;
		const dx = target.x - unit.x - 20;
		after(120, () => {
			if (allyG) {
				allyG.style.transition = 'transform 0.22s ease-in';
				allyG.style.transform = `translate(${dx}px, 0px)`;
			}
		});
		after(360, () => {
			animShockwaveHtml(svg, target.x - 16, target.y, accent, 0);
			animSparksHtml(svg, target.x - 16, target.y, accent, 12, 0);
			animFloatTextHtml(svg, target.x, target.y - 12, '-' + dmgStr, '#ff3355', 80);
			shake(enemyG);
			const imp = el(
				'circle',
				{ cx: target.x - 16, cy: target.y, r: '12', fill: accent, opacity: '0' },
				svg
			);
			imp.style.animation = 'impact-pop 0.5s ease-out forwards';
			setTimeout(() => imp.remove(), 600);
		});
		after(700, () => {
			if (allyG) {
				allyG.style.transition = 'transform 0.25s ease-out';
				allyG.style.transform = 'translate(0px, 0px)';
			}
		});
		animFloatTextHtml(svg, target.x, target.y - 28, 'ATTACK', '#ff3355', 900);
	} else if (sea) {
		after(140, () => {
			animMuzzleFlashAngle(svg, unit.x, unit.y, 0, accent);
			fireNavalMissile(svg, unit.x + 16, unit.y, target.x - 14, target.y, accent, 60, () => {
				animFloatTextHtml(svg, target.x, target.y - 12, '-' + dmgStr, '#ff3355', 80);
				animFloatTextHtml(svg, target.x, target.y - 28, 'ATTACK', accent, 280);
				shake(enemyG);
			});
		});
	} else {
		after(140, () => {
			animMuzzleFlashAngle(svg, unit.x, unit.y, 10, accent);
			animArcShell(
				svg,
				unit.x + 16,
				unit.y,
				target.x - 14,
				target.y,
				accent,
				'#ff7722',
				60,
				() => {
					animFloatTextHtml(svg, target.x, target.y - 12, '-' + dmgStr, '#ff3355', 80);
					animFloatTextHtml(svg, target.x, target.y - 28, 'ATTACK', accent, 280);
					shake(enemyG);
				}
			);
		});
	}
}

// ─── DEFEND TAB ──────────────────────────────────────────────────────────────

/**
 * Generic DEFEND tab animation:
 *   shield aura materializes → enemy fires → shield absorbs hit (no full
 *   explosion) → "REDUCED!" / "DMG ↓" float → Overwatch hint.
 *
 * Shield geometry stays visible until the incoming projectile **impact**
 * callback runs, then fades out (no fixed early removal).
 */
export function animDefendTab(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	const ux = unit.x;
	const uy = unit.y;
	const ex = target?.x ?? unit.x + 90;
	const ey = target?.y ?? unit.y;
	const sea = unitIsSea(ctx);

	// Place enemy attacker token (if not provided)
	if (!ctx.enemyEl) {
		placeEnemyToken(svg, ex, ey, 'A');
	}

	// 1. Shield aura
	after(60, () => {
		const shieldRing = el(
			'circle',
			{
				cx: ux,
				cy: uy,
				r: '22',
				fill: 'none',
				stroke: '#22ee88',
				'stroke-width': '2.5',
				opacity: '0'
			},
			svg
		);
		let st: number | null = null;
		const shieldIn = (ts: number) => {
			if (st === null) st = ts;
			const t = Math.min((ts - st) / 380, 1);
			shieldRing.setAttribute('r', (14 + 8 * t).toFixed(1));
			shieldRing.style.opacity = (t < 0.5 ? t * 2 * 0.85 : 0.85).toFixed(2);
			if (t < 1) requestAnimationFrame(shieldIn);
		};
		requestAnimationFrame(shieldIn);

		const shieldPoly = el(
			'polygon',
			{
				points: '0,-22 19,-11 19,11 0,22 -19,11 -19,-11',
				fill: 'rgba(34,238,136,0.06)',
				stroke: '#22ee88',
				'stroke-width': '1.5',
				opacity: '0',
				transform: `translate(${ux},${uy})`
			},
			svg
		);
		shieldPoly.style.transition = 'opacity 0.35s ease-out';
		after(40, () => {
			shieldPoly.style.opacity = '1';
		});

		const dismissShields = () => {
			shieldRing.style.transition = 'opacity 0.35s ease-out';
			shieldPoly.style.transition = 'opacity 0.35s ease-out';
			shieldRing.style.opacity = '0';
			shieldPoly.style.opacity = '0';
			setTimeout(() => {
				shieldRing.remove();
				shieldPoly.remove();
			}, 400);
		};

		// 1 AP — DEFEND label
		after(150, () => {
			const apTxt = el(
				'text',
				{
					x: ux - 30,
					y: uy - 30,
					fill: '#22ee88',
					'font-size': '9',
					'font-family': 'Share Tech Mono,monospace',
					'font-weight': '700',
					opacity: '0'
				},
				svg
			);
			apTxt.textContent = '1 AP — DEFEND';
			apTxt.style.animation = 'data-pop 1.2s ease-out forwards';
			setTimeout(() => apTxt.remove(), 1400);
		});

		// 2. Enemy fires; shield absorbs
		after(700, () => {
			const onAbsorb = () => {
				const absorb = el(
					'circle',
					{
						cx: ux,
						cy: uy,
						r: '18',
						fill: 'none',
						stroke: '#22ee88',
						'stroke-width': '4',
						opacity: '0.9'
					},
					svg
				);
				let ast: number | null = null;
				const absorbAnim = (ts: number) => {
					if (ast === null) ast = ts;
					const t = Math.min((ts - ast) / 350, 1);
					absorb.setAttribute('r', (18 + 12 * t).toFixed(1));
					absorb.style.opacity = (0.9 * (1 - t)).toFixed(2);
					if (t < 1) requestAnimationFrame(absorbAnim);
					else absorb.remove();
				};
				requestAnimationFrame(absorbAnim);
				animSparksHtml(svg, ux, uy, '#22ee88', 10, 0);
				animFloatTextHtml(svg, ux, uy - 20, 'REDUCED!', '#22ee88', 120);
				animFloatTextHtml(svg, ux, uy - 6, 'DMG ↓', '#22ee88', 320);
				shieldPoly.style.transition = 'opacity 0.08s';
				shieldPoly.style.opacity = '0.4';
				after(160, () => {
					shieldPoly.style.opacity = '1';
				});
				after(420, dismissShields);
			};

			if (sea) {
				fireNavalMissile(svg, ex - 14, ey, ux + 16, uy, '#ff3355', 0, onAbsorb);
			} else {
				animArcShell(svg, ex - 14, ey, ux + 16, uy, '#ff3355', '#ff7722', 0, onAbsorb);
			}
		});

		// 3. Overwatch hint
		after(1400, () => {
			const hint = el(
				'text',
				{
					x: ux - 50,
					y: uy + 38,
					fill: 'rgba(34,238,136,0.55)',
					'font-size': '7.5',
					'font-family': 'Share Tech Mono,monospace',
					opacity: '0'
				},
				svg
			);
			hint.textContent = 'OVERWATCH: INCREASED REDUCTION';
			hint.style.animation = 'data-pop 1.4s ease-out forwards';
			setTimeout(() => hint.remove(), 1700);
		});
	});
}

// ─── REACTION TAB ────────────────────────────────────────────────────────────

/**
 * Earliest delay (ms) for reaction **shots** after {@link runReactionEnemyApproachGlide}:
 * glide is scheduled at 250ms with a ~550ms CSS transition on `enemyEl`.
 * Matches `animReactionTab`’s “enemy entered range” phase (`after(830, …)`).
 */
export const REACTION_ENEMY_GLIDE_DONE_MS = 830;

/**
 * When the fleet preview (or battle) hosts the enemy token at the reaction
 * endpoint, offset it to the approach start hex and glide it into range — same
 * timing as {@link animReactionTab}. Custom skin `reaction` overrides should
 * call this first so the enemy does not pop in at the final hex.
 *
 * @returns The `<g>` that represents the enemy (for shake / follow-up), or null.
 */
export function runReactionEnemyApproachGlide(ctx: AnimationContext): SVGGElement | null {
	const { svg, unit, target } = ctx;
	if (!target) return null;

	const range = ctx.unitMeta?.range ?? 1;
	const hr = ctx.hexRadius ?? 30;
	const ux = unit.x;
	const uy = unit.y;
	const clip = ctx.previewHexClip;
	const allyH = ctx.allyHex ?? screenToHex(ux, uy, hr);
	const enemyH = ctx.enemyHex ?? screenToHex(target.x, target.y, hr);
	let startX: number;
	let startY: number;
	if (clip) {
		const startHex = reactionApproachStartHex(allyH, enemyH, range, hr, clip);
		const sp = hexToScreen(startHex.q, startHex.r, hr);
		startX = sp.x;
		startY = sp.y;
	} else {
		const dx = target.x - ux;
		const dy = target.y - uy;
		const len = Math.hypot(dx, dy) || 1;
		startX = target.x + (dx / len) * 80;
		startY = target.y + (dy / len) * 80;
	}

	const externallyPlaced = !!ctx.enemyEl;
	const enemyG = ctx.enemyEl ?? placeEnemyToken(svg, startX, startY, 'E');

	if (enemyG) {
		enemyG.style.transition = 'none';
		if (externallyPlaced) {
			enemyG.style.transform = `translate(${startX - target.x}px, ${startY - target.y}px)`;
		} else {
			enemyG.style.transform = 'translate(0px, 0px)';
		}
	}

	after(250, () => {
		if (enemyG) {
			requestAnimationFrame(() => {
				enemyG.style.transition = 'transform 0.55s cubic-bezier(0.4,0,0.8,1)';
				if (externallyPlaced) {
					enemyG.style.transform = 'translate(0px, 0px)';
				} else {
					enemyG.style.transform = `translate(${target.x - startX}px, ${target.y - startY}px)`;
				}
			});
		}
		for (let i = 0; i < 3; i++) {
			after(i * 50, () => {
				const tr = el(
					'line',
					{
						x1: startX - 10 - i * 12,
						y1: startY + (i - 1) * 5,
						x2: startX + 18,
						y2: startY + (i - 1) * 5,
						stroke: '#ff3355',
						'stroke-width': '0.8',
						'stroke-dasharray': '5 4',
						opacity: '0'
					},
					svg
				);
				tr.style.animation = 'speed-trail 0.45s ease-out forwards';
				setTimeout(() => tr.remove(), 600);
			});
		}
	});

	return enemyG;
}

/**
 * Generic REACTION tab animation:
 *   range ring → enemy MOVES into range → REACTION! trigger flash → unit
 *   auto-fires (naval missile / arc shell / melee) → impact + damage float
 *   → Rapid Response hint.
 *
 * Requires `ctx.target` to be set: the enemy starts on a hex **outside**
 * weapon range (when `previewHexClip` + `allyHex`/`enemyHex` are set) and
 * glides into `target`.
 */
export function animReactionTab(ctx: AnimationContext): void {
	const { svg, unit, target } = ctx;
	if (!target) return;

	const sea = unitIsSea(ctx);
	const melee = unitIsMelee(ctx);
	const dmgStr = unitDmg(ctx);
	const range = ctx.unitMeta?.range ?? 1;
	const hr = ctx.hexRadius ?? 30;

	const ux = unit.x;
	const uy = unit.y;

	const clip = ctx.previewHexClip;
	const enemyG = runReactionEnemyApproachGlide(ctx);

	// Range outline = outer boundary of all in-range hex tiles (clipped on preview grid)
	after(40, () => {
		const outlinePts = clip
			? hexRangeUnionOutlinePoints(ctx.allyHex ?? screenToHex(ux, uy, hr), range, hr, clip)
			: [];
		const ringPts =
			outlinePts.length > 0
				? cornersToString(outlinePts)
				: cornersToString(hexCorners(ux, uy, range * hr * Math.sqrt(3)));
		const rangeRing = el(
			'polygon',
			{
				points: ringPts,
				fill: 'none',
				stroke: 'rgba(255,204,68,0.2)',
				'stroke-width': '1.2',
				'stroke-dasharray': '5 4',
				opacity: '0'
			},
			svg
		);
		rangeRing.style.transition = 'opacity 0.4s ease-out';
		after(60, () => {
			rangeRing.style.opacity = '1';
		});
		setTimeout(() => rangeRing.remove(), 2800);

		const labelTopY =
			outlinePts.length > 0 ? Math.min(...outlinePts.map((p) => p[1])) - 8 : uy - range * hr * Math.sqrt(3) - 8;
		const rngTxt = el(
			'text',
			{
				x: ux,
				y: labelTopY,
				fill: 'rgba(255,204,68,0.55)',
				'text-anchor': 'middle',
				'font-size': '7.5',
				'font-family': 'Share Tech Mono,monospace',
				opacity: '0'
			},
			svg
		);
		rngTxt.textContent = 'REACTION RANGE: ' + range;
		rngTxt.style.animation = 'data-pop 1.0s ease-out 0.1s forwards';
		setTimeout(() => rngTxt.remove(), 1300);
	});

	// 1. Enemy glide + speed trails — {@link runReactionEnemyApproachGlide}

	// 2. REACTION! trigger when enemy enters range
	after(830, () => {
		const trigPts = cornersToString(hexCorners(ux, uy, 18));
		const trig = el(
			'polygon',
			{
				points: trigPts,
				fill: 'none',
				stroke: '#ffcc44',
				'stroke-width': '2.5',
				opacity: '0'
			},
			svg
		);
		trig.style.animation = 'impact-pop 0.4s ease-out forwards';
		setTimeout(() => trig.remove(), 500);

		const reactTxt = el(
			'text',
			{
				x: ux - 2,
				y: uy - 34,
				fill: '#ffcc44',
				'text-anchor': 'middle',
				'font-size': '11',
				'font-family': 'Rajdhani,sans-serif',
				'font-weight': '700',
				opacity: '0'
			},
			svg
		);
		reactTxt.textContent = '⚡ REACTION!';
		reactTxt.style.animation = 'float-text 1.4s ease-out forwards';
		setTimeout(() => reactTxt.remove(), 1500);

		after(120, () => {
			const freeTxt = el(
				'text',
				{
					x: ux - 2,
					y: uy - 22,
					fill: 'rgba(255,204,68,0.7)',
					'text-anchor': 'middle',
					'font-size': '8',
					'font-family': 'Share Tech Mono,monospace',
					opacity: '0'
				},
				svg
			);
			freeTxt.textContent = 'FREE — NO AP COST';
			freeTxt.style.animation = 'data-pop 1.2s ease-out 0.1s forwards';
			setTimeout(() => freeTxt.remove(), 1400);
		});

		// 3. Reaction fire
		after(260, () => {
			if (melee) {
				animShockwaveHtml(svg, target.x - 10, target.y, '#ffcc44', 0);
				animSparksHtml(svg, target.x - 10, target.y, '#ffcc44', 10, 0);
				animFloatTextHtml(svg, target.x, target.y, 'REACTS!', '#ffcc44', 80);
				shake(enemyG ?? undefined);
				animFloatTextHtml(svg, target.x, target.y - 18, '-' + dmgStr, '#ff3355', 200);
			} else if (sea) {
				fireNavalMissile(svg, ux + 18, uy, target.x - 12, target.y, '#ffcc44', 0, () => {
					animFloatTextHtml(svg, target.x, target.y - 12, '-' + dmgStr, '#ff3355', 80);
					shake(enemyG ?? undefined);
				});
			} else {
				animArcShell(svg, ux + 18, uy, target.x - 12, target.y, '#ffcc44', '#ff7722', 0, () => {
					animFloatTextHtml(svg, target.x, target.y - 12, '-' + dmgStr, '#ff3355', 80);
					shake(enemyG ?? undefined);
				});
			}
		});


		// 4. Rapid Response hint
		after(1350, () => {
			const hint = el(
				'text',
				{
					x: ux - 50,
					y: uy + 38,
					fill: 'rgba(255,204,68,0.55)',
					'font-size': '7.5',
					'font-family': 'Share Tech Mono,monospace',
					opacity: '0'
				},
				svg
			);
			hint.textContent = 'RAPID RESPONSE: +15% FIRST REACTION';
			hint.style.animation = 'data-pop 1.4s ease-out forwards';
			setTimeout(() => hint.remove(), 1700);
		});
	});
}
