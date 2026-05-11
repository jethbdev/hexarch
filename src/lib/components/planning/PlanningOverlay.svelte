<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { startBattle } from '$lib/engine/core/GameLoop';
	import UnitTray from './UnitTray.svelte';
	import PlanningTimer from './PlanningTimer.svelte';
	import Button from '$lib/components/primitives/Button.svelte';
	import { completeSetupToBattle } from './planningUtils';

	const gs = getState();

	const currentPlayer = $derived(gs.turn.currentPlayer);
	const isDebug = $derived(gs.debug.enabled);
	const faction = $derived(currentPlayer === 0 ? 'BLUE' : 'RED');
	const factionColor = $derived(currentPlayer === 0 ? 'var(--primary)' : 'var(--red)');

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
			<span class="phase-label">SETUP PHASE</span>
			<span class="phase-sub">
				<span class="faction-tag" style:color={factionColor}>{faction}</span>
				— Deploy your fleet
			</span>
		</div>
		<div class="header-right">
			<PlanningTimer {isDebug} onExpire={handleTimerExpire} />
		</div>
	</div>

	<UnitTray playerId={currentPlayer} mapType={gs.map.type} />

	<div class="planning-actions">
		<Button variant="primary" onclick={handleDoneSetup}>DONE DEPLOYING</Button>
		{#if isDebug}
			<Button variant="ghost" onclick={handleSkipSetup}>SKIP (DEBUG)</Button>
		{/if}
	</div>
</div>

<style>
	.planning-overlay {
		flex-shrink: 0;
		border-top: none;
		background: linear-gradient(0deg, rgba(59, 130, 246, 0.03), transparent);
		box-shadow: inset 0 1px 0 rgba(59, 130, 246, 0.06);
		padding: 8px 14px 10px;
		display: flex;
		flex-direction: column;
		gap: 8px;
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
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.18em;
		color: var(--text);
		text-transform: uppercase;
	}

	.phase-sub {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.08em;
		color: var(--text-dim);
	}

	.faction-tag {
		font-weight: 700;
		letter-spacing: 0.12em;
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
</style>
