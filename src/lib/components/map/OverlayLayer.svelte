<script lang="ts">
	import { hexToScreen, hexCorners, offsetToAxial } from '$lib/engine/map/HexMath';
	import type { HexCoord, HexTile, GamePhase } from '$lib/engine/state/types';
	import {
		BLUE_START_COLUMNS,
		RED_START_COLUMNS,
		GRID_ROWS,
		CENTER_COL
	} from '$lib/engine/state/constants';

	interface Props {
		selectedHex: HexCoord | null;
		movableHexes: Set<string>;
		attackableHexes: Set<string>;
		hexRadius: number;
		tiles?: HexTile[];
		phase?: GamePhase;
		currentPlayer?: number;
		showCenter?: boolean;
	}

	let {
		selectedHex,
		movableHexes,
		attackableHexes,
		hexRadius,
		tiles = [],
		phase = 'battle',
		currentPlayer = 0,
		showCenter = false
	}: Props = $props();

	// ---------------------------------------------------------------------------
	// Parse hex key helpers
	// ---------------------------------------------------------------------------

	function parseKey(key: string): HexCoord {
		const [q, r] = key.split(',').map(Number);
		return { q, r };
	}

	function cornersStr(cx: number, cy: number, r: number): string {
		return hexCorners(cx, cy, r)
			.map(([x, y]) => `${x},${y}`)
			.join(' ');
	}

	// ---------------------------------------------------------------------------
	// Control point tiles from the passed tile list
	// ---------------------------------------------------------------------------

	const controlPoints = $derived(tiles.filter((t) => t.isControlPoint));

	// ---------------------------------------------------------------------------
	// Setup-phase deployment zone highlight
	// ---------------------------------------------------------------------------

	const deployZoneHexes = $derived.by(() => {
		if (phase !== 'setup') return [];
		const cols = currentPlayer === 0 ? BLUE_START_COLUMNS : RED_START_COLUMNS;
		const result: HexCoord[] = [];
		for (const col of cols) {
			for (let row = 0; row < GRID_ROWS; row++) {
				result.push(offsetToAxial(col, row));
			}
		}
		return result;
	});

	const zoneColor = $derived(
		currentPlayer === 0
			? { fill: 'rgba(59,130,246,0.06)', stroke: 'rgba(59,130,246,0.2)' }
			: { fill: 'rgba(255,51,85,0.06)', stroke: 'rgba(255,51,85,0.2)' }
	);

	// ---------------------------------------------------------------------------
	// Debug: center-column highlight
	// ---------------------------------------------------------------------------

	const centerHexes = $derived.by(() => {
		if (!showCenter) return [];
		const result: HexCoord[] = [];
		for (let row = 0; row < GRID_ROWS; row++) {
			result.push(offsetToAxial(CENTER_COL, row));
		}
		return result;
	});
</script>

<!-- Debug: center-column highlight -->
{#each centerHexes as hex (`center-${hex.q},${hex.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(hex.q, hex.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 1)}
		fill="rgba(255,204,68,0.06)"
		stroke="rgba(255,204,68,0.25)"
		stroke-width="0.6"
		stroke-dasharray="3 2"
		pointer-events="none"
	/>
{/each}

<!-- Setup-phase deployment zone highlight -->
{#each deployZoneHexes as hex (`zone-${hex.q},${hex.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(hex.q, hex.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 1)}
		fill={zoneColor.fill}
		stroke={zoneColor.stroke}
		stroke-width="0.6"
		pointer-events="none"
	/>
{/each}

<!-- Movement range overlays -->
{#each [...movableHexes] as key (key)}
	{@const { q, r } = parseKey(key)}
	{@const { x: cx, y: cy } = hexToScreen(q, r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 2)}
		fill="rgba(59,130,246,0.15)"
		stroke="rgba(59,130,246,0.55)"
		stroke-width="0.8"
		pointer-events="none"
	/>
{/each}

<!-- Attack range overlays -->
{#each [...attackableHexes] as key (key)}
	{@const { q, r } = parseKey(key)}
	{@const { x: cx, y: cy } = hexToScreen(q, r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 2)}
		fill="rgba(255,50,50,0.12)"
		stroke="rgba(255,70,70,0.55)"
		stroke-width="0.8"
		pointer-events="none"
	/>
{/each}

<!-- Selected hex bright ring -->
{#if selectedHex}
	{@const { x: cx, y: cy } = hexToScreen(selectedHex.q, selectedHex.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 1)}
		fill="rgba(59,130,246,0.08)"
		stroke="rgba(100,180,255,0.9)"
		stroke-width="1.8"
		stroke-dasharray="4 2"
		pointer-events="none"
	/>
{/if}

<!-- Control point base ring (always visible) -->
{#each controlPoints as cp (`cp-ring-${cp.q},${cp.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(cp.q, cp.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 3)}
		fill="none"
		stroke="#d4af37"
		stroke-width="1.2"
		pointer-events="none"
	/>
{/each}

<!-- Control point capture progress arcs -->
{#each controlPoints as cp (`cp-cap-${cp.q},${cp.r}`)}
	{#if cp.captureProgress && cp.captureProgress > 0}
		{@const { x: cx, y: cy } = hexToScreen(cp.q, cp.r, hexRadius)}
		{@const pct = (cp.captureProgress / 2) * 100}
		{@const r = hexRadius - 3}
		{@const circ = 2 * Math.PI * r}
		{@const dash = (pct / 100) * circ}
		<circle
			{cx}
			{cy}
			{r}
			fill="none"
			stroke={cp.controlPointOwner === 0 ? 'rgba(59,130,246,0.9)' : 'rgba(255,50,50,0.9)'}
			stroke-width="2"
			stroke-dasharray="{dash} {circ - dash}"
			stroke-dashoffset={circ / 4}
			pointer-events="none"
		/>
	{/if}
{/each}
