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
		padding: 8px 0;
		border-bottom: 1px solid #28364a;
	}

	.match-row:last-child {
		border-bottom: none;
	}

	.match-result {
		width: 44px;
		height: 22px;
		display: grid;
		place-items: center;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		flex-shrink: 0;
		transform: skewX(-6deg);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		background: #090d14;
		border: 1px solid #28364a;
		color: #94a3b8;
	}

	.match-result.w {
		background: rgba(16, 185, 129, 0.15);
		border: 1px solid rgba(16, 185, 129, 0.4);
		color: #10b981;
	}

	.match-result.l {
		background: rgba(239, 68, 68, 0.15);
		border: 1px solid rgba(239, 68, 68, 0.4);
		color: #ef4444;
	}

	.match-info {
		flex: 1;
		min-width: 0;
	}

	.match-map {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		line-height: 1.1;
		color: #ffffff;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		transform: skewX(-4deg);
	}

	.match-opp {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		margin-top: 1px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.match-rr {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		text-align: right;
		flex-shrink: 0;
	}

	.match-rr.pos {
		color: #10b981;
	}

	.match-rr.neg {
		color: #ef4444;
	}

	.match-time {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		flex-shrink: 0;
		text-align: right;
		min-width: 36px;
	}
</style>

