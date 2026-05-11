<script lang="ts">
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { gameEngine } from '$lib/engine/core/GameEngine';
	import { PROTOCOL_IDS, PROTOCOL_NAMES } from '$lib/engine/state/constants';
	import type { ProtocolId } from '$lib/engine/state/types';

	// Import all protocol card components
	import BlitzProtocol from '$lib/protocols/BlitzProtocol.svelte';
	import FortressProtocol from '$lib/protocols/FortressProtocol.svelte';
	import ReconProtocol from '$lib/protocols/ReconProtocol.svelte';
	import SiegeProtocol from '$lib/protocols/SiegeProtocol.svelte';
	import SilentProtocol from '$lib/protocols/SilentProtocol.svelte';
	import EWProtocol from '$lib/protocols/EWProtocol.svelte';
	import RapidResponseProtocol from '$lib/protocols/RapidResponseProtocol.svelte';
	import LogisticsProtocol from '$lib/protocols/LogisticsProtocol.svelte';
	import OverwatchProtocol from '$lib/protocols/OverwatchProtocol.svelte';
	import VanguardProtocol from '$lib/protocols/VanguardProtocol.svelte';

	const gs = getState();

	const protocols = PROTOCOL_IDS as ProtocolId[];

	const currentPlayer = $derived(gs.turn.currentPlayer);
	const phase = $derived(gs.turn.phase);
	const player0Protocol = $derived(gs.players[0]?.protocol);
	const player1Protocol = $derived(gs.players[1]?.protocol);
	const currentProtocol = $derived(gs.players[currentPlayer]?.protocol ?? null);
	const bothSelected = $derived(player0Protocol !== null && player1Protocol !== null);

	let confirming = $state(false);

	function handleSelectProtocol(protocol: ProtocolId) {
		gameEngine.selectProtocol(currentPlayer, protocol);
	}

	function handleConfirm() {
		if (!currentProtocol || confirming) return;
		confirming = true;

		if (bothSelected) {
			// Both players have selected — proceed to setup phase
			const success = gameEngine.startSetup();
			if (!success) {
				confirming = false;
			}
		} else {
			// Switch to the other player for their selection
			const nextPlayer = currentPlayer === 0 ? 1 : 0;
			setState((s) => {
				s.turn.currentPlayer = nextPlayer;
			});
			confirming = false;
		}
	}

	function isSelected(protocol: ProtocolId): boolean {
		return currentProtocol === protocol;
	}

	const playerLabel = $derived(currentPlayer === 0 ? '7TH FLEET' : 'IRON FLEET');
</script>

