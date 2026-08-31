<script lang="ts">
	import { formatInt } from '$lib/format';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';
	import { getRankTierByRR } from '$lib/data/ranks';

	interface Props {
		rank: number;
		name: string;
		wins: number;
		rate: string;
		pts: number;
		tier?: string | number;
		you?: boolean;
	}

	let { rank, name, wins, rate, pts, tier, you = false }: Props = $props();

	const resolvedTierInfo = $derived(getRankTierByRR(pts));
	const rankTierName = $derived(tier || resolvedTierInfo.name);
	const rankTierNumber = $derived(typeof tier === 'number' ? tier : resolvedTierInfo.tier);
</script>

<div class="rivals-lb-row" class:you>
	<div class="lb-rank-col">
		<span class="lb-num" class:you-num={you}>#{rank}</span>
	</div>
	<div class="lb-player-col">
		<RankIcon rank={rankTierName} tierNumber={rankTierNumber} size="xs" />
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
	.rivals-lb-row {
		display: flex;
		align-items: center;
		padding: 10px 16px;
		border: 1px solid #28364a;
		margin-bottom: 6px;
		background: rgba(18, 24, 36, 0.9);
		transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.rivals-lb-row:hover {
		border-color: var(--rivals-gold);
		background: rgba(28, 38, 56, 0.95);
		transform: translateX(4px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
	}

	.rivals-lb-row.you {
		border-color: var(--rivals-gold);
		background: rgba(245, 197, 24, 0.12);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.25);
	}

	.rivals-lb-row.you::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 4px;
		background: var(--rivals-gold);
		box-shadow: 0 0 10px var(--rivals-gold);
	}

	.lb-rank-col {
		width: 54px;
		flex-shrink: 0;
	}

	.lb-num {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: #94a3b8;
	}

	.lb-num.you-num {
		color: var(--rivals-gold);
		text-shadow: 0 0 10px rgba(245, 197, 24, 0.6);
	}

	.lb-player-col {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}

	.lb-name {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transform: skewX(-4deg);
	}

	.you-badge {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		padding: 1px 6px;
		background: var(--rivals-gold);
		color: #000000;
		border-radius: 2px;
	}

	.lb-wins {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 800;
		color: #cbd5e1;
		width: 60px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-rate {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		color: #34d399;
		width: 60px;
		text-align: right;
		flex-shrink: 0;
	}

	.lb-pts {
		font-family: var(--f-hud);
		font-size: 17px;
		color: var(--rivals-gold);
		width: 95px;
		text-align: right;
		flex-shrink: 0;
		font-weight: 900;
		font-style: italic;
	}

	.rr-tag {
		font-style: normal;
		font-size: 10px;
		color: #94a3b8;
		letter-spacing: 0.5px;
	}
</style>


