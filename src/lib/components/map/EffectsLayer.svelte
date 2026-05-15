<script lang="ts">
	import { hexToScreen, hexCorners } from '$lib/engine/map/HexMath';
	import type { HexTile, GamePhase, MatchType } from '$lib/engine/state/types';

	interface Props {
		tiles: HexTile[];
		hexRadius: number;
		/** Kept for MapRoot API; effects draw for the full tile list in every phase. */
		phase?: GamePhase;
		currentPlayer?: number;
		/** `'land'` → jungle hatch / cliff dots; `'sea'` → reef / sand */
		mapType?: MatchType;
	}

	let {
		tiles,
		hexRadius,
		phase: _phase = 'battle',
		currentPlayer: _player = 0,
		mapType = 'sea'
	}: Props = $props();

	const fxDecor = $derived(
		mapType === 'land'
			? {
					impRing: 'rgba(52,92,55,0.38)',
					impX: 'rgba(68,115,72,0.52)',
					cliffRing: 'rgba(120,100,68,0.38)',
					cliffChev: 'rgba(150,130,85,0.52)',
					cliffChevSoft: 'rgba(130,112,78,0.36)'
				}
			: {
					impRing: 'rgba(0,200,80,0.3)',
					impX: 'rgba(0,220,100,0.5)',
					cliffRing: 'rgba(210,160,60,0.35)',
					cliffChev: 'rgba(220,180,60,0.55)',
					cliffChevSoft: 'rgba(220,180,60,0.35)'
				}
	);

	// ---------------------------------------------------------------------------
	// Derived tile sets (full map — setup used to hide mid-map effects; terrain stays readable)
	// ---------------------------------------------------------------------------

	const stormTiles = $derived(tiles.filter((t) => t.terrain === 'storm'));
	const currentTiles = $derived(tiles.filter((t) => t.terrain === 'current'));
	const islandTiles = $derived(tiles.filter((t) => t.terrain === 'island'));
	const highTerrainTiles = $derived(tiles.filter((t) => t.terrain === 'high_terrain'));

	// ---------------------------------------------------------------------------
	// Map center (approximate, used for radar origin)
	// ---------------------------------------------------------------------------

	const avgX = $derived(
		tiles.length > 0
			? tiles.reduce((s, t) => s + hexToScreen(t.q, t.r, hexRadius).x, 0) / tiles.length
			: 0
	);
	const avgY = $derived(
		tiles.length > 0
			? tiles.reduce((s, t) => s + hexToScreen(t.q, t.r, hexRadius).y, 0) / tiles.length
			: 0
	);

	const center = $derived({ x: avgX, y: avgY });

	// ---------------------------------------------------------------------------
	// Helpers
	// ---------------------------------------------------------------------------

	function cornersStr(cx: number, cy: number, r: number): string {
		return hexCorners(cx, cy, r)
			.map(([x, y]) => `${x},${y}`)
			.join(' ');
	}

	// Radar ring radii
	const radarRings = [40, 80, 130, 190] as const;
</script>

