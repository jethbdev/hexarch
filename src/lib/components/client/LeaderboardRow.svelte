<script lang="ts">
	import { formatInt } from '$lib/format';

	interface Props {
		rank: number;
		name: string;
		wins: number;
		rate: string;
		pts: number;
		you?: boolean;
	}

	let { rank, name, wins, rate, pts, you = false }: Props = $props();
</script>

<div class="lb-row" class:you>
	<span class="lb-num" class:you-num={you}>#{rank}</span>
	<span class="lb-name">{name}</span>
	<span class="lb-wins">{wins}W</span>
	<span class="lb-rate">{rate}</span>
	<span class="lb-pts">{formatInt(pts)}</span>
</div>

<style>
	.lb-row {
		display: flex;
		align-items: center;
		padding: 10px 14px;
		border: 1px solid rgba(59, 130, 246, 0.07);
		border-radius: 3px;
		margin-bottom: 3px;
		background: linear-gradient(90deg, rgba(59, 130, 246, 0.03), transparent);
		transition: all 0.12s;
		position: relative;
		cursor: pointer;
	}

	.lb-row:hover {
		border-color: rgba(59, 130, 246, 0.18);
		background: rgba(59, 130, 246, 0.05);
	}

	.lb-row.you {
		border-color: rgba(59, 130, 246, 0.28);
		background: linear-gradient(90deg, rgba(59, 130, 246, 0.09), rgba(59, 130, 246, 0.02));
	}

	.lb-row.you::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 2px;
		background: var(--primary);
		box-shadow: 0 0 6px var(--primary);
		border-radius: 0 2px 2px 0;
	}

	.lb-num {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		color: var(--text-muted);
		width: 46px;
		flex-shrink: 0;
	}

	.lb-num.you-num {
		color: var(--primary);
	}

	.lb-name {
		flex: 1;
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.06em;
	}

	.lb-wins {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-muted);
		width: 55px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-rate {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--green);
		width: 50px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-pts {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--primary);
		width: 90px;
		text-align: right;
		flex-shrink: 0;
		font-weight: 600;
	}
</style>
