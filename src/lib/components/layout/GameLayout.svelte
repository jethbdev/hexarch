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
	import { PROTOCOLS } from '$lib/data/protocols';

	const gs = getState();
	const isDebug = $derived(gs.debug.enabled);
	const curPlayer = $derived(gs.turn.currentPlayer);

	const p1Faction = $derived(gs.players[0]?.faction ?? 'blue');
	const p2Faction = $derived(gs.players[1]?.faction ?? 'red');

	const p1ProtocolId = $derived(gs.players[0]?.protocol ?? 'blitz');
	const p2ProtocolId = $derived(gs.players[1]?.protocol ?? 'rapid_response');

	const p1Commander = $derived(PROTOCOLS.find((p) => p.id === p1ProtocolId) ?? PROTOCOLS[0]);
	const p2Commander = $derived(PROTOCOLS.find((p) => p.id === p2ProtocolId) ?? PROTOCOLS[1]);
</script>

<div class="battle-screen">
	<AmbientBackground />

	<div class="app" class:debug-mode={isDebug}>
		<!-- ROW 1: HEADERS -->
		<CommanderBadge
			side="p1"
			faction={p1Faction}
			name={p1Commander.commanderName.toUpperCase()}
			commander="{p1Commander.name.toUpperCase()} // {p1Commander.heroModifier}"
			xp="2,450 XP"
			active={curPlayer === 0}
		/>

		<TopBar />

		<CommanderBadge
			side="p2"
			faction={p2Faction}
			name={p2Commander.commanderName.toUpperCase()}
			commander="{p2Commander.name.toUpperCase()} // {p2Commander.heroModifier}"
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
		background: rgba(18, 24, 36, 0.95);
		border: 1px solid #28364a;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		overflow: hidden;
	}

	.dev-h .t {
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		font-size: 13px;
		letter-spacing: 0.08em;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.dev-h .b {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		background: rgba(245, 197, 24, 0.18);
		color: var(--rivals-gold);
		border: 1px solid var(--rivals-gold);
		padding: 3px 8px;
		transform: skewX(-6deg);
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

