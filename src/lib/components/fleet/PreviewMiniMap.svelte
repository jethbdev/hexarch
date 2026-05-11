<script lang="ts">
	import type { UnitType, HexCoord, BaseUnitStats } from '$lib/engine/state/types';
	import { hexToScreen, hexCorners, cornersToString, hexRangeUnionOutlinePointsString } from '$lib/engine/map/HexMath';
	import { placeEnemyToken } from '$lib/animations/engine/htmlEffects';
	import {
		type PreviewTab,
		runPreview,
		resolveAllyHex,
		resolveEnemyHex,
		resolveAoEHexes,
		resolveIslandHexes,
		resolveAbilityTraits,
		getRangeRadius,
		getRangeRingColor
	} from './PreviewAnimationBridge';

	// Ally skin components — one per unit type for the mini-map overlay
	import {
		DestroyerAlly,
		BattleshipAlly,
		SubmarineAlly,
		CarrierAlly,
		CorvetteAlly,
		HackerShipAlly,
		DreadnoughtAlly,
		TankAlly,
		ArtilleryAlly,
		ReconAlly,
		LandHackerAlly,
		AntiAirAlly,
		FlameTankAlly,
		CombatDroneAlly,
		MarineSquadAlly,
		HovercraftAlly,
		MineLayerAlly,
		DestroyerEnemy,
		BattleshipEnemy,
		SubmarineEnemy,
		CarrierEnemy,
		CorvetteEnemy,
		HackerShipEnemy,
		DreadnoughtEnemy,
		TankEnemy,
		ArtilleryEnemy,
		ReconEnemy,
		LandHackerEnemy,
		AntiAirEnemy,
		FlameTankEnemy,
		CombatDroneEnemy,
		MarineSquadEnemy,
		HovercraftEnemy,
		MineLayerEnemy
	} from '$lib/skins/default';
	/** All skin components accept at minimum a `size` prop. */
	type SkinComponent = import('svelte').Component<{ size?: number; [key: string]: unknown }>;

	interface Props {
		unitType: UnitType;
		unitStats: BaseUnitStats;
		previewType: PreviewTab;
		replayKey: number;
		/** Hex radius in SVG user units — 30 matches the reference HTML prototype. */
		hexRadius?: number;
		skinKey?: string;
	}

	interface HexTile {
		hex: HexCoord;
		center: { x: number; y: number };
		points: string;
		isAlly: boolean;
		isEnemy: boolean;
		isCollateral: boolean;
		isIsland: boolean;
	}

	let {
		unitType,
		unitStats,
		previewType,
		replayKey,
		hexRadius = 30,
		skinKey = 'default'
	}: Props = $props();

	// ---------------------------------------------------------------------------
	// Skin component map — keyed by UnitType for O(1) lookup
	// ---------------------------------------------------------------------------

	const UNIT_ALLY_SKIN: Record<string, SkinComponent> = {
		destroyer: DestroyerAlly,
		battleship: BattleshipAlly,
		submarine: SubmarineAlly,
		carrier: CarrierAlly,
		corvette: CorvetteAlly,
		hacker_ship: HackerShipAlly,
		dreadnought: DreadnoughtAlly,
		tank: TankAlly,
		artillery: ArtilleryAlly,
		recon: ReconAlly,
		land_hacker: LandHackerAlly,
		anti_air: AntiAirAlly,
		flame_tank: FlameTankAlly,
		combat_drone: CombatDroneAlly,
		marine_squad: MarineSquadAlly,
		hovercraft: HovercraftAlly,
		mine_layer: MineLayerAlly
	};

	/** Opposing unit uses the same unit type with the red enemy skin (fleet preview). */
	const UNIT_ENEMY_SKIN: Record<string, SkinComponent> = {
		destroyer: DestroyerEnemy,
		battleship: BattleshipEnemy,
		submarine: SubmarineEnemy,
		carrier: CarrierEnemy,
		corvette: CorvetteEnemy,
		hacker_ship: HackerShipEnemy,
		dreadnought: DreadnoughtEnemy,
		tank: TankEnemy,
		artillery: ArtilleryEnemy,
		recon: ReconEnemy,
		land_hacker: LandHackerEnemy,
		anti_air: AntiAirEnemy,
		flame_tank: FlameTankEnemy,
		combat_drone: CombatDroneEnemy,
		marine_squad: MarineSquadEnemy,
		hovercraft: HovercraftEnemy,
		mine_layer: MineLayerEnemy
	};

	/** Size (SVG user units) of the unit skin inside the foreignObject. */
	const UNIT_SKIN_SIZE = 60;

	/** Mini-map axial bounds (matches reference 7×5 prototype). */
	const GRID_COLS = 7;
	const GRID_ROWS = 5;

	// ---------------------------------------------------------------------------
	// Derived: Grid layout
	// ---------------------------------------------------------------------------

	const allyHex: HexCoord = $derived(resolveAllyHex(unitType));
	const enemyHex = $derived(resolveEnemyHex(unitType, previewType, allyHex));
	const allyCenter = $derived(hexToScreen(allyHex.q, allyHex.r, hexRadius));
	const enemyCenter = $derived(hexToScreen(enemyHex.q, enemyHex.r, hexRadius));
	const islandHexes = $derived(resolveIslandHexes(allyHex, enemyHex));
	const abilityTraits = $derived(resolveAbilityTraits(unitType));
	const aoeHexes = $derived(
		previewType === 'ability' ? resolveAoEHexes(unitType, enemyHex) : []
	);
	/** Match combat AoE footprint on the ability tab only (same hexes as `aoeHexes`). */
	const collateralHexes = $derived(
		previewType === 'ability' && abilityTraits.isAoe ? aoeHexes : []
	);
	const rangeRadius = $derived(getRangeRadius(previewType, unitType));
	const rangeRingColor = $derived(getRangeRingColor(previewType));
	const previewHexClip = { minQ: 0, minR: 0, maxQExclusive: GRID_COLS, maxRExclusive: GRID_ROWS } as const;
	const allySkinComponent: SkinComponent | null = $derived(UNIT_ALLY_SKIN[unitType] ?? null);
	const enemySkinComponent: SkinComponent | null = $derived(UNIT_ENEMY_SKIN[unitType] ?? null);

	const unitCategory = $derived(unitStats?.category ?? 'land');
	/** Sea + amphibious use ocean / reef styling; pure land uses field / rock styling. */
	const isSeaRealm = $derived(unitCategory === 'sea' || unitCategory === 'amphibious');

	// ---------------------------------------------------------------------------
	// Terrain colors — sea: `HexTile` open + island; land: field + high-terrain rock
	// ---------------------------------------------------------------------------

	const terrainFill = $derived(
		isSeaRealm
			? { open: '#0a1e30', island: '#1a4a28' }
			: { open: '#172a1d', island: '#2a2218' }
	);

	const terrainStroke = $derived(
		isSeaRealm
			? { open: 'rgba(59,130,246,0.1)', island: 'rgba(0,200,80,0.3)' }
			: { open: 'rgba(72,145,88,0.18)', island: 'rgba(195,150,70,0.34)' }
	);

	function hexKey(hex: HexCoord): string {
		return `${hex.q},${hex.r}`;
	}
	function getTileFill(tile: HexTile): string {
		return tile.isIsland ? terrainFill.island : terrainFill.open;
	}
	function getTileStroke(tile: HexTile): string {
		return tile.isIsland ? terrainStroke.island : terrainStroke.open;
	}

	// ---------------------------------------------------------------------------
	// Generate 7×5 hex grid (matches the reference HTML prototype)
	// ---------------------------------------------------------------------------

	const gridHexes = $derived.by(() => {
		const tiles: HexTile[] = [];
		for (let r = 0; r < GRID_ROWS; r++) {
			for (let q = 0; q < GRID_COLS; q++) {
				const hex = { q, r };
				const center = hexToScreen(q, r, hexRadius);
				const corners = hexCorners(center.x, center.y, hexRadius - 1);
				const points = cornersToString(corners);
				tiles.push({
					hex,
					center,
					points,
					isAlly: hex.q === allyHex.q && hex.r === allyHex.r,
					isEnemy: hex.q === enemyHex.q && hex.r === enemyHex.r,
					isCollateral: collateralHexes.some((ch) => ch.q === hex.q && ch.r === hex.r),
					isIsland: islandHexes.some((ih) => ih.q === hex.q && ih.r === hex.r)
				});
			}
		}
		return tiles;
	});

	const viewBox = $derived.by(() => {
		const padding = hexRadius * 1.5;
		let minX = Infinity,
			minY = Infinity,
			maxX = -Infinity,
			maxY = -Infinity;
		for (const tile of gridHexes) {
			minX = Math.min(minX, tile.center.x - hexRadius);
			minY = Math.min(minY, tile.center.y - hexRadius);
			maxX = Math.max(maxX, tile.center.x + hexRadius);
			maxY = Math.max(maxY, tile.center.y + hexRadius);
		}
		return `${minX - padding} ${minY - padding} ${maxX - minX + padding * 2} ${maxY - minY + padding * 2}`;
	});

	// ---------------------------------------------------------------------------
	// Refs: animation SVG + unit/enemy <g> hosted inside it
	// ---------------------------------------------------------------------------

	let animSvg = $state<SVGSVGElement | null>(null);
	let unitG = $state<SVGGElement | null>(null);
	let enemyG = $state<SVGGElement | null>(null);
	let autoReplayTimer: ReturnType<typeof setTimeout> | null = null;

	// ---------------------------------------------------------------------------
	// Place enemy token inside the animation SVG so providers can shake it
	// ---------------------------------------------------------------------------

	$effect(() => {
		const _key = replayKey;
		void _key;
		void previewType;
		// Use map lookup — `SkinComponent` is a function type, so `if (enemySkinComponent)` is always true for TS.
		if (UNIT_ENEMY_SKIN[unitType]) {
			return;
		}
		const x = enemyCenter.x;
		const y = enemyCenter.y;
		if (!animSvg) {
			enemyG = null;
			return;
		}
		const g = placeEnemyToken(animSvg, x, y, 'E');
		enemyG = g;
		return () => {
			g.remove();
			enemyG = null;
		};
	});

	// ---------------------------------------------------------------------------
	// Reset transforms on replay (so the previous animation's translate doesn't
	// linger when we start a new one) and run the animation
	// ---------------------------------------------------------------------------

	$effect(() => {
		const _key = replayKey;
		const _tab = previewType;
		void _key;
		void _tab;
		void unitG;
		void enemyG;

		if (!animSvg) return;
		// Skin `<g bind:this={unitG}>` is not set on the same tick as `animSvg`;
		// wait so `runPreview` receives a real `unitEl` for dive / ram / etc.
		if (UNIT_ALLY_SKIN[unitType] && !unitG) return;
		if (UNIT_ENEMY_SKIN[unitType] && !enemyG) return;

		if (autoReplayTimer) {
			clearTimeout(autoReplayTimer);
			autoReplayTimer = null;
		}

		// Reset any lingering inline styles on the unit / enemy from prior runs.
		if (unitG) {
			unitG.style.transition = '';
			unitG.style.transform = '';
			unitG.style.opacity = '';
			unitG.style.animation = '';
		}
		if (enemyG) {
			enemyG.style.transition = '';
			enemyG.style.transform = '';
			enemyG.style.opacity = '';
			enemyG.style.animation = '';
		}

		const duration = runPreview({
			svg: animSvg,
			unitType,
			skinKey,
			faction: 'ally',
			allyHex,
			enemyHex,
			aoeHexes,
			hexRadius,
			tab: previewType,
			unitEl: unitG ?? undefined,
			enemyEl: enemyG ?? undefined
		});

		// Auto-loop dispatch (parent listens on the wrapping container)
		autoReplayTimer = setTimeout(() => {
			animSvg?.dispatchEvent(new CustomEvent('preview:loop', { bubbles: true }));
		}, duration + 800);

		return () => {
			if (autoReplayTimer) {
				clearTimeout(autoReplayTimer);
				autoReplayTimer = null;
			}
		};
	});

	const hpBarWidth = 32;
	const hpBarHeight = 4;
	const allyHpPercent = 1.0;
