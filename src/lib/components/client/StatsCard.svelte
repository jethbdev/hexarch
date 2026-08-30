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

<div class="stats-card panel clip-sm accent-cyan">
	<div class="blk-title">COMBAT TELEMETRY</div>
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

<style>
	.stats-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		overflow-y: auto;
	}

	.stat-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 0;
		border-bottom: 1px solid var(--line);
	}

	.stat-row:last-child {
		border-bottom: none;
	}

	.stat-key {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.stat-val {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		color: var(--ink);
	}

	.stat-val.green {
		color: var(--green);
	}

	.stat-val.gold {
		color: var(--amber);
	}

	.stat-val.red {
		color: var(--red);
	}

	.stat-val.blue {
		color: var(--cyan);
	}

	.streak-badge {
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		color: var(--green);
	}

	.streak-fire {
		font-size: 11px;
	}
</style>

