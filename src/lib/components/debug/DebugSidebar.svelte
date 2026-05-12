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

<div class="debug-sidebar">
	<div class="debug-header">
		<span class="debug-title">DEV TOOLS</span>
		<span class="debug-badge">DEBUG</span>
	</div>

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
	.debug-sidebar {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding: 8px;
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-muted);
		height: 100%;
	}
	.debug-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 8px;
		border-bottom: 1px solid rgba(59, 130, 246, 0.15);
		margin-bottom: 6px;
	}
	.debug-title {
		font-size: 11px;
		letter-spacing: 0.2em;
		color: var(--primary);
	}
	.debug-badge {
		font-size: 8px;
		padding: 2px 5px;
		background: rgba(255, 204, 68, 0.1);
		border: 1px solid rgba(255, 204, 68, 0.3);
		color: var(--gold);
		border-radius: 2px;
		letter-spacing: 0.1em;
	}
</style>
