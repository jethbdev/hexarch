<script lang="ts">
	import { hexToScreen, hexCorners, screenToHex, isInBounds } from '$lib/engine/map/HexMath';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { getDeployZoneHexes, getDeployZoneKeys } from './planningUtils';
	import type { HexCoord, UnitType } from '$lib/engine/state/types';

	export type DeployDropPayload =
		| { kind: 'unit'; unitType: UnitType; hex: HexCoord }
		| { kind: 'control_point'; hex: HexCoord };

	interface Props {
		playerId: number;
		hexRadius: number;
		viewBoxX: number;
		viewBoxY: number;
		viewBoxW: number;
		viewBoxH: number;
		mapCols: number;
		mapRows: number;
		onDeploy: (payload: DeployDropPayload) => void;
	}

	let {
		playerId,
		hexRadius,
		viewBoxX,
		viewBoxY,
		viewBoxW,
		viewBoxH,
		mapCols,
		mapRows,
		onDeploy
	}: Props = $props();

	const gs = getState();

	const zoneHexes = $derived(getDeployZoneHexes(playerId));
	const zoneKeys = $derived(getDeployZoneKeys(playerId));

	/** Tight box around deploy hexes so we do not steal clicks/drops from the rest of the map. */
	const captureBbox = $derived.by(() => {
		let minX = Infinity;
		let minY = Infinity;
		let maxX = -Infinity;
		let maxY = -Infinity;
		for (const hex of zoneHexes) {
			const { x: cx, y: cy } = hexToScreen(hex.q, hex.r, hexRadius);
			for (const [px, py] of hexCorners(cx, cy, hexRadius)) {
				minX = Math.min(minX, px);
				minY = Math.min(minY, py);
				maxX = Math.max(maxX, px);
				maxY = Math.max(maxY, py);
			}
		}
		if (!Number.isFinite(minX)) {
			return { x: viewBoxX, y: viewBoxY, w: viewBoxW, h: viewBoxH };
		}
		const pad = hexRadius * 0.35;
		return { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 };
	});

	const occupiedKeys = $derived(new Set(gs.units.map((u) => `${u.hex.q},${u.hex.r}`)));

	const fillColor = $derived(
		playerId === 0 ? 'rgba(59,130,246,0.065)' : 'rgba(255,72,98,0.065)'
	);
	const strokeColor = $derived(
		playerId === 0 ? 'rgba(96,165,250,0.38)' : 'rgba(255,120,135,0.38)'
	);
	const hoverFill = $derived(
		playerId === 0 ? 'rgba(59,130,246,0.13)' : 'rgba(255,95,115,0.13)'
	);
	const occupiedFill = 'rgba(110,95,105,0.11)';

	let hoveredHexKey = $state<string | null>(null);

	function cornersStr(cx: number, cy: number, r: number): string {
		return hexCorners(cx, cy, r)
			.map(([x, y]) => `${x},${y}`)
			.join(' ');
	}

	function isOccupied(hex: HexCoord): boolean {
		return occupiedKeys.has(`${hex.q},${hex.r}`);
	}

	function isTerrainBlocked(hex: HexCoord): boolean {
		const tile = gs.map.tiles.get(`${hex.q},${hex.r}`);
		if (!tile) return true;
		return tile.terrain === 'island' || tile.terrain === 'storm';
	}

	function tileHasControlPoint(hex: HexCoord): boolean {
		return gs.map.tiles.get(`${hex.q},${hex.r}`)?.isControlPoint ?? false;
	}

	function parseDeployPayload(e: DragEvent): DeployDropPayload['kind'] | null {
		const raw = e.dataTransfer?.getData('text/plain')?.trim() ?? '';
		if (raw === 'control_point') return 'control_point';
		if (raw.startsWith('unit:')) return 'unit';
		return null;
	}

	function hexBlocksDrop(hex: HexCoord): boolean {
		if (isOccupied(hex) || isTerrainBlocked(hex)) return true;
		if (tileHasControlPoint(hex)) return true;
		return false;
	}

	function getFill(hex: HexCoord): string {
		const key = `${hex.q},${hex.r}`;
		if (isOccupied(hex) || isTerrainBlocked(hex) || tileHasControlPoint(hex)) return occupiedFill;
		if (hoveredHexKey === key) return hoverFill;
		return fillColor;
	}

	function pointerToHex(e: DragEvent | MouseEvent): HexCoord | null {
		const el = e.currentTarget as SVGGraphicsElement | null;
		const svg = el?.ownerSVGElement;
		if (!svg) return null;
		const pt = svg.createSVGPoint();
		pt.x = e.clientX;
		pt.y = e.clientY;
		const ctm = svg.getScreenCTM();
		if (!ctm) return null;
		const p = pt.matrixTransform(ctm.inverse());
		return screenToHex(p.x, p.y, hexRadius);
	}

	function hexInDeployZone(hex: HexCoord): boolean {
		return zoneKeys.has(`${hex.q},${hex.r}`);
	}

	function handleCaptureDragOver(e: DragEvent) {
		const dt = e.dataTransfer;
		if (!dt) return;
		const hex = pointerToHex(e);
		const dropKind = parseDeployPayload(e);
		if (!hex || !isInBounds(hex, mapCols, mapRows) || !hexInDeployZone(hex)) {
			hoveredHexKey = null;
			dt.dropEffect = 'none';
			return;
		}
		e.preventDefault();
		hoveredHexKey = `${hex.q},${hex.r}`;
		if (!dropKind || hexBlocksDrop(hex)) {
			dt.dropEffect = 'none';
		} else {
			dt.dropEffect = 'move';
		}
	}

	function handleCaptureDragLeave() {
		hoveredHexKey = null;
	}

	function handleCaptureDrop(e: DragEvent) {
		e.preventDefault();
		const hex = pointerToHex(e);
		hoveredHexKey = null;
		if (!hex || !isInBounds(hex, mapCols, mapRows) || !hexInDeployZone(hex)) return;
		const raw = e.dataTransfer?.getData('text/plain')?.trim() ?? '';
		if (raw === 'control_point') {
			if (hexBlocksDrop(hex)) return;
			onDeploy({ kind: 'control_point', hex });
			return;
		}
		if (raw.startsWith('unit:')) {
			const unitType = raw.slice(5) as UnitType;
			if (hexBlocksDrop(hex)) return;
			onDeploy({ kind: 'unit', unitType, hex });
		}
	}
</script>

{#each zoneHexes as hex (`deploy-${hex.q},${hex.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(hex.q, hex.r, hexRadius)}
	<polygon
		points={cornersStr(cx, cy, hexRadius - 1)}
		fill={getFill(hex)}
		stroke={strokeColor}
		stroke-width="0.55"
		style="pointer-events: none; opacity: 1;"
	/>
{/each}
	<!-- One capture surface: overlapping deploy polygons disagreed with geometric hex under cursor. -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<rect
		x={captureBbox.x}
		y={captureBbox.y}
		width={captureBbox.w}
		height={captureBbox.h}
		fill="transparent"
		style="pointer-events: all; cursor: crosshair;"
		ondragover={handleCaptureDragOver}
		ondragleave={handleCaptureDragLeave}
		ondrop={handleCaptureDrop}
	/>
