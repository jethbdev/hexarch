<script lang="ts">
	import LeftPanel from '$lib/components/panels/LeftPanel.svelte';
	import RightPanel from '$lib/components/panels/RightPanel.svelte';
	import TopBar from '$lib/components/ui/TopBar.svelte';
	import BottomBar from '$lib/components/panels/BottomBar.svelte';
	import MapRoot3D from '$lib/components/map/MapRoot3D.svelte';
	import ProtocolSelectionOverlay from '$lib/components/overlays/ProtocolSelectionOverlay.svelte';
</script>

<div class="app">
	<ProtocolSelectionOverlay />
	<aside class="col-left">
		<LeftPanel />
	</aside>

	<main class="col-center">
		<TopBar />
		<div class="map-area">
			<div class="map-frame">
				<MapRoot3D />
			</div>
		</div>
		<BottomBar />
	</main>

	<aside class="col-right">
		<RightPanel />
	</aside>
</div>

<style>
	.app {
		display: grid;
		grid-template-columns: 230px 1fr 255px;
		grid-template-rows: 1fr;
		gap: 10px;
		padding: 10px;
		height: 100vh;
		overflow: hidden;
		position: relative;
		background: var(--bg-deep);
		background-image:
			radial-gradient(ellipse 800px 400px at 30% 20%, rgba(0, 100, 200, 0.06), transparent),
			radial-gradient(ellipse 600px 300px at 70% 60%, rgba(255, 50, 80, 0.04), transparent),
			repeating-linear-gradient(
				0deg,
				transparent,
				transparent 39px,
				rgba(59, 130, 246, 0.015) 40px
			),
			repeating-linear-gradient(
				90deg,
				transparent,
				transparent 39px,
				rgba(59, 130, 246, 0.015) 40px
			);
	}
	.col-center {
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: linear-gradient(160deg, #060f1e 0%, #040c18 60%, #020810 100%);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(59, 130, 246, 0.1),
			0 0 0 3px rgba(0, 0, 0, 0.5),
			0 8px 32px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(59, 130, 246, 0.08);
		overflow: hidden;
		position: relative;
	}
	.col-center::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
		pointer-events: none;
	}
	.map-area {
		flex: 1;
		min-height: 0;
		padding: 14px;
		position: relative;
	}
	.map-frame {
		height: 100%;
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 4px;
		overflow: hidden;
		position: relative;
		box-shadow:
			inset 0 2px 8px rgba(0, 0, 0, 0.6),
			inset 0 -2px 8px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(59, 130, 246, 0.06);
	}
	/* Scanline texture — darkens map 4% every 4px */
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
	/* Vignette — heavy dark edges for depth */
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
	.col-left,
	.col-right {
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}
</style>
