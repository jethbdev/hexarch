<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { hexToScreen, hexCorners } from '$lib/engine/map/HexMath';
	import { isInPlayerDeploymentZone } from '$lib/engine/helpers/hexUtils';
	import { computeMapViewBox, applyMapCamera } from './mapView';
	import { getTerrainPalette } from '$lib/engine/map/terrainPalette';
	import type { HexTile, FogState } from '$lib/engine/state/types';

	const gs = getState();

	const fogCtx = $derived.by(() => {
		const player = gs.turn.currentPlayer;
		return {
			phase: gs.turn.phase,
			player,
			visible: gs.fog.visible[player],
			explored: gs.fog.explored[player]
		};
	});

	const tiles = $derived([...gs.map.tiles.values()]);
	const visibleUnits = $derived(
		gs.turn.phase === 'setup'
			? gs.units.filter((u) => u.playerId === gs.turn.currentPlayer)
			: gs.units.filter((unit) => {
					const player = gs.turn.currentPlayer;
					if (unit.playerId === player) return true;
					const key = `${unit.hex.q},${unit.hex.r}`;
					return gs.fog.visible[player].has(key) && !unit.isStealthed;
				})
	);

	const palette = $derived(getTerrainPalette(gs.map.type));

	const miniDecor = $derived(
		gs.map.type === 'land'
			? {
					impRing: 'rgba(52,92,55,0.42)',
					impX: 'rgba(68,115,72,0.55)',
					cliffRing: 'rgba(120,100,68,0.4)',
					cliffChev: 'rgba(150,130,85,0.55)'
				}
			: {
					impRing: 'rgba(0,200,80,0.3)',
					impX: 'rgba(0,220,100,0.5)',
					cliffRing: 'rgba(210,160,60,0.35)',
					cliffChev: 'rgba(220,180,60,0.55)'
				}
	);

	const mScale = 0.65;
	const padding = 3;

	const miniHexR = $derived((gs.map.hexRadius - 1) * mScale);

	function cornersStr(cx: number, cy: number, r: number): string {
		return hexCorners(cx, cy, r)
			.map(([x, y]) => `${x},${y}`)
			.join(' ');
	}

	function getFogState(tile: HexTile): FogState {
		const { phase, player, visible, explored } = fogCtx;
		if (phase === 'protocol') {
			return 'visible';
		}
		if (phase === 'setup') {
			return isInPlayerDeploymentZone({ q: tile.q, r: tile.r }, player) ? 'visible' : 'gray';
		}
		const key = `${tile.q},${tile.r}`;
		if (visible.has(key)) return 'visible';
		if (explored.has(key)) return 'gray';
		return 'black';
	}

	// Compute viewBox dynamically from tile bounds so nothing is clipped
	const bounds = $derived(
		(() => {
			let minX = Infinity,
				minY = Infinity,
				maxX = -Infinity,
				maxY = -Infinity;
			for (const tile of tiles) {
				const s = hexToScreen(tile.q, tile.r, gs.map.hexRadius);
				const mx = s.x * mScale + padding;
				const my = s.y * mScale + padding;
				minX = Math.min(minX, mx - miniHexR);
				minY = Math.min(minY, my - miniHexR);
				maxX = Math.max(maxX, mx + miniHexR);
				maxY = Math.max(maxY, my + miniHexR);
			}
			const pad = 2;
			return {
				x: minX - pad,
				y: minY - pad,
				w: maxX - minX + pad * 2,
				h: maxY - minY + pad * 2
			};
		})()
	);

	const viewBox = $derived(`${bounds.x} ${bounds.y} ${bounds.w} ${bounds.h}`);

	/** Main-map visible rect in minimap coordinates (matches hex scaling). */
	const mainViewMini = $derived.by(() => {
		const base = computeMapViewBox(gs.map.cols, gs.map.rows, gs.map.hexRadius);
		const vis = applyMapCamera(base, gs.camera);
		return {
			rx: vis.vx * mScale + padding,
			ry: vis.vy * mScale + padding,
			rw: vis.vw * mScale,
			rh: vis.vh * mScale
		};
	});

	const stormTiles = $derived(tiles.filter((t) => t.terrain === 'storm'));
	const currentTiles = $derived(tiles.filter((t) => t.terrain === 'current'));
	const islandTiles = $derived(tiles.filter((t) => t.terrain === 'island'));
	const highTerrainTiles = $derived(tiles.filter((t) => t.terrain === 'high_terrain'));
