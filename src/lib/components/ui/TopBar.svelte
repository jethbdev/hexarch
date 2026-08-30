<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';

	const gs = getState();

	const round = $derived(gs.turn.round);
	const phase = $derived(gs.turn.phase.replace(/_/g, ' ').toUpperCase());
	const curPlayer = $derived(gs.turn.currentPlayer);
	const ap = $derived(gs.turn.ap);
	const maxAp = 2;

	const blueActive = $derived(curPlayer === 0);
	const redActive = $derived(curPlayer === 1);
</script>

<div class="top panel clip">
	<!-- P1 AP Block -->
	<div class="side">
		<div>
			<div class="lbl">7TH FLEET</div>
			<div class="val" style="font-size: 11px; color: var(--ink-dim);">Pacific Theater</div>
		</div>
		<div>
			<div class="lbl">ACTION PTS</div>
			<div style="display: flex; align-items: center; gap: 8px;">
				<span class="val" class:cyan-text={blueActive}>{blueActive ? ap : 0}/{maxAp}</span>
				<div class="apts">
					{#each Array(maxAp) as _, i}
						<span class="apdot" class:on={blueActive && i < ap}></span>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<!-- Center Turn / Timer Block -->
	<div class="rnd-center">
		<div class="n">RND {String(round).padStart(2, '0')}</div>
		<div class="badge">◆ {phase} ◆</div>
		<div class="timer">00:30</div>
	</div>

	<!-- P2 AP Block -->
	<div class="side right">
		<div style="text-align: right;">
			<div class="lbl">ACTION PTS</div>
			<div style="display: flex; align-items: center; justify-content: flex-end; gap: 8px;">
				<div class="apts" style="justify-content: flex-end;">
					{#each Array(maxAp) as _, i}
						<span class="apdot on red" class:on={redActive && i < ap}></span>
					{/each}
				</div>
				<span class="val" class:red-text={redActive}>{redActive ? ap : 0}/{maxAp}</span>
			</div>
		</div>
		<div style="text-align: right;">
			<div class="lbl">HOSTILE</div>
			<div class="val" style="color: var(--red);">Northern Command</div>
		</div>
	</div>
</div>

<style>
	.top {
		grid-area: top;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 24px;
		overflow: hidden;
	}

	.side {
		display: flex;
		align-items: center;
		gap: 20px;
	}

	.side.right {
		justify-content: flex-end;
	}

	.lbl {
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--ink-faint);
		text-transform: uppercase;
	}

	.val {
		font-family: var(--f-head);
		font-weight: 600;
		font-size: 12.5px;
		margin-top: 2px;
		letter-spacing: 0.5px;
	}

	.cyan-text {
		color: var(--cyan);
		text-shadow: 0 0 8px rgba(62, 230, 255, 0.5);
	}

	.red-text {
		color: var(--red);
		text-shadow: 0 0 8px rgba(255, 70, 85, 0.5);
	}

	.apts {
		display: flex;
		gap: 4px;
		margin-top: 2px;
	}

	.apdot {
		width: 15px;
		height: 5px;
		background: rgba(255, 255, 255, 0.08);
		clip-path: polygon(3px 0, 100% 0, 100% 100%, 0 100%);
		transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
	}

	.apdot.on {
		background: var(--cyan);
		box-shadow: 0 0 6px rgba(62, 230, 255, 0.55);
	}

	.apdot.on.red {
		background: rgba(255, 70, 85, 0.15);
	}

	.apdot.on.red.on {
		background: var(--red);
		box-shadow: 0 0 6px rgba(255, 70, 85, 0.55);
	}

	.rnd-center {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.rnd-center .n {
		font-family: var(--f-display);
		font-size: 34px;
		line-height: 0.85;
		letter-spacing: 3px;
		color: var(--ink);
		text-shadow: 0 0 20px rgba(62, 230, 255, 0.25);
	}

	.rnd-center .badge {
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 3px;
		color: var(--ink-faint);
		margin: 4px 0;
		text-transform: uppercase;
	}

	.rnd-center .timer {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1px;
		color: var(--amber);
		text-shadow: 0 0 14px rgba(255, 176, 32, 0.5);
		animation: accentPulse 1s ease-in-out infinite;
		line-height: 1;
	}
</style>

