<script lang="ts">
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { gameEngine } from '$lib/engine/core/GameEngine';
	import { PROTOCOL_IDS } from '$lib/engine/state/constants';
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
	let activeIndex = $state(0);

	// Sync activeIndex with current player's chosen protocol when phase begins or turns switch
	$effect(() => {
		if (currentProtocol) {
			const idx = protocols.indexOf(currentProtocol);
			if (idx !== -1) {
				activeIndex = idx;
			}
		} else {
			// Auto-select the first card if nothing selected
			gameEngine.selectProtocol(currentPlayer, protocols[activeIndex]);
		}
	});

	function goLeft() {
		activeIndex = (activeIndex - 1 + protocols.length) % protocols.length;
		gameEngine.selectProtocol(currentPlayer, protocols[activeIndex]);
	}

	function goRight() {
		activeIndex = (activeIndex + 1) % protocols.length;
		gameEngine.selectProtocol(currentPlayer, protocols[activeIndex]);
	}

	function selectCard(idx: number) {
		activeIndex = idx;
		gameEngine.selectProtocol(currentPlayer, protocols[idx]);
	}

	function getCardOffset(index: number) {
		let diff = (index - activeIndex) % protocols.length;
		if (diff > protocols.length / 2) diff -= protocols.length;
		if (diff < -protocols.length / 2) diff += protocols.length;
		return diff; // -1 for prev, 0 for center, 1 for next
	}

	function handleConfirm() {
		if (!currentProtocol || confirming) return;
		confirming = true;

		if (bothSelected) {
			const success = gameEngine.startSetup();
			if (!success) {
				confirming = false;
			}
		} else {
			const nextPlayer = currentPlayer === 0 ? 1 : 0;
			setState((s) => {
				s.turn.currentPlayer = nextPlayer;
			});
			confirming = false;
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (phase !== 'protocol') return;
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			goLeft();
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			goRight();
		} else if (e.key === 'Enter') {
			e.preventDefault();
			handleConfirm();
		}
	}

	const playerLabel = $derived(currentPlayer === 0 ? 'PACIFIC FLEET (P1)' : 'IRON FLEET (P2)');
</script>

<svelte:window onkeydown={handleKeydown} />

