<script lang="ts">
	import DebugPhaseControls from './DebugPhaseControls.svelte';
	import DebugMapControls from './DebugMapControls.svelte';
	import DebugUnitSpawner from './DebugUnitSpawner.svelte';
	import DebugOutcomeControls from './DebugOutcomeControls.svelte';
	import DebugPlayerControls from './DebugPlayerControls.svelte';
	import DebugProtocolControls from './DebugProtocolControls.svelte';
	import DebugOverlayToggles from './DebugOverlayToggles.svelte';
	import DebugStateInspector from './DebugStateInspector.svelte';
</script>

<div class="rivals-dev-sidebar">
	<DebugPhaseControls />
	<DebugMapControls />
	<DebugUnitSpawner />
	<DebugOutcomeControls />
	<DebugPlayerControls />
	<DebugProtocolControls />
	<DebugOverlayToggles />
	<DebugStateInspector />
</div>

<style>
	:global(.rivals-dev-sidebar), :global(.dev) {
		grid-area: dev;
		overflow-y: auto;
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		grid-row: 2 / span 2;
		background: rgba(14, 18, 26, 0.96);
		border: 1px solid #28364a;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
		font-family: var(--f-hud);
		min-height: 0;
		height: 100%;
	}

	:global(.debug-section) {
		display: flex;
		flex-direction: column;
		gap: 6px;
		background: rgba(20, 28, 40, 0.6);
		border: 1px solid #28364a;
		padding: 10px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	:global(.debug-section-label) {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 6px;
	}

	:global(.debug-btn-grid) {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 6px;
	}

	:global(.debug-btn) {
		padding: 6px 8px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		background: #141c28;
		border: 1px solid #28364a;
		color: #94a3b8;
		cursor: pointer;
		transform: skewX(-6deg);
		transition: all 0.12s ease;
		text-align: center;
	}

	:global(.debug-btn:hover) {
		background: #1e293b;
		border-color: #38bdf8;
		color: #ffffff;
		transform: skewX(-6deg) translateY(-1px);
	}

	:global(.debug-btn.active) {
		background: linear-gradient(90deg, #facc15, #ca8a04);
		border-color: #ffffff;
		color: #000000;
		font-weight: 900;
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.4);
	}

	:global(.debug-btn.accent) {
		background: rgba(56, 189, 248, 0.15);
		border-color: #38bdf8;
		color: #38bdf8;
	}

	:global(.debug-btn.accent:hover) {
		background: rgba(56, 189, 248, 0.3);
		color: #ffffff;
	}
</style>


