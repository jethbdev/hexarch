<script lang="ts">
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { PROTOCOLS } from '$lib/data/protocols';
	import { Clock, Pause, Play, Shield, Swords, Zap, Flag, Settings, Volume2, RotateCcw } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		roundSeconds?: number;
		onConcede?: () => void;
		onSettings?: () => void;
	}


	let { roundSeconds = 45, onConcede, onSettings }: Props = $props();

	const gs = getState();
	const curPlayer = $derived(gs.turn.currentPlayer);
	const phase = $derived(gs.turn.phase);
	const round = $derived(gs.turn.round);
	const isTimerPaused = $derived(gs.debug.timerPaused ?? true);



	const p1ProtocolId = $derived(gs.players[0]?.protocol ?? 'blitz');
	const p2ProtocolId = $derived(gs.players[1]?.protocol ?? 'rapid_response');

	const p1Commander = $derived(PROTOCOLS.find((p) => p.id === p1ProtocolId) ?? PROTOCOLS[0]);
	const p2Commander = $derived(PROTOCOLS.find((p) => p.id === p2ProtocolId) ?? PROTOCOLS[1]);

	const p1Units = $derived(gs.units.filter((u) => u.playerId === 0));
	const p2Units = $derived(gs.units.filter((u) => u.playerId === 1));

	const p1TotalHp = $derived(p1Units.reduce((acc, u) => acc + u.hp, 0));
	const p1MaxHp = $derived(p1Units.reduce((acc, u) => acc + u.maxHp, 0) || 1000);
	const p1HpPct = $derived(Math.max(0, Math.min(100, (p1TotalHp / p1MaxHp) * 100)));

	const p2TotalHp = $derived(p2Units.reduce((acc, u) => acc + u.hp, 0));
	const p2MaxHp = $derived(p2Units.reduce((acc, u) => acc + u.maxHp, 0) || 1000);
	const p2HpPct = $derived(Math.max(0, Math.min(100, (p2TotalHp / p2MaxHp) * 100)));

	const isP1Turn = $derived(curPlayer === 0);
	const isP2Turn = $derived(curPlayer === 1);

	function formatPhase(p: string): string {
		switch (p) {
			case 'setup':
				return 'DEPLOYMENT PHASE';
			case 'battle':
				return 'TACTICAL ENGAGEMENT';
			case 'end':
				return 'MISSION CONCLUDED';
			default:
				return p.toUpperCase();
		}
	}
</script>

