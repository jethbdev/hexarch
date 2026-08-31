<script lang="ts">
	interface StatItem {
		key: string;
		val: string | number;
		cls?: string;
		fire?: boolean;
	}

	interface Props {
		stats: StatItem[] | Record<string, any>;
	}

	let { stats }: Props = $props();

	const statList = $derived.by(() => {
		if (Array.isArray(stats)) return stats;
		if (typeof stats === 'object' && stats !== null) {
			return [
				{ key: 'TOTAL MATCHES', val: stats.totalMatches ?? 0, cls: 'blue' },
				{ key: 'VICTORIES', val: stats.wins ?? 0, cls: 'green' },
				{ key: 'DEFEATS', val: stats.losses ?? 0, cls: 'red' },
				{ key: 'WIN STREAK', val: `${stats.winStreak ?? 0}W`, cls: 'green', fire: (stats.winStreak ?? 0) >= 3 },
				{ key: 'AVG TURNS', val: stats.avgTurns ?? 0, cls: 'gold' }
			];
		}
		return [];
	});
</script>

<div class="rivals-stats-card">
	<div class="card-header">
		<span class="header-tag"></span>
		<h3 class="header-title">COMBAT TELEMETRY</h3>
	</div>

	<div class="stats-body">
		{#each statList as stat (stat.key)}
			<div class="stat-row">
				<span class="stat-key">{stat.key}</span>
				{#if stat.fire}
					<span class="streak-badge">
						<span class="streak-fire">🔥</span>
						<span>{stat.val}</span>
					</span>
				{:else}
					<span
						class="stat-val"
						class:green={stat.cls === 'green'}
						class:gold={stat.cls === 'gold'}
						class:red={stat.cls === 'red'}
						class:blue={stat.cls === 'blue'}
					>
						{stat.val}
					</span>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.rivals-stats-card {
		background: #121824;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.card-header {
		display: flex;
		align-items: center;
		gap: 8px;
		background: #172130;
		border-bottom: 1px solid #28364a;
		padding: 8px 14px;
	}

	.header-tag {
		width: 4px;
		height: 12px;
		background: var(--rivals-gold);
		box-shadow: 0 0 8px var(--rivals-gold);
	}

	.header-title {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.1em;
		color: #ffffff;
		text-transform: uppercase;
		margin: 0;
	}

	.stats-body {
		padding: 10px 14px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		overflow-y: auto;
	}

	.stat-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 7px 0;
		border-bottom: 1px solid rgba(255, 255, 255, 0.05);
	}

	.stat-row:last-child {
		border-bottom: none;
	}

	.stat-key {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 700;
		color: #94a3b8;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.stat-val {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
	}

	.stat-val.green {
		color: #34d399;
		text-shadow: 0 0 8px rgba(52, 211, 153, 0.3);
	}

	.stat-val.gold {
		color: var(--rivals-gold);
		text-shadow: 0 0 8px rgba(245, 197, 24, 0.3);
	}

	.stat-val.red {
		color: #f87171;
	}

	.stat-val.blue {
		color: #38bdf8;
		text-shadow: 0 0 8px rgba(56, 189, 248, 0.3);
	}

	.streak-badge {
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		color: #34d399;
	}

	.streak-fire {
		font-size: 12px;
	}
</style>


