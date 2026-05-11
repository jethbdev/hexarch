<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import StatCard from '$lib/components/admin/StatCard.svelte';
	import { Button, ProgressBar } from '$lib/components/primitives';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const stats = $derived(data?.stats);
	const activeSeason = $derived(data?.activeSeason);

	const RANK_DIST = [
		{ label: 'Ensign', pct: 22, color: 'var(--text-muted)' },
		{ label: 'Lieutenant', pct: 40, color: 'var(--primary)' },
		{ label: 'Commander', pct: 20, color: 'var(--cyan)' },
		{ label: 'Captain', pct: 10, color: 'var(--green)' },
		{ label: 'Admiral+', pct: 8, color: 'var(--gold)' }
	];

	const TOP_BUNDLES = [
		{ name: 'Crimson Tide', sales: 428, revenue: 1198400, color: '#ff3355', emoji: '🔴' },
		{ name: 'Arctic Storm', sales: 312, revenue: 561600, color: '#06b6d4', emoji: '❄' },
		{ name: 'Void Protocol', sales: 280, revenue: 280000, color: '#3b82f6', emoji: '🌀' },
		{ name: 'Iron Fleet', sales: 201, revenue: 241200, color: '#6b7280', emoji: '⚙' },
		{ name: 'Camo Ops', sales: 156, revenue: 93600, color: '#22c55e', emoji: '🟢' }
	];

	const DAU = [
		9800, 10200, 9400, 11200, 11800, 10600, 9900, 12100, 11400, 10800, 11900, 12400, 11200, 11240
	];
	const DAU_DAYS = ['25', '26', '27', '28', '29', '30', '1', '2', '3', '4', '5', '6', '7', '8'];
	const DAU_MAX = Math.max(...DAU);
</script>

<svelte:head>
	<title>Analytics — HNT Admin</title>
</svelte:head>

<AdminPageHeader eyebrow="INSIGHTS" title="Analytics" sub="Season {activeSeason?.number ?? '?'} data">
	<Button variant="ghost" size="sm">EXPORT CSV</Button>
</AdminPageHeader>

<!-- Stat Cards -->
<div class="grid-3" style="margin-bottom:12px;">
	<StatCard icon="👥" value={String(stats?.totalUsers ?? 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} label="Total Players" variant="default" />
	<StatCard icon="⚔" value={formatInt(stats?.totalMatches ?? 0)} label="Total Matches" variant="gold" />
	<StatCard icon="⚠" value={String(stats?.pendingReports ?? 0)} label="Pending Reports" variant="green" />
</div>

<!-- Rank Distribution + Top Bundles -->
<div class="grid-2" style="margin-bottom:12px;">
	<AdminPanel title="Rank Distribution">
		{#each RANK_DIST as d (d.label)}
			<div class="rank-item">
				<div class="rank-row">
					<div class="rank-label" style:color={d.color}>{d.label}</div>
					<div class="rank-pct">{d.pct}%</div>
				</div>
				<ProgressBar value={d.pct} max={100} color="primary" height={4} />
			</div>
		{/each}
	</AdminPanel>

	<AdminPanel title="Top Selling Bundles">
		{#each TOP_BUNDLES as b, i (b.name)}
			<div class="bundle-row">
				<div class="bundle-left">
					<div class="bundle-rank">#{i + 1}</div>
					<div class="bundle-emoji">{b.emoji}</div>
					<div class="bundle-name">{b.name}</div>
				</div>
				<div class="bundle-right">
					<div class="bundle-revenue">₡{(b.revenue / 1000).toFixed(0)}k</div>
					<div class="bundle-sales">{b.sales} sold</div>
				</div>
			</div>
		{/each}
	</AdminPanel>
</div>

<!-- DAU Chart -->
<AdminPanel title="Daily Active Players — Last 14 Days">
	<div class="dau-chart">
		{#each DAU as val, i (i)}
			<div class="dau-bar-wrap">
				<div
					class="dau-bar"
					style:height="{Math.round((val / DAU_MAX) * 100)}%"
					style:background={i === DAU.length - 1 ? 'var(--primary)' : 'rgba(59,130,246,0.3)'}
					title="{formatInt(val)} DAU"
				></div>
				<div class="dau-bar-lbl">{DAU_DAYS[i]}</div>
			</div>
		{/each}
	</div>
</AdminPanel>

<style>
	.grid-3 {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px;
	}

	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}

	/* Rank Distribution */
	.rank-row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
	}

	.rank-item {
		margin-bottom: 10px;
	}

	.rank-item:last-child {
		margin-bottom: 0;
	}

	.rank-label {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
	}

	.rank-pct {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}

	/* Top Bundles */
	.bundle-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 7px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
	}

	.bundle-row:last-child {
		border-bottom: none;
	}

	.bundle-left {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.bundle-rank {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		width: 16px;
	}

	.bundle-emoji {
		font-size: 14px;
	}

	.bundle-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
	}

	.bundle-right {
		text-align: right;
	}

	.bundle-revenue {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		color: var(--gold);
	}

	.bundle-sales {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
	}

	/* DAU Chart */
	.dau-chart {
		display: flex;
		align-items: flex-end;
		gap: 5px;
		height: 100px;
		padding: 0 4px;
	}

	.dau-bar-wrap {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3px;
	}

	.dau-bar {
		width: 100%;
		border-radius: 2px 2px 0 0;
		transition: all 0.4s;
		min-height: 4px;
		cursor: pointer;
	}

	.dau-bar:hover {
		filter: brightness(1.3);
	}

	.dau-bar-lbl {
		font-family: var(--font-mono);
		font-size: 6px;
		color: var(--text-dim);
		letter-spacing: 0.05em;
		white-space: nowrap;
	}
</style>