{#if phase === 'protocol'}
	<div class="overlay-backdrop">
		<div class="overlay-panel">
			<!-- Header -->
			<header class="overlay-header">
				<div class="brand-shield">
					<svg viewBox="0 0 34 34" fill="none" stroke="var(--cyan)" stroke-width="1.5">
						<path d="M17 2 30 7v9c0 8-5.5 13.5-13 16C9.5 29.5 4 24 4 16V7l13-5z" />
						<path d="M11 17l4 4 8-8" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</div>
				<h1 class="overlay-title">COMMAND PROTOCOL</h1>
				<p class="overlay-subtitle">SELECT STRATEGIC DOCTRINE FOR COMBAT ENGAGEMENT</p>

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
			</header>

			<!-- 3-Card Focus Carousel Deck -->
			<div class="deck-arena">
				<button
					class="nav-arrow left-arrow ghost-btn"
					aria-label="Previous protocol"
					onclick={goLeft}
				>
					‹
				</button>

				<div class="carousel-stage">
					{#each protocols as protocol, index (protocol)}
						{@const offset = getCardOffset(index)}
						{@const isCenter = offset === 0}
						{@const isPrev = offset === -1}
						{@const isNext = offset === 1}
						{@const isHiddenLeft = offset < -1}
						{@const isHiddenRight = offset > 1}

						<button
							class="card-wrap"
							class:pos-0={isCenter}
							class:pos-prev={isPrev}
							class:pos-next={isNext}
							class:pos-hidden-left={isHiddenLeft}
							class:pos-hidden-right={isHiddenRight}
							class:blue-turn={currentPlayer === 0}
							class:red-turn={currentPlayer === 1}
							onclick={() => selectCard(index)}
						>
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

							<!-- Center card selection badge -->
							{#if isCenter}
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
									ENGAGED
								</div>
							{/if}
						</button>
					{/each}
				</div>

				<button
					class="nav-arrow right-arrow ghost-btn"
					aria-label="Next protocol"
					onclick={goRight}
				>
					›
				</button>
			</div>

			<!-- Deck Pips & Counter -->
			<div class="deck-controls">
				<span class="deck-counter">0{activeIndex + 1} // 10</span>
				<div class="deck-pips">
					{#each protocols as _, idx (idx)}
						<button
							class="deck-pip"
							class:active={idx === activeIndex}
							class:blue={currentPlayer === 0 && idx === activeIndex}
							class:red={currentPlayer === 1 && idx === activeIndex}
							aria-label="Select protocol {idx + 1}"
							onclick={() => selectCard(idx)}
						></button>
					{/each}
				</div>
			</div>

			<!-- Confirm / status footer section -->
			<div class="action-section">
				{#if currentProtocol}
					<button
						class="confirm-btn cta-btn"
						class:confirming
						class:amber-theme={bothSelected}
						onclick={handleConfirm}
					>
						{#if confirming}
							<span class="confirm-text">CONFIRMING...</span>
						{:else if bothSelected}
							<span class="confirm-text">DEPLOY FORCES</span>
							<span class="confirm-sub">BOTH PROTOCOLS ENGAGED — COMMENCE SETUP PHASE</span>
						{:else}
							<span class="confirm-text">CONFIRM PROTOCOL</span>
							<span class="confirm-sub"
								>{currentPlayer === 0 ? 'IRON FLEET (P2)' : 'PACIFIC FLEET (P1)'} WILL SELECT NEXT</span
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
						<span class="awaiting-text">SELECT A STRATEGIC PROTOCOL TO CONTINUE</span>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.overlay-backdrop {
		position: fixed;
		inset: 0;
		z-index: 100;
		background: rgba(8, 9, 11, 0.94);
		backdrop-filter: blur(14px);
		display: flex;
		align-items: center;
		justify-content: center;
		animation: fadeIn 0.25s ease-out;
		overflow: hidden;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	.overlay-panel {
		width: 100%;
		max-width: 1400px;
		height: 100vh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 16px 24px 20px;
		box-sizing: border-box;
	}

	/* Header */
	.overlay-header {
		text-align: center;
		padding: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		flex-shrink: 0;
	}

	.brand-shield {
		width: 30px;
		height: 30px;
		margin-bottom: 2px;
		filter: drop-shadow(0 0 10px rgba(62, 230, 255, 0.6));
	}
	.brand-shield svg {
		width: 100%;
		height: 100%;
	}

	.overlay-title {
		font-family: var(--f-display);
		font-size: 26px;
		letter-spacing: 3px;
		color: var(--ink);
		text-shadow: 0 0 24px rgba(62, 230, 255, 0.5);
		margin: 0;
		line-height: 1;
	}

	.overlay-subtitle {
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--cyan);
		margin: 4px 0 0;
		text-transform: uppercase;
	}

	/* Player indicator */
	.player-indicator {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		margin-top: 4px;
	}

	.indicator-dot {
		width: 7px;
		height: 7px;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		animation: pulse 1.5s ease-in-out infinite;
	}

	.indicator-dot.blue {
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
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
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 1px;
	}

	.indicator-faction.blue {
		color: var(--cyan);
		text-shadow: 0 0 10px rgba(62, 230, 255, 0.5);
	}

	.indicator-faction.red {
		color: var(--red);
		text-shadow: 0 0 10px rgba(255, 70, 85, 0.5);
	}

	.indicator-label {
		font-family: var(--f-mono);
		font-size: 9.5px;
		letter-spacing: 1.5px;
		color: var(--ink-dim);
		text-transform: uppercase;
	}

	/* ── 3-Card Coverflow Arena ── */
	.deck-arena {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		flex: 1;
		min-height: 500px;
		gap: 20px;
	}

	.nav-arrow {
		flex: none;
		width: 44px;
		height: 90px;
		font-size: 32px;
		line-height: 1;
		display: grid;
		place-items: center;
		padding: 0;
		cursor: pointer;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		transition: all 0.18s;
		z-index: 20;
	}

	.nav-arrow:hover {
		color: var(--cyan);
		border-color: var(--cyan);
		box-shadow: 0 0 20px rgba(62, 230, 255, 0.4);
		transform: scale(1.05);
	}

	.carousel-stage {
		position: relative;
		width: 100%;
		max-width: 1000px;
		height: 500px;
		display: flex;
		align-items: center;
		justify-content: center;
		perspective: 1200px;
	}

	.card-wrap {
		position: absolute;
		width: 280px;
		height: 480px;
		top: 50%;
		left: 50%;
		margin-top: -240px;
		margin-left: -140px;
		display: flex;
		cursor: pointer;
		border: none;
		padding: 0;
		background: none;
		font: inherit;
		color: inherit;
		text-align: inherit;
		appearance: none;
		transition:
			transform 0.35s cubic-bezier(0.2, 0.9, 0.3, 1),
			opacity 0.35s ease,
			filter 0.35s ease;
		box-sizing: border-box;
		will-change: transform, opacity;
	}

	.card-wrap :global(.proto-card) {
		pointer-events: none;
		width: 100%;
		height: 100%;
	}

	/* Center Focused Card */
	.card-wrap.pos-0 {
		transform: translate3d(0, 0, 0) scale(1.06);
		z-index: 10;
		opacity: 1;
		filter: drop-shadow(0 20px 48px rgba(0, 0, 0, 0.95));
		pointer-events: auto;
	}

	.card-wrap.pos-0 :global(.proto-card) {
		border-color: var(--cyan);
		box-shadow:
			0 0 32px rgba(62, 230, 255, 0.35),
			inset 0 0 0 1px var(--cyan);
	}

	.card-wrap.pos-0.red-turn :global(.proto-card) {
		border-color: var(--red);
		box-shadow:
			0 0 32px rgba(255, 70, 85, 0.35),
			inset 0 0 0 1px var(--red);
	}

	/* Left (Previous) Card */
	.card-wrap.pos-prev {
		transform: translate3d(-310px, 0, -60px) scale(0.85);
		z-index: 5;
		opacity: 0.42;
		filter: brightness(0.65) blur(0.4px);
		pointer-events: auto;
	}

	.card-wrap.pos-prev:hover {
		opacity: 0.7;
		filter: brightness(0.85);
		transform: translate3d(-310px, 0, -40px) scale(0.88);
	}

	/* Right (Next) Card */
	.card-wrap.pos-next {
		transform: translate3d(310px, 0, -60px) scale(0.85);
		z-index: 5;
		opacity: 0.42;
		filter: brightness(0.65) blur(0.4px);
		pointer-events: auto;
	}

	.card-wrap.pos-next:hover {
		opacity: 0.7;
		filter: brightness(0.85);
		transform: translate3d(310px, 0, -40px) scale(0.88);
	}

	/* Hidden Cards */
	.card-wrap.pos-hidden-left {
		transform: translate3d(-520px, 0, -120px) scale(0.68);
		z-index: 1;
		opacity: 0;
		pointer-events: none;
	}

	.card-wrap.pos-hidden-right {
		transform: translate3d(520px, 0, -120px) scale(0.68);
		z-index: 1;
		opacity: 0;
		pointer-events: none;
	}

	/* Selection glow border */
	.selection-glow {
		position: absolute;
		inset: -2px;
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
		border: 2px solid var(--glow-color);
		pointer-events: none;
		z-index: 10;
		animation: glowPulse 2.5s ease-in-out infinite;
	}

	.selection-glow.blue-glow {
		--glow-color: var(--cyan);
		box-shadow:
			0 0 18px rgba(62, 230, 255, 0.5),
			0 0 36px rgba(62, 230, 255, 0.2);
	}

	.selection-glow.red-glow {
		--glow-color: var(--red);
		box-shadow:
			0 0 18px rgba(255, 70, 85, 0.5),
			0 0 36px rgba(255, 70, 85, 0.2);
	}

	@keyframes glowPulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.75;
		}
	}

	/* Selection badge */
	.selection-badge {
		position: absolute;
		top: 10px;
		right: 10px;
		display: flex;
		align-items: center;
		gap: 5px;
		font-family: var(--f-head);
		font-size: 9.5px;
		font-weight: 700;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		padding: 3px 10px;
		z-index: 11;
		animation: badgeSlideIn 0.25s ease-out;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.selection-badge.blue-badge {
		background: rgba(62, 230, 255, 0.22);
		border: 1px solid var(--cyan);
		color: var(--cyan);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.5);
	}

	.selection-badge.red-badge {
		background: rgba(255, 70, 85, 0.22);
		border: 1px solid var(--red);
		color: var(--red);
		box-shadow: 0 0 14px rgba(255, 70, 85, 0.5);
	}

	@keyframes badgeSlideIn {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* ── Deck Pips & Controls ── */
	.deck-controls {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
		margin: 4px 0;
	}

	.deck-counter {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 2px;
		color: var(--ink-dim);
	}

	.deck-pips {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.deck-pip {
		width: 7px;
		height: 7px;
		padding: 0;
		margin: 0;
		background: var(--line-strong);
		border: none;
		cursor: pointer;
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
		transition: all 0.15s ease;
	}

	.deck-pip:hover {
		background: var(--ink-dim);
	}

	.deck-pip.active {
		width: 18px;
		background: var(--ink);
	}

	.deck-pip.active.blue {
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.deck-pip.active.red {
		background: var(--red);
		box-shadow: 0 0 8px var(--red);
	}

	/* Action section */
	.action-section {
		padding: 4px 0 0;
		flex-shrink: 0;
	}

	.confirm-btn {
		width: 100%;
		padding: 14px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		border-radius: 2px;
	}

	.confirm-btn.amber-theme {
		background: linear-gradient(100deg, var(--amber), #e69d15);
		box-shadow: 0 6px 24px -6px rgba(255, 176, 32, 0.6);
	}

	.confirm-text {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 2.5px;
	}

	.confirm-sub {
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		opacity: 0.85;
	}

	.confirm-btn.confirming {
		opacity: 0.8;
		cursor: wait;
	}

	.awaiting-box {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		padding: 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.awaiting-dots {
		display: flex;
		gap: 4px;
	}

	.dot {
		width: 5px;
		height: 5px;
		background: var(--cyan);
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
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
		100% {
			opacity: 0.3;
		}
		50% {
			opacity: 1;
		}
	}

	.awaiting-text {
		font-family: var(--f-mono);
		font-size: 10px;
		letter-spacing: 2px;
		color: var(--ink-faint);
		text-transform: uppercase;
	}
</style>
