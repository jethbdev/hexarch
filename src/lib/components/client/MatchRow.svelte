<script lang="ts">
	interface Props {
		result: 'W' | 'L' | 'DRAW' | string;
		map: string;
		opponent: string;
		turns: number;
		rr: number;
		time: string;
	}

	let { result, map, opponent, turns, rr, time }: Props = $props();

	const rrDisplay = $derived(rr > 0 ? `+${rr}` : `${rr}`);
	const isWin = $derived(result === 'W' || result === 'WIN');
	const isLoss = $derived(result === 'L' || result === 'LOSS');
</script>

<div class="match-row">
	<div class="match-result" class:w={isWin} class:l={isLoss}>
		{isWin ? 'WIN' : isLoss ? 'LOSS' : 'DRAW'}
	</div>
	<div class="match-info">
		<div class="match-map">{map.toUpperCase()}</div>
		<div class="match-opp">{opponent} · {turns} TURNS</div>
	</div>
	<div class="match-rr" class:pos={rr >= 0} class:neg={rr < 0}>{rrDisplay} RR</div>
	<div class="match-time">{time}</div>
</div>

<style>
	.match-row {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 7px 0;
		border-bottom: 1px solid var(--line);
	}

	.match-row:last-child {
		border-bottom: none;
	}

	.match-result {
		width: 38px;
		height: 20px;
		display: grid;
		place-items: center;
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		letter-spacing: 0.5px;
		flex-shrink: 0;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		background: var(--panel-2);
		border: 1px solid var(--line);
		color: var(--ink-dim);
	}

	.match-result.w {
		background: rgba(62, 255, 163, 0.12);
		border: 1px solid rgba(62, 255, 163, 0.35);
		color: var(--green);
	}

	.match-result.l {
		background: rgba(255, 70, 85, 0.12);
		border: 1px solid rgba(255, 70, 85, 0.35);
		color: var(--red);
	}

	.match-info {
		flex: 1;
		min-width: 0;
	}

	.match-map {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		line-height: 1.1;
		color: var(--ink);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.match-opp {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		margin-top: 1px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.match-rr {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 600;
		text-align: right;
		flex-shrink: 0;
	}

	.match-rr.pos {
		color: var(--green);
	}

	.match-rr.neg {
		color: var(--red);
	}

	.match-time {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		flex-shrink: 0;
		text-align: right;
		min-width: 36px;
	}
</style>