<defs>
	<!-- Radar sweep gradient -->
	<radialGradient id="radar-sweep-grad" cx="50%" cy="50%" r="50%">
		<stop offset="0%" stop-color="rgba(59,130,246,0.18)" />
		<stop offset="100%" stop-color="rgba(59,130,246,0)" />
	</radialGradient>

	<!-- Storm vignette gradient -->
	<radialGradient id="storm-grad" cx="50%" cy="50%" r="50%">
		<stop offset="30%" stop-color="rgba(100,60,220,0)" />
		<stop offset="100%" stop-color="rgba(100,60,220,0.35)" />
	</radialGradient>

	<!-- Current arrow marker -->
	<marker id="current-arrow" markerWidth="4" markerHeight="4" refX="2" refY="2" orient="auto">
		<path d="M0,0 L4,2 L0,4 Z" fill="rgba(0,180,220,0.5)" />
	</marker>

	<!-- Island hatch + cliff dots (ids stable; pattern art swaps by map type) -->
	{#if mapType === 'land'}
		<pattern
			id="island-hatch"
			patternUnits="userSpaceOnUse"
			width="6"
			height="6"
			patternTransform="rotate(45)"
		>
			<line x1="0" y1="0" x2="0" y2="6" stroke="rgba(42,78,46,0.28)" stroke-width="1.5" />
		</pattern>
		<pattern id="high-terrain-dots" patternUnits="userSpaceOnUse" width="8" height="8">
			<circle cx="2" cy="2" r="0.8" fill="rgba(130,110,70,0.32)" />
			<circle cx="6" cy="6" r="0.8" fill="rgba(100,85,55,0.22)" />
		</pattern>
	{:else}
		<pattern
			id="island-hatch"
			patternUnits="userSpaceOnUse"
			width="6"
			height="6"
			patternTransform="rotate(45)"
		>
			<line x1="0" y1="0" x2="0" y2="6" stroke="rgba(0,200,80,0.22)" stroke-width="1.5" />
		</pattern>
		<pattern id="high-terrain-dots" patternUnits="userSpaceOnUse" width="8" height="8">
			<circle cx="2" cy="2" r="0.8" fill="rgba(210,160,60,0.3)" />
			<circle cx="6" cy="6" r="0.8" fill="rgba(210,160,60,0.2)" />
		</pattern>
	{/if}
</defs>

<!-- ── Radar rings ── -->
{#each radarRings as ringR (ringR)}
	<circle
		cx={center.x}
		cy={center.y}
		r={ringR}
		fill="none"
		stroke="rgba(59,130,246,0.12)"
		stroke-width="0.8"
		stroke-dasharray="4 6"
		pointer-events="none"
	/>
{/each}

<!-- ── Radar sweep (rotating conic highlight) ── -->
<g pointer-events="none" style="transform-origin: {center.x}px {center.y}px;">
	<animateTransform
		attributeName="transform"
		attributeType="XML"
		type="rotate"
		from="0 {center.x} {center.y}"
		to="360 {center.x} {center.y}"
		dur="8s"
		repeatCount="indefinite"
	/>
	<path
		d="M{center.x},{center.y} L{center.x + 200},{center.y - 20} A200,200 0 0,1 {center.x +
			195},{center.y + 50} Z"
		fill="url(#radar-sweep-grad)"
		opacity="0.7"
	/>
</g>

<!-- ── Storm tiles — purple vignette ── -->
{#each stormTiles as tile (`storm-${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius)}
		fill="rgba(90,40,180,0.22)"
		stroke="rgba(120,80,255,0.35)"
		stroke-width="0.6"
		pointer-events="none"
	/>
	<!-- inner flicker ring -->
	<polygon
		points={cornersStr(cx, cy, hexRadius - 4)}
		fill="none"
		stroke="rgba(180,100,255,0.2)"
		stroke-width="0.5"
		pointer-events="none"
	>
		<animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
	</polygon>
{/each}

<!-- ── Current tiles — cyan overlay + animated drift arrows ── -->
{#each currentTiles as tile (`current-${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	<!-- Cyan vignette overlay -->
	<polygon
		points={cornersStr(cx, cy, hexRadius)}
		fill="rgba(0,180,220,0.18)"
		stroke="rgba(0,200,240,0.35)"
		stroke-width="0.6"
		pointer-events="none"
	/>
	<!-- Inner current ring -->
	<polygon
		points={cornersStr(cx, cy, hexRadius - 4)}
		fill="none"
		stroke="rgba(0,220,255,0.15)"
		stroke-width="0.5"
		pointer-events="none"
	>
		<animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
	</polygon>
	<!-- Drift arrow 1 -->
	<line
		x1={cx - 10}
		y1={cy}
		x2={cx + 10}
		y2={cy}
		stroke="rgba(0,180,220,0.5)"
		stroke-width="1.2"
		marker-end="url(#current-arrow)"
		pointer-events="none"
	>
		<animateTransform
			attributeName="transform"
			type="translate"
			values="-6,0; 6,0; -6,0"
			dur="2s"
			repeatCount="indefinite"
		/>
		<animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
	</line>
	<!-- Drift arrow 2 (offset) -->
	<line
		x1={cx - 8}
		y1={cy + 6}
		x2={cx + 8}
		y2={cy + 6}
		stroke="rgba(0,180,220,0.35)"
		stroke-width="0.8"
		marker-end="url(#current-arrow)"
		pointer-events="none"
	>
		<animateTransform
			attributeName="transform"
			type="translate"
			values="-4,0; 8,0; -4,0"
			dur="2.4s"
			repeatCount="indefinite"
		/>
	</line>
{/each}

<!-- ── Island tiles — green cross-hatch (impassable) ── -->
{#each islandTiles as tile (`island-${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	<polygon points={cornersStr(cx, cy, hexRadius)} fill="url(#island-hatch)" pointer-events="none" />
	<polygon
		points={cornersStr(cx, cy, hexRadius - 2)}
		fill="none"
		stroke={fxDecor.impRing}
		stroke-width="0.8"
		stroke-dasharray="3 3"
		pointer-events="none"
	/>
	<!-- Blocked icon: small X -->
	<line
		x1={cx - 4}
		y1={cy - 4}
		x2={cx + 4}
		y2={cy + 4}
		stroke={fxDecor.impX}
		stroke-width="1.2"
		stroke-linecap="round"
		pointer-events="none"
	/>
	<line
		x1={cx + 4}
		y1={cy - 4}
		x2={cx - 4}
		y2={cy + 4}
		stroke={fxDecor.impX}
		stroke-width="1.2"
		stroke-linecap="round"
		pointer-events="none"
	/>
{/each}

<!-- ── High-terrain tiles — amber elevation chevrons (vision blocker) ── -->
{#each highTerrainTiles as tile (`highterrain-${tile.q},${tile.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(tile.q, tile.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius)}
		fill="url(#high-terrain-dots)"
		pointer-events="none"
	/>
	<polygon
		points={cornersStr(cx, cy, hexRadius - 2)}
		fill="none"
		stroke={fxDecor.cliffRing}
		stroke-width="0.8"
		pointer-events="none"
	/>
	<!-- Elevation chevron 1 -->
	<polyline
		points="{cx - 5},{cy + 3} {cx},{cy - 3} {cx + 5},{cy + 3}"
		fill="none"
		stroke={fxDecor.cliffChev}
		stroke-width="1.2"
		stroke-linecap="round"
		stroke-linejoin="round"
		pointer-events="none"
	/>
	<!-- Elevation chevron 2 (smaller, offset up) -->
	<polyline
		points="{cx - 3},{cy - 1} {cx},{cy - 6} {cx + 3},{cy - 1}"
		fill="none"
		stroke={fxDecor.cliffChevSoft}
		stroke-width="0.9"
		stroke-linecap="round"
		stroke-linejoin="round"
		pointer-events="none"
	/>
{/each}