<header class="top-hud-bar" role="region" aria-label="Battle Telemetry Top Bar">
	<!-- P1 (Friendly Commander) Status -->
	<button
		type="button"
		class="pilot-badge p1-side"
		class:active-turn={isP1Turn}
		class:highlighted-base={gs.debug.highlightedBase === 'p1' || gs.debug.highlightedBase === 'both'}
		onclick={() => {
			setState((s) => {
				s.ui.perspectivePlayer = 0;
				s.debug.highlightedBase = s.debug.highlightedBase === 'p1' ? null : 'p1';
			});
		}}
		title="Click to select Player 1 (Aegis Alliance) perspective & highlight base"
	>
		<div class="avatar-box p1-avatar">
			<span class="avatar-tag">P1</span>
		</div>
		<div class="pilot-info">
			<div class="pilot-header">
				<span class="pilot-name">CDR. {p1Commander.commanderName.toUpperCase()}</span>
				<span class="doctrine-pill p1-pill">{p1Commander.heroModifier}</span>
			</div>
			<div class="hp-track-wrap">
				<div class="hp-track">
					<div class="hp-fill p1-fill" style="width: {p1HpPct}%;"></div>
				</div>
				<span class="hp-text">{p1TotalHp} / {p1MaxHp} HP</span>
			</div>
			<div class="unit-count-row">
				<span class="fleet-tag">AEGIS ALLIANCE</span>
				<span class="unit-count">{p1Units.length} UNITS ACTIVE</span>
			</div>
		</div>
	</button>

	<!-- Center Mission Dossier & Timer -->
	<div class="center-dossier">
		<div class="sector-tag">
			<span class="dot-pulse"></span>
			<span>SPACE HUB // SECTOR-07</span>
			<span class="dot-pulse"></span>
		</div>

		<div class="round-timer-row">
			<div class="round-pill">
				<span class="r-label">RND</span>
				<span class="r-val">{String(round).padStart(2, '0')}</span>
			</div>

			<div class="phase-badge" class:setup-phase={phase === 'setup'}>
				{formatPhase(phase)}
			</div>

			<button
				type="button"
				class="timer-box"
				class:danger-time={roundSeconds <= 10 && !isTimerPaused}
				class:paused-time={isTimerPaused}
				onclick={() => {
					setState((s) => {
						s.debug.timerPaused = !s.debug.timerPaused;
					});
				}}
				title={isTimerPaused ? 'Click to Resume Timer' : 'Click to Pause Timer'}
			>
				{#if isTimerPaused}
					<Pause class="w-3.5 h-3.5 text-[#facc15]" />
					<span class="time-val paused-text">PAUSED</span>
				{:else}
					<Clock class="w-3.5 h-3.5 {roundSeconds <= 10 ? 'animate-spin text-rose-400' : 'text-[#4dd9ff]'}" />
					<span class="time-val">{roundSeconds}S</span>
				{/if}
			</button>

		</div>
	</div>

	<!-- P2 (Hostile Commander) Status -->
	<button
		type="button"
		class="pilot-badge p2-side"
		class:active-turn={isP2Turn}
		class:highlighted-base={gs.debug.highlightedBase === 'p2' || gs.debug.highlightedBase === 'both'}
		onclick={() => {
			setState((s) => {
				s.ui.perspectivePlayer = 1;
				s.debug.highlightedBase = s.debug.highlightedBase === 'p2' ? null : 'p2';
			});
		}}
		title="Click to select Player 2 (Void Dominion) perspective & mirror the map"
	>
		<div class="pilot-info text-right">
			<div class="pilot-header justify-end">
				<span class="doctrine-pill p2-pill">{p2Commander.heroModifier}</span>
				<span class="pilot-name">CDR. {p2Commander.commanderName.toUpperCase()}</span>
			</div>
			<div class="hp-track-wrap justify-end">
				<span class="hp-text">{p2TotalHp} / {p2MaxHp} HP</span>
				<div class="hp-track">
					<div class="hp-fill p2-fill" style="width: {p2HpPct}%;"></div>
				</div>
			</div>
			<div class="unit-count-row justify-end">
				<span class="unit-count">{p2Units.length} UNITS ACTIVE</span>
				<span class="fleet-tag p2-tag">VOID DOMINION</span>
			</div>
		</div>
		<div class="avatar-box p2-avatar">
			<span class="avatar-tag p2-tag">OPP</span>
		</div>
	</button>


	<!-- Top Right Action Utilities -->
	<div class="utility-actions">
		{#if onSettings}
			<button type="button" class="util-btn" onclick={onSettings} title="Settings">
				<Settings class="w-3.5 h-3.5" />
			</button>
		{/if}
		{#if onConcede}
			<button type="button" class="util-btn concede-btn" onclick={onConcede} title="Surrender Match">
				<Flag class="w-3.5 h-3.5" />
			</button>
		{/if}
	</div>
</header>

<style>
	.top-hud-bar {
		position: absolute;
		top: 12px;
		left: 16px;
		right: 16px;
		z-index: 30;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 18px;
		background: rgba(10, 16, 26, 0.88);
		border: 1px solid rgba(56, 189, 248, 0.35);
		clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px);
		backdrop-filter: blur(16px);
		box-shadow: 0 12px 36px rgba(0, 0, 0, 0.75), inset 0 0 20px rgba(56, 189, 248, 0.08);
		pointer-events: auto;
		user-select: none;
	}

	.pilot-badge {
		display: flex;
		align-items: center;
		gap: 12px;
		background: transparent;
		border: none;
		padding: 4px 8px;
		border-radius: 4px;
		cursor: pointer;
		transition: all 0.25s ease;
	}

	.pilot-badge:hover {
		background: rgba(255, 255, 255, 0.05);
	}

	.pilot-badge.highlighted-base {
		background: rgba(56, 189, 248, 0.15);
		box-shadow: 0 0 16px rgba(56, 189, 248, 0.4);
	}

	.p2-side.highlighted-base {
		background: rgba(244, 63, 94, 0.15);
		box-shadow: 0 0 16px rgba(244, 63, 94, 0.4);
	}

	.pilot-badge.active-turn {
		filter: drop-shadow(0 0 12px rgba(77, 217, 255, 0.4));
	}

	.p2-side.active-turn {
		filter: drop-shadow(0 0 12px rgba(244, 63, 94, 0.4));
	}


	.avatar-box {
		width: 44px;
		height: 44px;
		background: #111a28;
		border: 2px solid #38bdf8;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 14px rgba(56, 189, 248, 0.3);
	}

	.p2-avatar {
		border-color: #f43f5e;
		box-shadow: 0 0 14px rgba(244, 63, 94, 0.3);
	}

	.avatar-tag {
		font-family: 'Chakra Petch', sans-serif;
		font-weight: 900;
		font-size: 13px;
		color: #38bdf8;
		letter-spacing: 0.05em;
	}

	.avatar-tag.p2-tag {
		color: #f43f5e;
	}

	.pilot-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.pilot-header {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.pilot-name {
		font-family: 'Chakra Petch', sans-serif;
		font-weight: 900;
		font-size: 14px;
		color: #ffffff;
		letter-spacing: 0.06em;
	}

	.doctrine-pill {
		font-family: 'Rajdhani', monospace;
		font-weight: 800;
		font-size: 10px;
		padding: 1px 6px;
		border-radius: 3px;
		letter-spacing: 0.04em;
	}

	.p1-pill {
		background: rgba(56, 189, 248, 0.15);
		border: 1px solid rgba(56, 189, 248, 0.4);
		color: #38bdf8;
	}

	.p2-pill {
		background: rgba(244, 63, 94, 0.15);
		border: 1px solid rgba(244, 63, 94, 0.4);
		color: #f43f5e;
	}

	.hp-track-wrap {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.hp-track {
		width: 150px;
		height: 6px;
		background: rgba(20, 30, 48, 0.85);
		border: 1px solid rgba(56, 189, 248, 0.25);
		border-radius: 3px;
		overflow: hidden;
	}

	.hp-fill {
		height: 100%;
		transition: width 0.3s ease;
	}

	.p1-fill {
		background: linear-gradient(90deg, #0284c7, #38bdf8);
		box-shadow: 0 0 8px #38bdf8;
	}

	.p2-fill {
		background: linear-gradient(90deg, #f97316, #ef4444);
		box-shadow: 0 0 8px #ef4444;
	}

	.hp-text {
		font-family: 'Rajdhani', monospace;
		font-size: 11px;
		font-weight: 700;
		color: #94a3b8;
	}

	.unit-count-row {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 700;
		color: #64748b;
	}

	.fleet-tag {
		color: #38bdf8;
	}

	.fleet-tag.p2-tag {
		color: #f43f5e;
	}

	/* Center Dossier */
	.center-dossier {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
	}

	.sector-tag {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		color: #4dd9ff;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.dot-pulse {
		width: 5px;
		height: 5px;
		background: #4dd9ff;
		border-radius: 50%;
		box-shadow: 0 0 6px #4dd9ff;
		animation: pulse 1.5s infinite;
	}

	@keyframes pulse {
		0%, 100% { opacity: 0.3; transform: scale(0.8); }
		50% { opacity: 1; transform: scale(1.2); }
	}

	.round-timer-row {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.round-pill {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 3px 8px;
		background: #111a28;
		border: 1px solid #28364a;
		border-radius: 4px;
		font-family: 'Chakra Petch', sans-serif;
	}

	.r-label {
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
	}

	.r-val {
		font-size: 13px;
		font-weight: 900;
		color: #ffffff;
	}

	.phase-badge {
		padding: 3px 10px;
		background: rgba(77, 217, 255, 0.12);
		border: 1px solid rgba(77, 217, 255, 0.4);
		color: #4dd9ff;
		font-family: 'Chakra Petch', sans-serif;
		font-weight: 800;
		font-size: 11px;
		letter-spacing: 0.08em;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.phase-badge.setup-phase {
		background: rgba(250, 204, 21, 0.12);
		border-color: rgba(250, 204, 21, 0.5);
		color: #facc15;
	}

	.timer-box {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 3px 8px;
		background: #111a28;
		border: 1px solid rgba(56, 189, 248, 0.35);
		border-radius: 4px;
		font-family: 'Rajdhani', monospace;
		font-weight: 800;
		font-size: 12px;
		color: #ffffff;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.timer-box:hover {
		background: #1a273b;
		border-color: #38bdf8;
	}

	.timer-box.danger-time {
		border-color: #ef4444;
		color: #ef4444;
		box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);
	}

	.timer-box.paused-time {
		border-color: #facc15;
		background: rgba(250, 204, 21, 0.12);
		box-shadow: 0 0 10px rgba(250, 204, 21, 0.3);
	}

	.paused-text {
		color: #facc15;
		letter-spacing: 0.08em;
	}


	/* Utility Buttons */
	.utility-actions {
		position: absolute;
		top: 10px;
		right: 10px;
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.util-btn {
		width: 26px;
		height: 26px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(17, 26, 40, 0.85);
		border: 1px solid rgba(56, 189, 248, 0.25);
		border-radius: 4px;
		color: #94a3b8;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.util-btn:hover {
		background: rgba(56, 189, 248, 0.2);
		border-color: #38bdf8;
		color: #ffffff;
	}

	.concede-btn:hover {
		background: rgba(244, 63, 94, 0.25);
		border-color: #f43f5e;
		color: #f43f5e;
	}
</style>
