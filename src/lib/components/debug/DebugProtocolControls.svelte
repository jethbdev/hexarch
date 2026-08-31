<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { gameEngine } from '$lib/engine/core/GameEngine';
	import { PROTOCOL_IDS, PROTOCOL_NAMES } from '$lib/engine/state/constants';
	import type { ProtocolId } from '$lib/engine/state/types';

	const state = getState();
	const protocols = PROTOCOL_IDS as ProtocolId[];

	function selectProtocol(playerId: number, protocol: ProtocolId | null) {
		if (protocol === null) {
			// Clear protocol by setting it directly
			state.players[playerId].protocol = null;
		} else {
			gameEngine.selectProtocol(playerId, protocol);
		}
	}

	function forceSetup() {
		gameEngine.startSetup();
	}
</script>

<div class="debug-section">
	<div class="debug-section-label">PROTOCOL</div>

	{#each [0, 1] as pid (pid)}
		<div class="proto-player-row">
			<span class="proto-player-label">P{pid + 1} {pid === 0 ? 'BLU' : 'RED'}</span>
			<select
				class="proto-select"
				value={state.players[pid]?.protocol ?? ''}
				onchange={(e) => {
					const val = (e.target as HTMLSelectElement).value;
					selectProtocol(pid, val === '' ? null : (val as ProtocolId));
				}}
			>
				<option value="">— none —</option>
				{#each protocols as prot (prot)}
					<option value={prot}>{PROTOCOL_NAMES[prot]}</option>
				{/each}
			</select>
		</div>
	{/each}

	{#if state.turn.phase === 'protocol'}
		<button class="debug-btn accent" onclick={forceSetup}> ▶ SETUP </button>
	{:else if state.players[0].protocol && state.players[1].protocol}
		<div class="proto-status ready">✓ BOTH SET</div>
	{:else}
		<div class="proto-status">—</div>
	{/if}
</div>

<style>
	.proto-player-row {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-bottom: 6px;
	}

	.proto-player-label {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #94a3b8;
		min-width: 48px;
		text-transform: uppercase;
	}

	.proto-select {
		flex: 1;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.04em;
		padding: 4px 8px;
		background: #090d14;
		border: 1px solid #28364a;
		color: #ffffff;
		cursor: pointer;
		transform: skewX(-6deg);
		transition: border-color 0.12s;
	}

	.proto-select:hover {
		border-color: #38bdf8;
	}

	.proto-select:focus {
		outline: none;
		border-color: var(--rivals-gold);
		box-shadow: 0 0 8px rgba(245, 197, 24, 0.4);
	}

	.proto-select option {
		background: #121824;
		color: #ffffff;
	}

	.proto-status {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #64748b;
		text-align: center;
		margin-top: 4px;
		padding: 3px 0;
	}

	.proto-status.ready {
		color: #10b981;
		font-weight: 900;
		font-style: italic;
	}
</style>
