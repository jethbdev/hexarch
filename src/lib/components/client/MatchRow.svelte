<script lang="ts">
	interface Props {
		result: 'W' | 'L';
		map: string;
		opponent: string;
		turns: number;
		rr: number;
		time: string;
	}

	let { result, map, opponent, turns, rr, time }: Props = $props();

	const rrDisplay = $derived(rr > 0 ? `+${rr}` : `${rr}`);
</script>

<div class="match-row">
	<div class="match-result" class:w={result === 'W'} class:l={result === 'L'}>
		{result}
	</div>
	<div class="match-info">
		<div class="match-map">{map}</div>
		<div class="match-opp">{opponent} · {turns} turns</div>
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
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
	}

	.match-row:last-child {
		border-bottom: none;
	}

	.match-result {
		width: 28px;
		height: 20px;
		border-radius: 2px;
		display: grid;
		place-items: center;
		font-family: var(--font-title);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.08em;
		flex-shrink: 0;
	}

	.match-result.w {
		background: rgba(34, 238, 136, 0.12);
		border: 1px solid rgba(34, 238, 136, 0.25);
		color: var(--green);
	}

	.match-result.l {
		background: rgba(255, 51, 85, 0.1);
		border: 1px solid rgba(255, 51, 85, 0.2);
		color: var(--red);
	}

	.match-info {
		flex: 1;
		min-width: 0;
	}

	.match-map {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.06em;
		line-height: 1;
		color: var(--text);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.match-opp {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 1px;
		letter-spacing: 0.04em;
	}

	.match-rr {
		font-family: var(--font-mono);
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
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		flex-shrink: 0;
		text-align: right;
		min-width: 36px;
	}
</style>
