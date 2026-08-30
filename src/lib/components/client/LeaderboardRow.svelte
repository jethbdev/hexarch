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

<div class="lb-row clip-sm" class:you>
	<span class="lb-num" class:you-num={you}>#{rank}</span>
	<span class="lb-name">{name}</span>
	<span class="lb-wins">{wins}W</span>
	<span class="lb-rate">{rate}</span>
	<span class="lb-pts">{formatInt(pts)} RR</span>
</div>

<style>
	.lb-row {
		display: flex;
		align-items: center;
		padding: 9px 14px;
		border: 1px solid var(--line);
		margin-bottom: 4px;
		background: var(--panel);
		transition: all 0.14s;
		position: relative;
		cursor: pointer;
	}

	.lb-row:hover {
		border-color: var(--cyan);
		background: var(--panel-2);
		transform: translateX(2px);
	}

	.lb-row.you {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.08);
	}

	.lb-row.you::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 3px;
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.lb-num {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		width: 48px;
		flex-shrink: 0;
	}

	.lb-num.you-num {
		color: var(--cyan);
	}

	.lb-name {
		flex: 1;
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
	}

	.lb-wins {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--ink-dim);
		width: 55px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-rate {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--green);
		width: 55px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-pts {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--amber);
		width: 90px;
		text-align: right;
		flex-shrink: 0;
		font-weight: 700;
	}
</style>

