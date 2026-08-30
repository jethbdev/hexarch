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

<div class="dev panel clip accent-amber">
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
	:global(.dev) {
		grid-area: dev;
		overflow-y: auto;
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		grid-row: 2 / span 2;
		background: var(--panel-dev);
		border-color: rgba(255, 176, 32, 0.15);
		font-family: var(--f-mono);
		font-size: 10px;
		min-height: 0;
		height: 100%;
	}
</style>

