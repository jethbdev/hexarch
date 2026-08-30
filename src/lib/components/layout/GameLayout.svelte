<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import AmbientBackground from '$lib/components/layout/AmbientBackground.svelte';
	import CommanderBadge from '$lib/components/ui/CommanderBadge.svelte';
	import TopBar from '$lib/components/ui/TopBar.svelte';
	import LeftPanel from '$lib/components/panels/LeftPanel.svelte';
	import RightPanel from '$lib/components/panels/RightPanel.svelte';
	import MapRoot3D from '$lib/components/map/MapRoot3D.svelte';
	import EndTurnButton from '$lib/components/ui/EndTurnButton.svelte';
	import TerrainLegend from '$lib/components/panels/TerrainLegend.svelte';
	import BottomBar from '$lib/components/panels/BottomBar.svelte';
	import DebugSidebar from '$lib/components/debug/DebugSidebar.svelte';
	import ProtocolSelectionOverlay from '$lib/components/overlays/ProtocolSelectionOverlay.svelte';

	const gs = getState();
	const isDebug = $derived(gs.debug.enabled);
	const curPlayer = $derived(gs.turn.currentPlayer);

	const p1Faction = $derived(gs.players[0]?.faction ?? 'blue');
	const p2Faction = $derived(gs.players[1]?.faction ?? 'red');
</script>

<div class="battle-screen">
	<AmbientBackground />
	<ProtocolSelectionOverlay />

	<div class="app" class:debug-mode={isDebug}>
		<!-- ROW 1: HEADERS -->
		<CommanderBadge
			side="p1"
			faction={p1Faction}
			name={p1Faction === 'blue' ? 'PACIFIC FLEET' : 'IRON FLEET'}
			commander={p1Faction === 'blue' ? 'CDR. R. HAYES' : 'CDR. V. ORLOV'}
			xp="2,450 XP"
			active={curPlayer === 0}
		/>

		<TopBar />

		<CommanderBadge
			side="p2"
			faction={p2Faction}
			name={p2Faction === 'red' ? 'IRON FLEET' : 'PACIFIC FLEET'}
			commander={p2Faction === 'red' ? 'NORTHERN COMMAND' : 'CDR. R. HAYES'}
			xp="1,800 XP"
			active={curPlayer === 1}
		/>

		{#if isDebug}
			<div class="dev-h panel clip accent-amber">
				<span class="t">DEV TOOLS</span>
				<span class="b">DEBUG</span>
			</div>
		{/if}

		<!-- ROW 2: MAIN PANELS -->
		<LeftPanel />

		<div class="map panel clip accent-cyan">
			<div class="map-frame">
				<MapRoot3D />
			</div>
		</div>

		<RightPanel />

		{#if isDebug}
			<DebugSidebar />
		{/if}

		<!-- ROW 3: BOTTOM DOCKS -->
		<EndTurnButton />

		<TerrainLegend />

		<BottomBar />
	</div>
</div>

<style>
	.battle-screen {
		width: 100vw;
		height: 100vh;
		position: relative;
		overflow: hidden;
		background: var(--bg);
	}

	.app {
		display: grid;
		height: 100vh;
		width: 100vw;
		grid-template-columns: 236px 1fr 260px;
		grid-template-rows: 82px minmax(0, 1fr) 78px;
		grid-template-areas:
			'p1 top p2'
			'fleet map intel'
			'foot legend actions';
		gap: 8px;
		padding: 8px;
		position: relative;
		z-index: 1;
		overflow: hidden;
	}

	.app.debug-mode {
		grid-template-columns: 236px 1fr 260px 246px;
		grid-template-areas:
			'p1 top p2 dev-h'
			'fleet map intel dev'
			'foot legend actions dev';
	}

	.dev-h {
		grid-area: dev-h;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		background: var(--panel-dev);
		border: 1px solid rgba(255, 176, 32, 0.2);
		overflow: hidden;
	}

	.dev-h .t {
		font-family: var(--f-mono);
		font-weight: 600;
		font-size: 10.5px;
		letter-spacing: 2.5px;
		color: var(--ink-dim);
	}

	.dev-h .b {
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		background: rgba(255, 176, 32, 0.1);
		color: var(--amber);
		border: 1px solid rgba(255, 176, 32, 0.4);
		padding: 2px 6px;
		border-radius: 2px;
	}

	.map {
		grid-area: map;
		position: relative;
		overflow: hidden;
		min-height: 0;
		height: 100%;
		display: flex;
		flex-direction: column;
	}

	.map-frame {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	/* Scanline texture */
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

	/* Vignette */
	.map-frame::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 85% 80% at center,
			transparent 50%,
			rgba(0, 0, 0, 0.5) 100%
		);
		pointer-events: none;
		z-index: 3;
	}
</style>