</script>

<div class="preview-mini-map">
	<div class="map-title">
		[ TACTICAL PREVIEW — {unitStats.type.toUpperCase().replace(/_/g, ' ')} ]
	</div>

	<div class="map-frame">
		<!-- Single flex-sized canvas so hex + anim SVGs share identical pixel bounds (same viewBox). -->
		<div class="map-canvas">
			<!-- Layer 1: Hex grid SVG -->
			<svg
			{viewBox}
			class="hex-svg"
			xmlns="http://www.w3.org/2000/svg"
			aria-label="Tactical preview mini-map showing {previewType} animation for {unitStats.type}"
		>
			<defs>
				<!-- Match `TerrainLayer.svelte` defs (scoped ids for fleet preview SVG) -->
				<linearGradient id="preview-hex-bevel" x1="0%" y1="0%" x2="30%" y2="100%">
					<stop offset="0%" stop-color="rgba(255,255,255,0.06)" />
					<stop offset="100%" stop-color="rgba(0,0,0,0.3)" />
				</linearGradient>
				<filter id="preview-hex-shadow" x="-20%" y="-20%" width="140%" height="140%">
					<feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="rgba(0,0,0,0.7)" />
				</filter>
				<!-- Same hatch as `EffectsLayer.svelte` island tiles (scoped id). -->
				<pattern
					id="preview-island-hatch"
					patternUnits="userSpaceOnUse"
					width="6"
					height="6"
					patternTransform="rotate(45)"
				>
					<line x1="0" y1="0" x2="0" y2="6" stroke="rgba(0,200,80,0.22)" stroke-width="1.5" />
				</pattern>
				<!-- Land “impassable” hex — same dot mesh as `EffectsLayer` high terrain. -->
				<pattern id="preview-land-island-dots" patternUnits="userSpaceOnUse" width="8" height="8">
					<circle cx="2" cy="2" r="0.8" fill="rgba(210,160,60,0.3)" />
					<circle cx="6" cy="6" r="0.8" fill="rgba(210,160,60,0.2)" />
				</pattern>
				<filter id="ally-glow" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
					<feFlood flood-color="#3b82f6" flood-opacity="0.6" result="color" />
					<feComposite in="color" in2="blur" operator="in" result="glow" />
					<feMerge>
						<feMergeNode in="glow" />
						<feMergeNode in="SourceGraphic" />
					</feMerge>
				</filter>
				<filter id="enemy-glow" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
					<feFlood flood-color="#ff3355" flood-opacity="0.55" result="color" />
					<feComposite in="color" in2="blur" operator="in" result="glow" />
					<feMerge>
						<feMergeNode in="glow" />
						<feMergeNode in="SourceGraphic" />
					</feMerge>
				</filter>
			</defs>

			<g class="hex-grid">
				{#each gridHexes as tile (hexKey(tile.hex))}
					<g class="preview-hex-cell">
						<polygon
							points={tile.points}
							fill={getTileFill(tile)}
							stroke={getTileStroke(tile)}
							stroke-width="0.8"
							filter="url(#preview-hex-shadow)"
						/>
						{#if tile.isIsland}
							{#if isSeaRealm}
								<polygon
									points={tile.points}
									fill="url(#preview-island-hatch)"
									pointer-events="none"
								/>
								<polygon
									points={cornersToString(
										hexCorners(tile.center.x, tile.center.y, hexRadius - 2)
									)}
									fill="none"
									stroke="rgba(0,200,80,0.3)"
									stroke-width="0.8"
									stroke-dasharray="3 3"
									pointer-events="none"
								/>
							{:else}
								<polygon
									points={tile.points}
									fill="url(#preview-land-island-dots)"
									pointer-events="none"
								/>
								<polygon
									points={cornersToString(
										hexCorners(tile.center.x, tile.center.y, hexRadius - 2)
									)}
									fill="none"
									stroke="rgba(210,160,60,0.4)"
									stroke-width="0.8"
									stroke-dasharray="3 3"
									pointer-events="none"
								/>
							{/if}
						{/if}
						<polygon points={tile.points} fill="url(#preview-hex-bevel)" pointer-events="none" />
					</g>
				{/each}
			</g>

			{#if rangeRadius > 0}
				{@const rangeRingPoints = hexRangeUnionOutlinePointsString(
					allyHex,
					rangeRadius,
					hexRadius,
					previewHexClip
				)}
				<polygon
					points={rangeRingPoints}
					fill="none"
					stroke={rangeRingColor}
					stroke-width="1"
					stroke-dasharray="4 3"
					stroke-opacity="0.3"
				/>
			{/if}

			{#each collateralHexes as collHex (hexKey(collHex))}
				{@const collCenter = hexToScreen(collHex.q, collHex.r, hexRadius)}
				{@const collCorners = hexCorners(collCenter.x, collCenter.y, hexRadius * 0.7)}
				{@const collPoints = cornersToString(collCorners)}
				<g class="collateral-marker" opacity="0.5">
					<polygon
						points={collPoints}
						fill="rgba(255,51,85,0.15)"
						stroke="var(--red)"
						stroke-width="1"
						stroke-dasharray="3 2"
					/>
					<line
						x1={collCenter.x - 4}
						y1={collCenter.y - 4}
						x2={collCenter.x + 4}
						y2={collCenter.y + 4}
						stroke="var(--red)"
						stroke-width="1.5"
						stroke-opacity="0.6"
					/>
					<line
						x1={collCenter.x + 4}
						y1={collCenter.y - 4}
						x2={collCenter.x - 4}
						y2={collCenter.y + 4}
						stroke="var(--red)"
						stroke-width="1.5"
						stroke-opacity="0.6"
					/>
				</g>
			{/each}

			<g class="ally-tile" filter="url(#ally-glow)">
				<polygon
					points={cornersToString(hexCorners(allyCenter.x, allyCenter.y, hexRadius - 1))}
					fill="rgba(59,130,246,0.12)"
					stroke="rgba(59,130,246,0.8)"
					stroke-width="1.5"
					pointer-events="none"
				/>
				<rect
					x={allyCenter.x - hpBarWidth / 2}
					y={allyCenter.y - hexRadius - 10}
					width={hpBarWidth}
					height={hpBarHeight}
					rx="1"
					fill="rgba(255,255,255,0.1)"
				/>
				<rect
					x={allyCenter.x - hpBarWidth / 2}
					y={allyCenter.y - hexRadius - 10}
					width={hpBarWidth * allyHpPercent}
					height={hpBarHeight}
					rx="1"
					fill="var(--green)"
					opacity="0.85"
				/>
			</g>

			<g class="enemy-tile" filter="url(#enemy-glow)">
				<polygon
					points={cornersToString(hexCorners(enemyCenter.x, enemyCenter.y, hexRadius - 1))}
					fill="rgba(255,51,85,0.1)"
					stroke="rgba(255,51,85,0.75)"
					stroke-width="1.5"
					pointer-events="none"
				/>
				<rect
					x={enemyCenter.x - hpBarWidth / 2}
					y={enemyCenter.y - hexRadius - 10}
					width={hpBarWidth}
					height={hpBarHeight}
					rx="1"
					fill="rgba(255,255,255,0.1)"
				/>
				<rect
					x={enemyCenter.x - hpBarWidth / 2}
					y={enemyCenter.y - hexRadius - 10}
					width={hpBarWidth * allyHpPercent}
					height={hpBarHeight}
					rx="1"
					fill="var(--red)"
					opacity="0.85"
				/>
			</g>
			</svg>

			<!-- Layer 2: Animation SVG — same dimensions as hex layer -->
			{#key replayKey + ':' + unitType + ':' + previewType}
				<svg
					class="anim-svg-overlay"
					{viewBox}
					xmlns="http://www.w3.org/2000/svg"
					bind:this={animSvg}
					style:pointer-events="none"
				>
				<!-- Ally unit skin hosted in an SVG <g> via foreignObject so providers
				     can apply CSS transforms in SVG user units. -->
				{#if allySkinComponent}
					{@const SkinComp = allySkinComponent}
					<g bind:this={unitG} data-unit-g="1">
						<foreignObject
							x={allyCenter.x - UNIT_SKIN_SIZE / 2}
							y={allyCenter.y - UNIT_SKIN_SIZE * 0.65}
							width={UNIT_SKIN_SIZE}
							height={UNIT_SKIN_SIZE}
						>
							<div
								xmlns="http://www.w3.org/1999/xhtml"
								style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none;"
							>
								<SkinComp size={UNIT_SKIN_SIZE} />
							</div>
						</foreignObject>
					</g>
				{/if}
				{#if enemySkinComponent}
					{@const EnemyComp = enemySkinComponent}
					<g bind:this={enemyG} data-enemy-g="1">
						<foreignObject
							x={enemyCenter.x - UNIT_SKIN_SIZE / 2}
							y={enemyCenter.y - UNIT_SKIN_SIZE * 0.65}
							width={UNIT_SKIN_SIZE}
							height={UNIT_SKIN_SIZE}
						>
							<div
								xmlns="http://www.w3.org/1999/xhtml"
								style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none;"
							>
								<EnemyComp size={UNIT_SKIN_SIZE} />
							</div>
						</foreignObject>
					</g>
				{/if}
				</svg>
			{/key}
		</div>
		<div class="corner-bracket top-left"></div>
		<div class="corner-bracket top-right"></div>
		<div class="corner-bracket bottom-left"></div>
		<div class="corner-bracket bottom-right"></div>
	</div>
</div>

<style>
	.preview-mini-map {
		display: flex;
		flex-direction: column;
		gap: 0;
		flex: 1;
		min-height: 0;
	}

	.map-title {
		font-family: var(--font-mono), 'Share Tech Mono', monospace;
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--primary-light);
		text-align: center;
		padding: 6px 0;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.08), transparent);
		border-bottom: 1px solid var(--border-dim);
	}

	.map-frame {
		position: relative;
		display: flex;
		flex-direction: column;
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 4px;
		box-shadow:
			inset 0 2px 8px rgba(0, 0, 0, 0.6),
			inset 0 -2px 8px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(59, 130, 246, 0.06),
			0 0 20px rgba(59, 130, 246, 0.08) inset;
		background: var(--bg-deep);
		overflow: hidden;
		flex: 1;
		min-height: 140px;
	}

	.map-canvas {
		position: relative;
		flex: 1;
		min-height: 0;
		width: 100%;
	}

	/*
	 * Match `GameLayout.svelte` `.map-frame::before` / `::after` — horizontal scanlines
	 * + vignette over the hex canvas (same CRT-style texture as /debug).
	 */
	.map-frame::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.08) 2px,
			rgba(0, 0, 0, 0.08) 4px
		);
		pointer-events: none;
		z-index: 2;
	}
	.map-frame::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 80% 80% at center,
			transparent 50%,
			rgba(0, 0, 0, 0.5) 100%
		);
		pointer-events: none;
		z-index: 3;
	}

	.corner-bracket {
		position: absolute;
		width: 12px;
		height: 12px;
		z-index: 6;
		pointer-events: none;
	}
	.corner-bracket.top-left {
		top: 2px;
		left: 2px;
		border-top: 2px solid var(--primary);
		border-left: 2px solid var(--primary);
	}
	.corner-bracket.top-right {
		top: 2px;
		right: 2px;
		border-top: 2px solid var(--primary);
		border-right: 2px solid var(--primary);
	}
	.corner-bracket.bottom-left {
		bottom: 2px;
		left: 2px;
		border-bottom: 2px solid var(--primary);
		border-left: 2px solid var(--primary);
	}
	.corner-bracket.bottom-right {
		bottom: 2px;
		right: 2px;
		border-bottom: 2px solid var(--primary);
		border-right: 2px solid var(--primary);
	}

	.hex-svg,
	.anim-svg-overlay {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		display: block;
	}

	.hex-svg {
		z-index: 1;
	}

	.anim-svg-overlay {
		/* Above hex; map-frame scanline / vignette sit above the whole canvas */
		z-index: 5;
		overflow: visible;
	}

	.ally-tile {
		transition: filter 0.3s ease;
	}

	.enemy-tile {
		transition: filter 0.3s ease;
	}

	.collateral-marker {
		animation: collateral-blink 1.5s ease-in-out infinite;
	}

	@keyframes collateral-blink {
		0%,
		100% {
			opacity: 0.35;
		}
		50% {
			opacity: 0.65;
		}
	}

	/* ------------------------------------------------------------------------
	 * Global keyframes used by the HTML-ported animation helpers.
	 * Names match the original prototype so engine helpers can set
	 * `style.animation = 'keyframe-name ... forwards'` and have it work.
	 * Defined as :global so they apply to dynamically-created SVG elements.
	 * ---------------------------------------------------------------------- */

	@keyframes -global-sonar-expand {
		0% {
			r: 8;
			opacity: 0.9;
		}
		100% {
			r: 90;
			opacity: 0;
		}
	}
	@keyframes -global-reveal-flash {
		0% {
			opacity: 0;
		}
		25% {
			opacity: 0.85;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes -global-impact-pop {
		0% {
			transform: scale(0);
			opacity: 1;
		}
		60% {
			transform: scale(1.1);
			opacity: 0.7;
		}
		100% {
			transform: scale(1.5);
			opacity: 0;
		}
	}
	@keyframes -global-aoe-ring {
		0% {
			r: 6;
			opacity: 1;
		}
		100% {
			r: 70;
			opacity: 0;
		}
	}
	@keyframes -global-emp-wave {
		0% {
			r: 6;
			opacity: 1;
		}
		100% {
			r: 80;
			opacity: 0;
		}
	}
	@keyframes -global-emp-zap {
		0%,
		100% {
			opacity: 0;
		}
		15%,
		45%,
		75% {
			opacity: 1;
		}
		30%,
		60%,
		90% {
			opacity: 0.2;
		}
	}
	@keyframes -global-data-beam {
		0% {
			stroke-dashoffset: 250;
			opacity: 0.9;
		}
		100% {
			stroke-dashoffset: -250;
			opacity: 0.1;
		}
	}
	@keyframes -global-stealth-ripple {
		0% {
			rx: 5;
			ry: 2;
			opacity: 0.85;
			stroke-width: 1.5;
		}
		100% {
			rx: 52;
			ry: 18;
			opacity: 0;
			stroke-width: 0.4;
		}
	}
	@keyframes -global-data-pop {
		0% {
			opacity: 0;
			transform: translateY(-6px) scale(0.8);
		}
		30% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
		80% {
			opacity: 0.9;
		}
		100% {
			opacity: 0;
			transform: translateY(4px);
		}
	}
	@keyframes -global-cannon-charge {
		0% {
			r: 5;
			fill: #ffcc44;
			opacity: 1;
		}
		50% {
			r: 16;
			fill: #ff7722;
		}
		100% {
			r: 26;
			fill: #ff3355;
			opacity: 0;
		}
	}
	@keyframes -global-flame-out {
		0% {
			r: 8;
			opacity: 1;
		}
		100% {
			r: 55;
			opacity: 0;
		}
	}
	@keyframes -global-mark-appear {
		0% {
			opacity: 0;
			transform: scale(0) rotate(-45deg);
		}
		50% {
			opacity: 1;
			transform: scale(1.15) rotate(5deg);
		}
		100% {
			opacity: 0.9;
			transform: scale(1) rotate(0deg);
		}
	}
	@keyframes -global-lock-dash {
		0% {
			stroke-dasharray: 0 200;
		}
		100% {
			stroke-dasharray: 200 0;
		}
	}
	@keyframes -global-jam-spin {
		0% {
			transform: scale(0) rotate(0deg);
			opacity: 1;
		}
		100% {
			transform: scale(2.2) rotate(200deg);
			opacity: 0;
		}
	}
	@keyframes -global-unit-shake {
		0%,
		100% {
			transform: translateX(0);
		}
		25% {
			transform: translateX(4px);
		}
		75% {
			transform: translateX(-4px);
		}
	}
	@keyframes -global-scan-spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}
	@keyframes -global-scan-ping {
		0% {
			r: 4;
			opacity: 1;
		}
		100% {
			r: 55;
			opacity: 0;
		}
	}
	@keyframes -global-speed-trail {
		0% {
			opacity: 0.7;
			stroke-dashoffset: 0;
		}
		100% {
			opacity: 0;
			stroke-dashoffset: -60;
		}
	}
	@keyframes -global-shockwave {
		0% {
			r: 5;
			opacity: 0.9;
			stroke-width: 3;
		}
		100% {
			r: 95;
			opacity: 0;
			stroke-width: 0.3;
		}
	}
	@keyframes -global-spark-fly {
		0% {
			transform: translate(0, 0);
			opacity: 1;
		}
		100% {
			transform: translate(var(--sx), var(--sy));
			opacity: 0;
		}
	}
	@keyframes -global-float-text {
		0% {
			opacity: 0;
			transform: translateY(0);
		}
		20% {
			opacity: 1;
		}
		80% {
			opacity: 0.8;
		}
		100% {
			opacity: 0;
			transform: translateY(-28px);
		}
	}
	@keyframes -global-missile-exhaust {
		0% {
			opacity: 0.85;
			r: 4;
		}
		100% {
			opacity: 0;
			r: 12;
		}
	}
	@keyframes -global-shell-smoke {
		0% {
			opacity: 0.6;
			r: 3;
		}
		100% {
			opacity: 0;
			r: 9;
		}
	}
	@keyframes -global-muzzle-flash {
		0% {
			opacity: 1;
			r: 10;
		}
		40% {
			opacity: 0.6;
			r: 18;
		}
		100% {
			opacity: 0;
			r: 6;
		}
	}
	@keyframes -global-debris-fly {
		0% {
			transform: translate(0, 0);
			opacity: 1;
		}
		100% {
			transform: translate(var(--dx), var(--dy));
			opacity: 0;
		}
	}
	@keyframes -global-water-ripple-h {
		0% {
			rx: 4;
			ry: 2;
			opacity: 0.9;
			stroke-width: 2;
		}
		100% {
			rx: 38;
			ry: 14;
			opacity: 0;
			stroke-width: 0.5;
		}
	}
	@keyframes -global-droplet-up {
		0% {
			transform: translate(0, 0);
			opacity: 1;
		}
		40% {
			opacity: 0.9;
		}
		100% {
			transform: translate(var(--dx), var(--dy));
			opacity: 0;
		}
	}
	@keyframes -global-droplet-fall {
		0% {
			transform: translate(var(--dx), var(--dy2)) scaleY(1);
			opacity: 0.8;
		}
		60% {
			opacity: 0.6;
		}
		100% {
			transform: translate(var(--dx), 0) scaleY(0.3);
			opacity: 0;
		}
	}
	@keyframes -global-water-surge {
		0% {
			ry: 3;
			rx: 14;
			opacity: 0.8;
		}
		50% {
			ry: 12;
			rx: 24;
			opacity: 0.5;
		}
		100% {
			ry: 18;
			rx: 40;
			opacity: 0;
		}
	}
	@keyframes -global-foam-blob {
		0% {
			opacity: 0.7;
			r: 5;
		}
		50% {
			opacity: 0.4;
			r: 9;
		}
		100% {
			opacity: 0;
			r: 14;
		}
	}
	@keyframes -global-sea-foam-spread {
		0% {
			rx: 3;
			ry: 2;
			opacity: 0.8;
		}
		50% {
			rx: 28;
			ry: 8;
			opacity: 0.5;
		}
		100% {
			rx: 55;
			ry: 16;
			opacity: 0;
		}
	}
	@keyframes -global-deep-flash {
		0% {
			opacity: 0.7;
			r: 4;
		}
		20% {
			opacity: 0.5;
			r: 18;
		}
		100% {
			opacity: 0;
			r: 36;
		}
	}
	@keyframes -global-napalm-pool {
		0% {
			rx: 4;
			ry: 2;
			opacity: 0.9;
		}
		60% {
			rx: 22;
			ry: 10;
			opacity: 0.75;
		}
		100% {
			rx: 26;
			ry: 12;
			opacity: 0.4;
		}
	}
	@keyframes -global-heat-shimmer {
		0%,
		100% {
			opacity: 0.12;
		}
		50% {
			opacity: 0.28;
		}
	}
	@keyframes -global-smoke-billow {
		0% {
			r: 4;
			opacity: 0.55;
		}
		40% {
			opacity: 0.4;
		}
		100% {
			r: 32;
			opacity: 0;
		}
	}
	@keyframes -global-char-mark {
		0% {
			opacity: 0;
		}
		25% {
			opacity: 0.6;
		}
		100% {
			opacity: 0.25;
		}
	}
	@keyframes -global-ember-drift {
		0% {
			transform: translate(0, 0);
			opacity: 0.9;
		}
		100% {
			transform: translate(var(--ex), var(--ey));
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.collateral-marker {
			animation: none !important;
		}
	}
</style>
