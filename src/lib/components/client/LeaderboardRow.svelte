<script lang="ts">
	import { formatInt } from '$lib/format';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';

	interface Props {
		rank: number;
		name: string;
		wins: number;
		rate: string;
		pts: number;
		tier?: string;
		you?: boolean;
	}

	let { rank, name, wins, rate, pts, tier = 'Ensign', you = false }: Props = $props();
</script>

<div class="lb-row clip-sm" class:you>
	<div class="lb-rank-col">
		<span class="lb-num" class:you-num={you}>#{rank}</span>
	</div>
	<div class="lb-player-col">
		<RankIcon rank={tier} size="xs" />
		<span class="lb-name">{name}</span>
		{#if you}
			<span class="you-badge">YOU</span>
		{/if}
	</div>

	<span class="lb-wins">{wins}W</span>
	<span class="lb-rate">{rate}</span>
	<span class="lb-pts">{formatInt(pts)} <i class="rr-tag">RR</i></span>
</div>


<style>
	.lb-row {
		display: flex;
		align-items: center;
		padding: 10px 16px;
		border: 1px solid var(--line);
		margin-bottom: 4px;
		background: var(--panel);
		transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.lb-row:hover {
		border-color: var(--cyan);
		background: var(--panel-2);
		transform: translateX(3px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
	}

	.lb-row.you {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.08);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.2);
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

	.lb-rank-col {
		width: 50px;
		flex-shrink: 0;
	}

	.lb-num {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.lb-num.you-num {
		color: var(--cyan);
		text-shadow: 0 0 8px var(--cyan);
	}

	.lb-player-col {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 8px;
		min-width: 0;
	}

	.lb-name {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.you-badge {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
		padding: 1px 5px;
		background: var(--cyan);
		color: #04080c;
		border-radius: 1px;
	}

	.lb-wins {
		font-family: var(--f-mono);
		font-size: 10.5px;
		color: var(--ink-dim);
		width: 60px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-rate {
		font-family: var(--f-mono);
		font-size: 10.5px;
		color: var(--green);
		width: 60px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-pts {
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--amber);
		width: 95px;
		text-align: right;
		flex-shrink: 0;
		font-weight: 700;
	}

	.rr-tag {
		font-style: normal;
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}
</style>


