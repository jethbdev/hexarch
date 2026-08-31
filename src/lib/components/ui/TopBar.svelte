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
		background: #121824;
		border: 1px solid #28364a;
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
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #64748b;
		text-transform: uppercase;
	}

	.val {
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		font-size: 14px;
		margin-top: 1px;
		letter-spacing: 0.04em;
		color: #cbd5e1;
	}

	.cyan-text {
		color: #38bdf8;
		text-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
	}

	.red-text {
		color: #ef4444;
		text-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
	}

	.apts {
		display: flex;
		gap: 4px;
		margin-top: 2px;
	}

	.apdot {
		width: 16px;
		height: 6px;
		background: rgba(255, 255, 255, 0.1);
		clip-path: polygon(3px 0, 100% 0, calc(100% - 3px) 100%, 0 100%);
		transition: all 0.2s ease;
	}

	.apdot.on {
		background: #38bdf8;
		box-shadow: 0 0 8px rgba(56, 189, 248, 0.6);
	}

	.apdot.on.red {
		background: rgba(239, 68, 68, 0.15);
	}

	.apdot.on.red.on {
		background: #ef4444;
		box-shadow: 0 0 8px rgba(239, 68, 68, 0.6);
	}

	.rnd-center {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.rnd-center .n {
		font-family: var(--f-hud);
		font-size: 32px;
		font-weight: 900;
		font-style: italic;
		line-height: 0.9;
		letter-spacing: 0.06em;
		color: #ffffff;
		transform: skewX(-6deg);
		text-shadow: 0 0 20px rgba(245, 197, 24, 0.35);
	}

	.rnd-center .badge {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.1em;
		color: #94a3b8;
		margin: 3px 0;
		text-transform: uppercase;
	}

	.rnd-center .timer {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: var(--rivals-gold);
		text-shadow: 0 0 14px rgba(245, 197, 24, 0.5);
		line-height: 1;
	}
</style>

