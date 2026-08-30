<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { startBattle } from '$lib/engine/core/GameLoop';
	import UnitTray from './UnitTray.svelte';
	import PlanningTimer from './PlanningTimer.svelte';
	import { completeSetupToBattle } from './planningUtils';

	const gs = getState();

	const currentPlayer = $derived(gs.turn.currentPlayer);
	const isDebug = $derived(gs.debug.enabled);
	const faction = $derived(currentPlayer === 0 ? 'PACIFIC FLEET (P1)' : 'IRON FLEET (P2)');
	const factionColor = $derived(currentPlayer === 0 ? 'var(--cyan)' : 'var(--red)');

	function handleTimerExpire() {
		completeSetupToBattle();
	}

	function handleDoneSetup() {
		completeSetupToBattle();
	}

	function handleSkipSetup() {
		startBattle();
	}
</script>

<div class="planning-overlay">
	<div class="planning-header">
		<div class="header-left">
			<span class="phase-label">SETUP // DEPLOYMENT PHASE</span>
			<span class="phase-sub">
				<span class="faction-tag" style:color={factionColor}>{faction}</span>
				— Drag units into your highlighted deployment zone
			</span>
		</div>
		<div class="header-right">
			<PlanningTimer {isDebug} onExpire={handleTimerExpire} />
		</div>
	</div>

	<UnitTray playerId={currentPlayer} mapType={gs.map.type} />

	<div class="planning-actions">
		<button class="cta-btn deploy-done-btn" onclick={handleDoneSetup}>CONFIRM DEPLOYMENT</button>
		{#if isDebug}
			<button class="ghost-btn" onclick={handleSkipSetup}>SKIP (DEBUG)</button>
		{/if}
	</div>
</div>

<style>
	.planning-overlay {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 4px 0;
	}

	.planning-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.header-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.phase-label {
		font-family: var(--f-display);
		font-size: 14px;
		letter-spacing: 1.5px;
		color: var(--ink);
		text-transform: uppercase;
	}

	.phase-sub {
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 0.5px;
		color: var(--ink-dim);
	}

	.faction-tag {
		font-weight: 700;
		letter-spacing: 1px;
	}

	.header-right {
		display: flex;
		align-items: center;
	}

	.planning-actions {
		display: flex;
		gap: 8px;
		align-items: center;
	}

	.deploy-done-btn {
		padding: 6px 14px;
		font-size: 13px;
		letter-spacing: 1.5px;
	}
</style>