{#if phase === 'protocol'}
	<div class="overlay-backdrop">
		<div class="overlay-scroll">
			<div class="overlay-panel">
				<!-- Header -->
				<header class="overlay-header">
					<div class="header-line"></div>
					<h1 class="overlay-title">COMMAND PROTOCOL</h1>
					<p class="overlay-subtitle">SELECT YOUR STRATEGIC DOCTRINE</p>
					<div class="header-line"></div>
				</header>

				<!-- Current player indicator -->
				<div class="player-indicator">
					<div
						class="indicator-dot"
						class:blue={currentPlayer === 0}
						class:red={currentPlayer === 1}
					></div>
					<span
						class="indicator-faction"
						class:blue={currentPlayer === 0}
						class:red={currentPlayer === 1}
					>
						{playerLabel}
					</span>
					<span class="indicator-label">— SELECT PROTOCOL</span>
				</div>

				<!-- Protocol card grid -->
				<div class="protocol-grid">
					{#each protocols as protocol (protocol)}
						{@const selected = isSelected(protocol)}
						<button class="card-wrap" class:selected onclick={() => handleSelectProtocol(protocol)}>
							{#if protocol === 'blitz'}<BlitzProtocol />
							{:else if protocol === 'fortress'}<FortressProtocol />
							{:else if protocol === 'recon_protocol'}<ReconProtocol />
							{:else if protocol === 'siege'}<SiegeProtocol />
							{:else if protocol === 'silent'}<SilentProtocol />
							{:else if protocol === 'electronic_warfare'}<EWProtocol />
							{:else if protocol === 'rapid_response'}<RapidResponseProtocol />
							{:else if protocol === 'logistics'}<LogisticsProtocol />
							{:else if protocol === 'overwatch'}<OverwatchProtocol />
							{:else if protocol === 'vanguard'}<VanguardProtocol />
							{/if}

							<!-- Selection indicator -->
							{#if selected}
								<div
									class="selection-glow"
									class:blue-glow={currentPlayer === 0}
									class:red-glow={currentPlayer === 1}
								></div>
								<div
									class="selection-badge"
									class:blue-badge={currentPlayer === 0}
									class:red-badge={currentPlayer === 1}
								>
									<span class="badge-icon">◆</span>
									SELECTED
								</div>
							{/if}
						</button>
					{/each}
				</div>

				<!-- Confirm / status section -->
				<div class="action-section">
					{#if currentProtocol}
						<button class="confirm-btn" class:confirming onclick={handleConfirm}>
							{#if confirming}
								<span class="confirm-text">CONFIRMING...</span>
							{:else if bothSelected}
								<span class="confirm-text">▶ DEPLOY FORCES</span>
								<span class="confirm-sub">BOTH PROTOCOLS SELECTED — BEGIN SETUP</span>
							{:else}
								<span class="confirm-text">CONFIRM ▶</span>
								<span class="confirm-sub"
									>{currentPlayer === 0 ? 'IRON FLEET' : '7TH FLEET'} WILL SELECT NEXT</span
								>
							{/if}
						</button>
					{:else}
						<div class="awaiting-box">
							<div class="awaiting-dots">
								<span class="dot"></span>
								<span class="dot"></span>
								<span class="dot"></span>
							</div>
							<span class="awaiting-text">SELECT A PROTOCOL TO CONTINUE</span>
						</div>
					{/if}
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	.overlay-backdrop {
		position: absolute;
		inset: 0;
		z-index: 100;
		background: rgba(2, 9, 18, 0.94);
		backdrop-filter: blur(8px);
		display: flex;
		align-items: flex-start;
		justify-content: center;
		animation: fadeIn 0.3s ease-out;
		overflow-y: auto;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	.overlay-scroll {
		width: 100%;
		display: flex;
		justify-content: center;
		padding: 20px 16px;
	}

	.overlay-panel {
		width: min(1180px, 100%);
		display: flex;
		flex-direction: column;
		gap: 0;
		position: relative;
	}

	/* Header */
	.overlay-header {
		text-align: center;
		padding: 4px 0 10px;
	}

	.header-line {
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.25), transparent);
		margin: 6px auto;
		width: 60%;
	}

	.overlay-title {
		font-family: var(--font-title);
		font-size: 22px;
		font-weight: 700;
		letter-spacing: 0.25em;
		color: var(--text);
		text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
		margin: 0;
	}

	.overlay-subtitle {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.2em;
		color: var(--primary);
		margin: 4px 0 0;
		text-transform: uppercase;
	}

	/* Player indicator */
	.player-indicator {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 8px 0;
	}

	.indicator-dot {
		width: 8px;
		height: 8px;
		border-radius: 2px;
		animation: pulse 1.5s ease-in-out infinite;
	}

	.indicator-dot.blue {
		background: var(--primary);
		box-shadow: 0 0 8px var(--primary);
	}

	.indicator-dot.red {
		background: var(--red);
		box-shadow: 0 0 8px var(--red);
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.4;
		}
	}

	.indicator-faction {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.14em;
	}

	.indicator-faction.blue {
		color: var(--primary);
		text-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
	}

	.indicator-faction.red {
		color: var(--red);
		text-shadow: 0 0 10px rgba(255, 51, 85, 0.4);
	}

	.indicator-label {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.18em;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	/* Protocol card grid — 5 per row on typical viewports */
	.protocol-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 10px;
		padding: 0;
		align-items: start;
	}

	.card-wrap {
		display: block;
		width: 100%;
		position: relative;
		cursor: pointer;
		border: 2px solid transparent;
		border-radius: 8px;
		padding: 0;
		margin: 0;
		background: none;
		font: inherit;
		color: inherit;
		text-align: inherit;
		line-height: inherit;
		letter-spacing: inherit;
		-webkit-appearance: none;
		appearance: none;
		transition: transform 0.18s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		box-sizing: border-box;
	}

	.card-wrap:hover {
		transform: translateY(-4px);
	}

	.card-wrap :global(.proto-card) {
		pointer-events: none;
		width: 100%;
	}

	.card-wrap.selected {
		border-radius: 8px;
		border-color: transparent;
		box-shadow:
			0 0 24px rgba(59, 130, 246, 0.2),
			0 0 0 2px rgba(59, 130, 246, 0.4);
	}

	.card-wrap.selected.red-turn {
		border-color: transparent;
		box-shadow:
			0 0 24px rgba(255, 51, 85, 0.2),
			0 0 0 2px rgba(255, 51, 85, 0.4);
	}

	/* Selection glow border */
	.selection-glow {
		position: absolute;
		inset: -3px;
		border-radius: 10px;
		border: 2px solid var(--glow-color);
		pointer-events: none;
		z-index: 10;
		animation: glowPulse 2.5s ease-in-out infinite;
	}

	.selection-glow.blue-glow {
		--glow-color: var(--primary);
		--glow-shadow: rgba(59, 130, 246, 0.4);
		--glow-outer: rgba(59, 130, 246, 0.15);
		box-shadow:
			0 0 14px var(--glow-shadow),
			0 0 32px var(--glow-outer),
			inset 0 0 12px rgba(59, 130, 246, 0.06);
	}

	.selection-glow.red-glow {
		--glow-color: var(--red);
		--glow-shadow: rgba(255, 51, 85, 0.4);
		--glow-outer: rgba(255, 51, 85, 0.15);
		box-shadow:
			0 0 14px var(--glow-shadow),
			0 0 32px var(--glow-outer),
			inset 0 0 12px rgba(255, 51, 85, 0.06);
	}

	@keyframes glowPulse {
		0%,
		100% {
			opacity: 1;
			box-shadow:
				0 0 14px var(--glow-shadow),
				0 0 32px var(--glow-outer);
		}
		50% {
			opacity: 0.85;
			box-shadow:
				0 0 20px var(--glow-shadow),
				0 0 44px var(--glow-outer);
		}
	}

	/* Selection badge */
	.selection-badge {
		position: absolute;
		bottom: 8px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--font-title);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		padding: 4px 12px 3px;
		border-radius: 3px;
		z-index: 11;
		animation: badgeSlideIn 0.3s ease-out;
		text-shadow: 0 0 8px currentColor;
	}

	.selection-badge .badge-icon {
		font-size: 8px;
		line-height: 1;
		animation: badgeIconPulse 2s ease-in-out infinite;
	}

	.selection-badge.blue-badge {
		background: rgba(59, 130, 246, 0.2);
		border: 1px solid var(--primary);
		color: var(--primary);
		box-shadow:
			0 0 12px rgba(59, 130, 246, 0.3),
			inset 0 0 8px rgba(59, 130, 246, 0.08);
	}

	.selection-badge.red-badge {
		background: rgba(255, 51, 85, 0.2);
		border: 1px solid var(--red);
		color: var(--red);
		box-shadow:
			0 0 12px rgba(255, 51, 85, 0.3),
			inset 0 0 8px rgba(255, 51, 85, 0.08);
	}

	@keyframes badgeSlideIn {
		from {
			opacity: 0;
			transform: translateX(-50%) translateY(6px);
		}
		to {
			opacity: 1;
			transform: translateX(-50%) translateY(0);
		}
	}

	@keyframes badgeIconPulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.5;
		}
	}

	/* Action section */
	.action-section {
		padding: 16px 0 8px;
	}

	.confirm-btn {
		width: 100%;
		border: 1px solid var(--gold);
		background: linear-gradient(160deg, rgba(255, 204, 68, 0.12), rgba(255, 204, 68, 0.04));
		color: var(--gold);
		border-radius: 3px;
		padding: 14px;
		cursor: pointer;
		transition: all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		text-align: center;
		position: relative;
		overflow: hidden;
		font-family: inherit;
	}

	.confirm-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, var(--gold), transparent);
	}

	.confirm-btn:hover {
		transform: translateY(-2px);
		border-color: var(--gold);
		box-shadow:
			0 8px 16px rgba(0, 0, 0, 0.6),
			0 0 28px rgba(255, 204, 68, 0.2),
			0 0 0 2px var(--gold);
	}

	.confirm-btn.confirming {
		opacity: 0.7;
		pointer-events: none;
	}

	.confirm-text {
		display: block;
		font-family: var(--font-title);
		font-size: 15px;
		font-weight: 700;
		letter-spacing: 0.18em;
		text-shadow: 0 0 10px rgba(255, 204, 68, 0.4);
	}

	.confirm-sub {
		display: block;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.14em;
		color: var(--text-muted);
		margin-top: 4px;
	}

	.awaiting-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 14px;
		border: 1px dashed var(--border-dim);
		border-radius: 3px;
		background: rgba(10, 30, 48, 0.4);
	}

	.awaiting-dots {
		display: flex;
		gap: 5px;
	}

	.dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--text-dim);
		animation: dotPulse 1.4s ease-in-out infinite;
	}

	.dot:nth-child(2) {
		animation-delay: 0.2s;
	}
	.dot:nth-child(3) {
		animation-delay: 0.4s;
	}

	@keyframes dotPulse {
		0%,
		80%,
		100% {
			opacity: 0.3;
			transform: scale(0.8);
		}
		40% {
			opacity: 1;
			transform: scale(1.1);
		}
	}

	.awaiting-text {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.14em;
		color: var(--text-dim);
		text-transform: uppercase;
	}

	/* Responsive — fall back when viewport cannot fit five cards */
	@media (max-width: 1080px) {
		.protocol-grid {
			grid-template-columns: repeat(4, 1fr);
			gap: 10px;
		}
	}

	@media (max-width: 860px) {
		.protocol-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 9px;
		}
	}

	@media (max-width: 620px) {
		.protocol-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 8px;
		}

		.overlay-title {
			font-size: 18px;
		}
	}
</style>