</script>

<div class="minimap-frame">
	<div class="minimap-label">SECTOR MAP</div>
	<svg
		class="minimap-svg"
		xmlns="http://www.w3.org/2000/svg"
		{viewBox}
		width={bounds.w}
		height={bounds.h}
		aria-label="Minimap"
	>
		<defs>
			{#if gs.map.type === 'land'}
				<pattern
					id="minimap-island-hatch"
					patternUnits="userSpaceOnUse"
					width="4"
					height="4"
					patternTransform="rotate(45)"
				>
					<line x1="0" y1="0" x2="0" y2="4" stroke="rgba(45,85,48,0.35)" stroke-width="1" />
				</pattern>
				<pattern id="minimap-high-terrain-dots" patternUnits="userSpaceOnUse" width="5" height="5">
					<circle cx="1.5" cy="1.5" r="0.6" fill="rgba(130,110,70,0.4)" />
					<circle cx="4" cy="4" r="0.5" fill="rgba(100,85,55,0.3)" />
				</pattern>
			{:else}
				<pattern
					id="minimap-island-hatch"
					patternUnits="userSpaceOnUse"
					width="4"
					height="4"
					patternTransform="rotate(45)"
				>
					<line x1="0" y1="0" x2="0" y2="4" stroke="rgba(0,200,80,0.25)" stroke-width="1" />
				</pattern>
				<pattern id="minimap-high-terrain-dots" patternUnits="userSpaceOnUse" width="5" height="5">
					<circle cx="1.5" cy="1.5" r="0.6" fill="rgba(210,160,60,0.35)" />
					<circle cx="4" cy="4" r="0.5" fill="rgba(210,160,60,0.25)" />
				</pattern>
			{/if}
		</defs>

		<!-- Terrain tiles -->
		{#each tiles as tile (`${tile.q},${tile.r}`)}
			{@const screen = hexToScreen(tile.q, tile.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			{@const fogState = getFogState(tile)}
			{@const tileFill = fogState === 'black' ? palette.fogBlack : palette.fill[tile.terrain]}
			{@const tileFillOpacity = fogState === 'gray' ? 0.4 : 1}
			{@const tileStroke =
				fogState === 'black'
					? palette.fogBlackStroke
					: fogState === 'gray'
						? palette.fogGrayStroke
						: palette.stroke[tile.terrain]}
			<polygon
				points={cornersStr(mx, my, miniHexR)}
				fill={tileFill}
				fill-opacity={tileFillOpacity}
				stroke={tileStroke}
				stroke-width="0.5"
			/>
			{#if tile.isControlPoint && (gs.turn.phase !== 'setup' || tile.controlPointOwner === gs.turn.currentPlayer)}
				<polygon
					points={cornersStr(mx, my, miniHexR - 2)}
					fill="none"
					stroke="#d4af37"
					stroke-width="0.6"
				/>
			{/if}
		{/each}

		<!-- ── Storm tiles — purple vignette overlay ── -->
		{#each stormTiles as tile (`storm-${tile.q},${tile.r}`)}
			{@const screen = hexToScreen(tile.q, tile.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			<polygon
				points={cornersStr(mx, my, miniHexR)}
				fill="rgba(90,40,180,0.22)"
				stroke="rgba(120,80,255,0.35)"
				stroke-width="0.5"
			/>
			<!-- Inner flicker ring -->
			<polygon
				points={cornersStr(mx, my, miniHexR - 2)}
				fill="none"
				stroke="rgba(180,100,255,0.4)"
				stroke-width="0.4"
			/>
		{/each}

		<!-- ── Current tiles — cyan overlay + drift arrows ── -->
		{#each currentTiles as tile (`current-${tile.q},${tile.r}`)}
			{@const screen = hexToScreen(tile.q, tile.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			<!-- Cyan vignette overlay -->
			<polygon
				points={cornersStr(mx, my, miniHexR)}
				fill="rgba(0,180,220,0.18)"
				stroke="rgba(0,200,240,0.35)"
				stroke-width="0.5"
			/>
			<!-- Inner current ring -->
			<polygon
				points={cornersStr(mx, my, miniHexR - 2)}
				fill="none"
				stroke="rgba(0,220,255,0.2)"
				stroke-width="0.4"
			/>
			<!-- Drift arrow -->
			<line
				x1={mx - 3}
				y1={my}
				x2={mx + 3}
				y2={my}
				stroke="rgba(0,180,220,0.6)"
				stroke-width="0.8"
			/>
			<polygon
				points="{mx + 3},{my} {mx + 1},{my - 1} {mx + 1},{my + 1}"
				fill="rgba(0,180,220,0.6)"
			/>
		{/each}

		<!-- ── Island tiles — green cross-hatch + X ── -->
		{#each islandTiles as tile (`island-${tile.q},${tile.r}`)}
			{@const screen = hexToScreen(tile.q, tile.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			<polygon points={cornersStr(mx, my, miniHexR)} fill="url(#minimap-island-hatch)" />
			<polygon
				points={cornersStr(mx, my, miniHexR - 1.5)}
				fill="none"
				stroke={miniDecor.impRing}
				stroke-width="0.6"
				stroke-dasharray="2 2"
			/>
			<!-- Blocked icon: small X -->
			<line
				x1={mx - 2.5}
				y1={my - 2.5}
				x2={mx + 2.5}
				y2={my + 2.5}
				stroke={miniDecor.impX}
				stroke-width="0.9"
				stroke-linecap="round"
			/>
			<line
				x1={mx + 2.5}
				y1={my - 2.5}
				x2={mx - 2.5}
				y2={my + 2.5}
				stroke={miniDecor.impX}
				stroke-width="0.9"
				stroke-linecap="round"
			/>
		{/each}

		<!-- ── High-terrain tiles — amber elevation chevrons + dots ── -->
		{#each highTerrainTiles as tile (`highterrain-${tile.q},${tile.r}`)}
			{@const screen = hexToScreen(tile.q, tile.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			<polygon points={cornersStr(mx, my, miniHexR)} fill="url(#minimap-high-terrain-dots)" />
			<polygon
				points={cornersStr(mx, my, miniHexR - 1.5)}
				fill="none"
				stroke={miniDecor.cliffRing}
				stroke-width="0.6"
			/>
			<!-- Elevation chevron -->
			<polyline
				points="{mx - 2.5},{my + 1.5} {mx},{my - 1.5} {mx + 2.5},{my + 1.5}"
				fill="none"
				stroke={miniDecor.cliffChev}
				stroke-width="0.8"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		{/each}

		<!-- Unit dots -->
		{#each visibleUnits as unit (unit.id)}
			{@const screen = hexToScreen(unit.hex.q, unit.hex.r, gs.map.hexRadius)}
			{@const mx = screen.x * mScale + padding}
			{@const my = screen.y * mScale + padding}
			<circle
				cx={mx}
				cy={my}
				r="2.5"
				fill={unit.faction === 'blue' ? '#3b82f6' : '#ff3355'}
				filter={`drop-shadow(0 0 1.5px ${unit.faction === 'blue' ? '#3b82f6' : '#ff3355'})`}
			/>
		{/each}

		<!-- Main-map viewport (pan / zoom) -->
		{#if mainViewMini.rw > 2 && mainViewMini.rh > 2}
			<rect
				class="minimap-viewport"
				x={mainViewMini.rx}
				y={mainViewMini.ry}
				width={mainViewMini.rw}
				height={mainViewMini.rh}
				rx="1"
				fill="none"
				stroke="rgba(96,165,250,0.95)"
				stroke-width="1.1"
				pointer-events="none"
			/>
		{/if}
	</svg>
</div>

<style>
	.minimap-frame {
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		overflow: hidden;
		background: #020912;
		box-shadow:
			0 0 16px rgba(0, 0, 0, 0.5),
			inset 0 0 20px rgba(59, 130, 246, 0.03);
		position: relative;
	}

	.minimap-label {
		position: absolute;
		top: 4px;
		right: 6px;
		font-family: 'Share Tech Mono', monospace;
		font-size: 8px;
		color: rgba(59, 130, 246, 0.3);
		letter-spacing: 0.1em;
		z-index: 1;
	}

	.minimap-svg {
		display: block;
		width: 100%;
		height: auto;
	}

	.minimap-viewport {
		filter: drop-shadow(0 0 3px rgba(59, 130, 246, 0.45));
	}
</style>
