<script lang="ts">
	import { hexToScreen, hexCorners } from '$lib/engine/map/HexMath';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { getDeployZoneHexes } from './planningUtils';
	import type { HexCoord, UnitType } from '$lib/engine/state/types';

	interface Props {
		playerId: number;
		hexRadius: number;
		onUnitDropped: (unitType: UnitType, hex: HexCoord) => void;
	}

	let { playerId, hexRadius, onUnitDropped }: Props = $props();

	const gs = getState();

	const zoneHexes = $derived(getDeployZoneHexes(playerId));

	const occupiedKeys = $derived(new Set(gs.units.map((u) => `${u.hex.q},${u.hex.r}`)));

	const fillColor = $derived(
		playerId === 0 ? 'rgba(59,130,246,0.12)' : 'rgba(255,51,85,0.12)'
	);
	const strokeColor = $derived(
		playerId === 0 ? 'rgba(59,130,246,0.5)' : 'rgba(255,51,85,0.5)'
	);
	const hoverFill = $derived(
		playerId === 0 ? 'rgba(59,130,246,0.28)' : 'rgba(255,51,85,0.28)'
	);
	const occupiedFill = 'rgba(255,51,85,0.2)';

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

	function getFill(hex: HexCoord): string {
		const key = `${hex.q},${hex.r}`;
		if (isOccupied(hex) || isTerrainBlocked(hex)) return occupiedFill;
		if (hoveredHexKey === key) return hoverFill;
		return fillColor;
	}

	function handleDragOver(e: DragEvent, hex: HexCoord) {
		const key = `${hex.q},${hex.r}`;
		if (isOccupied(hex) || isTerrainBlocked(hex)) {
			e.dataTransfer!.dropEffect = 'none';
			return;
		}
		e.preventDefault();
		e.dataTransfer!.dropEffect = 'move';
		hoveredHexKey = key;
	}

	function handleDragLeave() {
		hoveredHexKey = null;
	}

	function handleDrop(e: DragEvent, hex: HexCoord) {
		e.preventDefault();
		hoveredHexKey = null;
		const unitType = e.dataTransfer?.getData('unitType') as UnitType;
		if (!unitType) return;
		if (isOccupied(hex) || isTerrainBlocked(hex)) return;
		onUnitDropped(unitType, hex);
	}
</script>

{#each zoneHexes as hex (`deploy-${hex.q},${hex.r}`)}
	{@const { x: cx, y: cy } = hexToScreen(hex.q, hex.r, hexRadius)}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<polygon
		points={cornersStr(cx, cy, hexRadius - 1)}
		fill={getFill(hex)}
		stroke={strokeColor}
		stroke-width="0.6"
		style="pointer-events: all; cursor: crosshair;"
		ondragover={(e) => handleDragOver(e, hex)}
		ondragleave={handleDragLeave}
		ondrop={(e) => handleDrop(e, hex)}
	>
		<animate
			attributeName="opacity"
			values="0.6;1;0.6"
			dur="2.5s"
			repeatCount="indefinite"
		/>
	</polygon>
{/each}
